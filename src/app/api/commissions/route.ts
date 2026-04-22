import { NextResponse } from "next/server"
import { promises as fs } from "fs"
import path from "path"

interface CommissionRecord {
  id: string
  userRef: string
  campaignId: string
  sub?: string
  type: "click" | "order"
  payout: number
  status: "pending" | "approved" | "paid"
  createdAt: string
  orderCode?: string
}

const COMMISSION_FILE = path.join(process.cwd(), "data", "commissions.json")

async function readCommissions(): Promise<CommissionRecord[]> {
  try {
    await fs.mkdir(path.dirname(COMMISSION_FILE), { recursive: true })
    const raw = await fs.readFile(COMMISSION_FILE, "utf-8")
    return JSON.parse(raw)
  } catch (error) {
    return []
  }
}

async function writeCommissions(records: CommissionRecord[]) {
  await fs.mkdir(path.dirname(COMMISSION_FILE), { recursive: true })
  await fs.writeFile(COMMISSION_FILE, JSON.stringify(records, null, 2), "utf-8")
}

export async function GET() {
  try {
    const commissions = await readCommissions()
    return NextResponse.json({ success: true, data: commissions })
  } catch (error) {
    console.error("[COMMISSIONS_GET]", error)
    return NextResponse.json(
      { success: false, message: "Không thể tải dữ liệu hoa hồng" },
      { status: 500 },
    )
  }
}

export async function PATCH(request: Request) {
  try {
    const body = await request.json()
    const { id, status } = body as { id?: string; status?: CommissionRecord["status"] }

    if (!id || !status) {
      return NextResponse.json(
        { success: false, message: "Thiếu thông tin cần thiết" },
        { status: 400 },
      )
    }

    const commissions = await readCommissions()
    const index = commissions.findIndex((entry) => entry.id === id)

    if (index === -1) {
      return NextResponse.json(
        { success: false, message: "Không tìm thấy hoa hồng" },
        { status: 404 },
      )
    }

    commissions[index].status = status
    await writeCommissions(commissions)

    return NextResponse.json({ success: true, data: commissions[index] })
  } catch (error) {
    console.error("[COMMISSIONS_PATCH]", error)
    return NextResponse.json(
      { success: false, message: "Không thể cập nhật hoa hồng" },
      { status: 500 },
    )
  }
}
