import { NextResponse } from "next/server";
import { readEmailVerifications, writeEmailVerifications, EmailVerificationRecord } from "@/lib/emailVerificationStore";
import { sendOtpEmail } from "@/lib/email";

interface EmailOtpPayload {
  action: "send" | "verify";
  email: string;
  code?: string;
}

function generateOtp() {
  return Math.floor(100000 + Math.random() * 900000).toString();
}

function generateVerificationToken(email: string) {
  return Buffer.from(`${email}:${Date.now()}:${Math.random()}`)
    .toString("base64")
    .replace(/=/g, "");
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as EmailOtpPayload;
    const { action, email, code } = body;

    if (!email) {
      return NextResponse.json(
        { success: false, message: "Thiếu email" },
        { status: 400 },
      );
    }

    const lowerEmail = email.toLowerCase();
    const records = await readEmailVerifications();

    if (action === "send") {
      const otp = generateOtp();
      const expiresAt = new Date(Date.now() + 1000 * 60 * 10).toISOString();
      const nextRecords = records.filter((record) => record.email !== lowerEmail);

      const entry: EmailVerificationRecord = {
        email: lowerEmail,
        code: otp,
        expiresAt,
        verified: false,
      };

      nextRecords.push(entry);
      await writeEmailVerifications(nextRecords);
      await sendOtpEmail(email, otp);

      return NextResponse.json({ success: true, message: "OTP đã được gửi" });
    }

    if (action === "verify") {
      if (!code) {
        return NextResponse.json(
          { success: false, message: "Thiếu mã OTP" },
          { status: 400 },
        );
      }

      const recordIndex = records.findIndex((record) => record.email === lowerEmail);

      if (recordIndex === -1) {
        return NextResponse.json(
          { success: false, message: "OTP không tồn tại" },
          { status: 404 },
        );
      }

      const record = records[recordIndex];

      if (new Date(record.expiresAt) < new Date()) {
        records.splice(recordIndex, 1);
        await writeEmailVerifications(records);
        return NextResponse.json(
          { success: false, message: "OTP đã hết hạn" },
          { status: 410 },
        );
      }

      if (record.code !== code.trim()) {
        return NextResponse.json(
          { success: false, message: "Mã OTP không chính xác" },
          { status: 400 },
        );
      }

      const verificationToken = generateVerificationToken(email);
      records[recordIndex] = {
        ...record,
        verified: true,
        verificationToken,
      };

      await writeEmailVerifications(records);

      return NextResponse.json({ success: true, verificationToken });
    }

    return NextResponse.json(
      { success: false, message: "Hành động không hợp lệ" },
      { status: 400 },
    );
  } catch (error) {
    console.error("[EMAIL_OTP]", error);
    return NextResponse.json({ success: false, message: "Đã xảy ra lỗi" }, { status: 500 });
  }
}

