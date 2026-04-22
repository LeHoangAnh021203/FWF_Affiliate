import { promises as fs } from "fs";
import path from "path";

export interface EmailVerificationRecord {
  email: string;
  code: string;
  expiresAt: string;
  verified: boolean;
  verificationToken?: string;
}

const OTP_FILE = path.join(process.cwd(), "data", "email-otp.json");

async function ensureDir() {
  await fs.mkdir(path.dirname(OTP_FILE), { recursive: true });
}

export async function readEmailVerifications(): Promise<EmailVerificationRecord[]> {
  try {
    await ensureDir();
    const raw = await fs.readFile(OTP_FILE, "utf-8");
    return JSON.parse(raw);
  } catch (error) {
    return [];
  }
}

export async function writeEmailVerifications(records: EmailVerificationRecord[]): Promise<void> {
  await ensureDir();
  await fs.writeFile(OTP_FILE, JSON.stringify(records, null, 2), "utf-8");
}

export async function consumeVerificationToken(email: string, token: string) {
  const lowerEmail = email.toLowerCase();
  const records = await readEmailVerifications();
  const index = records.findIndex((record) => record.email === lowerEmail);

  if (index === -1) {
    return { success: false, message: "Mã xác thực không tồn tại" };
  }

  const record = records[index];

  if (!record.verified || record.verificationToken !== token) {
    return { success: false, message: "Mã xác thực không hợp lệ" };
  }

  if (new Date(record.expiresAt) < new Date()) {
    records.splice(index, 1);
    await writeEmailVerifications(records);
    return { success: false, message: "Mã xác thực đã hết hạn" };
  }

  records.splice(index, 1);
  await writeEmailVerifications(records);
  return { success: true };
}

