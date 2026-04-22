import { NextResponse } from "next/server"
import { promises as fs } from "fs"
import path from "path"
import type { PendingUser } from "@/types"

const DATA_FILE = path.join(process.cwd(), "data", "pending-users.json")

async function readUsers(): Promise<PendingUser[]> {
  try {
    await fs.mkdir(path.dirname(DATA_FILE), { recursive: true })
    const raw = await fs.readFile(DATA_FILE, "utf-8")
    return JSON.parse(raw)
  } catch (error) {
    return []
  }
}

export async function GET() {
  try {
    const users = await readUsers()
    const stats = users.reduce(
      (acc, user) => {
        acc.total += 1
        if (user.status === "approved") acc.approved += 1
        if (user.status === "pending") acc.pending += 1
        if (user.status === "rejected") acc.rejected += 1
        if (user.status === "banned") acc.banned += 1
        return acc
      },
      { total: 0, approved: 0, pending: 0, rejected: 0, banned: 0 },
    )

    return NextResponse.json({ success: true, data: stats })
  } catch (error) {
    console.error("[USERS_STATS]", error)
    return NextResponse.json(
      { success: false, message: "Không thể lấy thống kê người dùng" },
      { status: 500 },
    )
  }
}

