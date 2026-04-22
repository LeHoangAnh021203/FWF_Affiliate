import { NextResponse } from "next/server";
import { promises as fs } from "fs";
import path from "path";
import type { AuthSession, LoginPayload, User, PendingUser } from "@/types";

interface MockUser extends User {
  password: string;
}

const mockUsers: MockUser[] = [
  {
    id: "1",
    name: "Publisher",
    email: "admindong@facewashfox.com",
    avatar: "/logo.png",
    createdAt: new Date().toISOString(),
    tier: "Đồng",
    password: "admindeptrai",
    isAdmin: true,
  },
  {
    id: "2",
    name: "Publishe",
    email: "adminbac@facewashfox.com",
    avatar: "/logo.png",
    createdAt: new Date().toISOString(),
    tier: "Bạc",
    password: "admindeptrai",
    isAdmin: true,
  },
  {
    id: "3",
    name: "Publisher",
    email: "adminvang@facewashfox.com",
    avatar: "/logo.png",
    createdAt: new Date().toISOString(),
    tier: "Vàng",
    password: "admindeptrai",
    isAdmin: true,
  },
];

// File path for storing pending users (same as signup route)
const DATA_FILE = path.join(process.cwd(), "data", "pending-users.json");

// Helper function to read pending users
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

function generateToken(userId: string) {
  return Buffer.from(`${userId}:${Date.now()}`).toString("base64");
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as LoginPayload;

    if (!body.email || !body.password) {
      return NextResponse.json(
        { success: false, message: "Vui lòng nhập email và mật khẩu" },
        { status: 400 },
      );
    }

    // First, check if user is in pending users
    const pendingUsers = await readPendingUsers();
    const pendingUser = pendingUsers.find(
      (user) => user.email.toLowerCase() === body.email.toLowerCase(),
    );

    // If user exists in pending users, check their status
    if (pendingUser) {
      // Check password
      if (pendingUser.password !== body.password) {
        return NextResponse.json(
          { success: false, message: "Email hoặc mật khẩu không chính xác" },
          { status: 401 },
        );
      }

      if (!pendingUser.emailVerified) {
        return NextResponse.json(
          {
            success: false,
            message: "Vui lòng xác thực email trước khi tiếp tục",
          },
          { status: 403 },
        );
      }

      // If status is pending, return waiting message
      if (pendingUser.status === "pending") {
        return NextResponse.json(
          {
            success: false,
            message: "Email đang chờ xét duyệt",
          },
          { status: 403 },
        );
      }

      // If status is rejected, return rejection message
      if (pendingUser.status === "rejected") {
        return NextResponse.json(
          {
            success: false,
            message: "Tài khoản của bạn đã bị từ chối. Vui lòng liên hệ quản trị viên để biết thêm chi tiết.",
          },
          { status: 403 },
        );
      }

      // If status is banned, return banned message
      if (pendingUser.status === "banned") {
        return NextResponse.json(
          {
            success: false,
            message: "Tài khoản bạn đã bị cấm khỏi hệ thống",
          },
          { status: 403 },
        );
      }

      // If status is approved, allow login
      if (pendingUser.status === "approved") {
        const { password: _password, socialMediaLinks: _links, status: _status, ...safeUser } = pendingUser;

        const session: AuthSession = {
          token: generateToken(pendingUser.id),
          user: safeUser,
        };

        return NextResponse.json({
          success: true,
          data: session,
          message: "Đăng nhập thành công",
        });
      }
    }

    // If not in pending users, check mockUsers (admin accounts)
    const user = mockUsers.find(
      (item) =>
        item.email.toLowerCase() === body.email.toLowerCase() &&
        item.password === body.password,
    );

    if (!user) {
      return NextResponse.json(
        { success: false, message: "Tài khoản bạn không tồn tại trong hệ thống" },
        { status: 404 },
      );
    }

    const { password: _password, ...safeUser } = user;

    const session: AuthSession = {
      token: generateToken(user.id),
      user: safeUser,
    };

    return NextResponse.json({
      success: true,
      data: session,
      message: "Đăng nhập thành công",
    });
  } catch (error) {
    console.error("[LOGIN_POST]", error);
    return NextResponse.json(
      {
        success: false,
        message: "Đã xảy ra lỗi, vui lòng thử lại",
      },
      { status: 500 },
    );
  }
}
