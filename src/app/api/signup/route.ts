import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import type { SignupPayload, PendingUser } from "@/types";
import { sendApprovalEmail, sendRejectionEmail } from "@/lib/email";
import { consumeVerificationToken } from "@/lib/emailVerificationStore";

// File path for storing pending users
const DATA_FILE = path.join(process.cwd(), "data", "pending-users.json");

// Helper functions to read/write pending users
async function readPendingUsers(): Promise<PendingUser[]> {
  try {
    await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
    const data = await fs.readFile(DATA_FILE, "utf-8");
    return JSON.parse(data);
  } catch (error) {
    // File doesn't exist yet, return empty array
    return [];
  }
}

async function writePendingUsers(users: PendingUser[]): Promise<void> {
  await fs.mkdir(path.dirname(DATA_FILE), { recursive: true });
  await fs.writeFile(DATA_FILE, JSON.stringify(users, null, 2), "utf-8");
}

// In-memory cache (will be synced with file)
let pendingUsersCache: PendingUser[] | null = null;

async function getPendingUsers(): Promise<PendingUser[]> {
  if (pendingUsersCache === null) {
    pendingUsersCache = await readPendingUsers();
  }
  return pendingUsersCache;
}

async function savePendingUsers(users: PendingUser[]): Promise<void> {
  pendingUsersCache = users;
  await writePendingUsers(users);
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as SignupPayload;

    // Validation
    if (!body.name || !body.email || !body.password) {
      return NextResponse.json(
        { success: false, message: "Vui lòng điền đầy đủ thông tin" },
        { status: 400 },
      );
    }

    if (!body.emailVerificationToken) {
      return NextResponse.json(
        { success: false, message: "Vui lòng xác thực email trước khi đăng ký" },
        { status: 400 },
      );
    }

    const tokenResult = await consumeVerificationToken(body.email, body.emailVerificationToken);

    if (!tokenResult.success) {
      return NextResponse.json(
        { success: false, message: tokenResult.message || "Mã xác thực không hợp lệ" },
        { status: 400 },
      );
    }

    // Load pending users from file
    const pendingUsers = await getPendingUsers();

    const sanitizedSocialLinks = (body.socialMediaLinks || [])
      .map((link) => link.trim())
      .filter(Boolean);

    const normalizedSocialLinks = sanitizedSocialLinks.map((link) => link.toLowerCase());

    if (new Set(normalizedSocialLinks).size !== normalizedSocialLinks.length) {
      return NextResponse.json(
        { success: false, message: "Không được đăng ký trùng tài khoản mạng xã hội" },
        { status: 400 },
      );
    }

    // Check if email already exists in pending users
    const existingPending = pendingUsers.find(
      (user) => user.email.toLowerCase() === body.email.toLowerCase(),
    );

    if (existingPending) {
      let message = "Email đã tồn tại";

      if (existingPending.status === "pending") {
        message = "Email đang chờ xét duyệt";
      } else if (existingPending.status === "approved" || existingPending.status === "rejected") {
        message = "Email đã tồn tại";
      } else if (existingPending.status === "banned") {
        message = "Tài khoản bạn đã bị cấm khỏi hệ thống";
      }

      return NextResponse.json(
        { success: false, message },
        { status: 400 },
      );
    }

    // Ensure social media links are unique across users
    const socialConflictUser = pendingUsers.find((user) =>
      (user.socialMediaLinks || []).some((link) => normalizedSocialLinks.includes(link.trim().toLowerCase())),
    );

    if (socialConflictUser) {
      return NextResponse.json(
        { success: false, message: "Không được đăng ký trùng tài khoản mạng xã hội" },
        { status: 400 },
      );
    }

    // Create pending user
    const newUser: PendingUser = {
      id: `pending_${Date.now()}_${Math.random().toString(36).substring(2, 11)}`,
      name: body.name,
      email: body.email,
      password: body.password, // In production, hash this password
      socialMediaLinks: sanitizedSocialLinks,
      createdAt: new Date().toISOString(),
      status: "pending",
      isAdmin: false,
      emailVerified: true,
    };

    // Add new user and save to file
    const updatedUsers = [...pendingUsers, newUser];
    await savePendingUsers(updatedUsers);
    
    console.log("[SIGNUP_POST] New user registered:", {
      id: newUser.id,
      email: newUser.email,
      name: newUser.name,
      status: newUser.status,
    });
    console.log("[SIGNUP_POST] Total pending users:", updatedUsers.length);

    return NextResponse.json({
      success: true,
      message: "Đăng ký thành công!",
      data: {
        id: newUser.id,
        email: newUser.email,
      },
    });
  } catch (error) {
    console.error("[SIGNUP_POST]", error);
    return NextResponse.json(
      {
        success: false,
        message: "Đã xảy ra lỗi, vui lòng thử lại",
      },
      { status: 500 },
    );
  }
}

// GET endpoint to retrieve pending users (for admin)
export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const status = searchParams.get("status");

    // Load pending users from file
    const pendingUsers = await getPendingUsers();

    console.log("[SIGNUP_GET] Request received, status filter:", status);
    console.log("[SIGNUP_GET] Total pending users in file:", pendingUsers.length);

    let filteredUsers = pendingUsers.filter((user) => user.emailVerified);

    if (status) {
      filteredUsers = filteredUsers.filter((user) => user.status === status);
      console.log("[SIGNUP_GET] Filtered users count:", filteredUsers.length);
    }

    // Remove password from response
    const safeUsers = filteredUsers.map(({ password, ...user }) => user);

    console.log("[SIGNUP_GET] Returning users:", safeUsers.length);

    return NextResponse.json({
      success: true,
      data: safeUsers,
    });
  } catch (error) {
    console.error("[SIGNUP_GET]", error);
    return NextResponse.json(
      {
        success: false,
        message: "Đã xảy ra lỗi, vui lòng thử lại",
      },
      { status: 500 },
    );
  }
}

// PATCH endpoint to update user status (for admin)
export async function PATCH(request: Request) {
  try {
    const body = await request.json();
    const { userId, status, tier, isAdmin, rejectionReason } = body;

    if (!userId || !status) {
      return NextResponse.json(
        { success: false, message: "Thiếu thông tin cần thiết" },
        { status: 400 },
      );
    }

    // Load pending users from file
    const pendingUsers = await getPendingUsers();

    const userIndex = pendingUsers.findIndex((user) => user.id === userId);

    if (userIndex === -1) {
      return NextResponse.json(
        { success: false, message: "Không tìm thấy người dùng" },
        { status: 404 },
      );
    }

    const targetUser = pendingUsers[userIndex];
    const previousStatus = targetUser.status;

    targetUser.status = status;
    if (tier) {
      targetUser.tier = tier;
    }
    if (typeof isAdmin === "boolean") {
      targetUser.isAdmin = isAdmin;
    }
    if (status === "rejected") {
      targetUser.rejectionReason = rejectionReason || "";
      await sendRejectionEmail(
        targetUser.name,
        targetUser.email,
        targetUser.rejectionReason || "",
      );
    } else if (targetUser.rejectionReason) {
      targetUser.rejectionReason = undefined;
    }

    // Save updated users to file
    await savePendingUsers(pendingUsers);

    console.log("[SIGNUP_PATCH] User updated:", {
      userId,
      status,
      tier,
    });

    if (status === "approved" && previousStatus !== "approved") {
      await sendApprovalEmail(targetUser.name, targetUser.email, targetUser.tier);
    }

    return NextResponse.json({
      success: true,
      message: "Cập nhật thành công",
      data: (() => {
        const { password, ...safeUser } = pendingUsers[userIndex];
        return safeUser;
      })(),
    });
  } catch (error) {
    console.error("[SIGNUP_PATCH]", error);
    return NextResponse.json(
      {
        success: false,
        message: "Đã xảy ra lỗi, vui lòng thử lại",
      },
      { status: 500 },
    );
  }
}

// DELETE endpoint to delete user (for admin)
export async function DELETE(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const userId = searchParams.get("userId");

    if (!userId) {
      return NextResponse.json(
        { success: false, message: "Thiếu thông tin cần thiết" },
        { status: 400 },
      );
    }

    // Load pending users from file
    const pendingUsers = await getPendingUsers();

    const userIndex = pendingUsers.findIndex((user) => user.id === userId);

    if (userIndex === -1) {
      return NextResponse.json(
        { success: false, message: "Không tìm thấy người dùng" },
        { status: 404 },
      );
    }

    // Remove user from array
    const updatedUsers = pendingUsers.filter((user) => user.id !== userId);

    // Save updated users to file
    await savePendingUsers(updatedUsers);

    console.log("[SIGNUP_DELETE] User deleted:", userId);

    return NextResponse.json({
      success: true,
      message: "Xóa tài khoản thành công",
    });
  } catch (error) {
    console.error("[SIGNUP_DELETE]", error);
    return NextResponse.json(
      {
        success: false,
        message: "Đã xảy ra lỗi, vui lòng thử lại",
      },
      { status: 500 },
    );
  }
}
