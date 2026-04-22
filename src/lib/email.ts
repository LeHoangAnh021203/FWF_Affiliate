import nodemailer from "nodemailer"

interface SendEmailPayload {
  to: string
  subject: string
  text: string
  html?: string
}

function getEmailConfig() {
  const { EMAIL_ADMIN, EMAIL_PASSWORD, EMAIL_HOST, EMAIL_PORT } = process.env

  if (!EMAIL_ADMIN || !EMAIL_PASSWORD || !EMAIL_HOST) {
    throw new Error("Thiếu cấu hình email. Vui lòng kiểm tra .env.local")
  }

  const port = EMAIL_PORT ? Number(EMAIL_PORT) : 587

  return {
    user: EMAIL_ADMIN,
    pass: EMAIL_PASSWORD,
    host: EMAIL_HOST,
    port,
    secure: port === 465,
  }
}

async function sendEmail({ to, subject, text, html }: SendEmailPayload) {
  try {
    const config = getEmailConfig()
    const transporter = nodemailer.createTransport({
      host: config.host,
      port: config.port,
      secure: config.secure,
      auth: {
        user: config.user,
        pass: config.pass,
      },
    })

    await transporter.sendMail({
      from: `Face Wash Fox <${config.user}>`,
      to,
      subject,
      text,
      html,
    })

    console.log("[EMAIL] Đã gửi email", { to, subject })
  } catch (error) {
    console.error("[EMAIL] Gửi email thất bại", error)
    throw error
  }
}

export async function sendOtpEmail(email: string, otp: string) {
  const subject = "Mã OTP xác thực Face Wash Fox"
  const text = `Mã OTP của bạn là ${otp}. OTP có hiệu lực trong 10 phút.`
  const html = `
    <p>Xin chào,</p>
    <p>Mã OTP xác thực email của bạn là:</p>
    <p style="font-size:24px;font-weight:bold;letter-spacing:4px;">${otp}</p>
    <p>OTP có hiệu lực trong 10 phút. Không chia sẻ mã này cho bất kỳ ai.</p>
  `

  await sendEmail({ to: email, subject, text, html })
}

export async function sendRejectionEmail(name: string, email: string, reason: string) {
  const subject = "Thông báo từ chối tài khoản Face Wash Fox"
  const safeReason = reason?.trim() || "Quản trị viên chưa cung cấp lý do cụ thể."
  const text = `Xin chào ${name},\n\nRất tiếc tài khoản của bạn đã bị từ chối với lý do:\n${safeReason}\n\nNếu cần hỗ trợ thêm vui lòng liên hệ quản trị viên.`
  const html = `
    <p>Xin chào <strong>${name}</strong>,</p>
    <p>Rất tiếc tài khoản của bạn đã bị từ chối. Lý do:</p>
    <blockquote style="margin:12px 0;padding:12px;border-left:4px solid #f43f5e;background:#f9fafb;">
      ${safeReason}
    </blockquote>
    <p>Nếu cần hỗ trợ thêm, vui lòng liên hệ quản trị viên.</p>
  `

  await sendEmail({ to: email, subject, text, html })
}

export async function sendApprovalEmail(name: string, email: string, tier?: string) {
  const subject = "Tài khoản Face Wash Fox của bạn đã được phê duyệt"
  const tierText = tier ? `Cấp bậc hiện tại của bạn: ${tier}.` : ""
  const text = `Xin chào ${name},\n\nChúc mừng! Tài khoản của bạn đã được phê duyệt. ${tierText}\nBạn có thể đăng nhập và bắt đầu tham gia chương trình tại https://facewashfox.com\n\nCảm ơn bạn đã đồng hành cùng Face Wash Fox.`
  const html = `
    <p>Xin chào <strong>${name}</strong>,</p>
    <p>Chúc mừng! Tài khoản của bạn đã được phê duyệt.</p>
    ${tier ? `<p><strong>Cấp bậc hiện tại:</strong> ${tier}</p>` : ""}
    <p>Bạn có thể đăng nhập và bắt đầu tham gia chương trình tại <a href="https://facewashfox.com" style="color:#f43f5e;text-decoration:none;">facewashfox.com</a>.</p>
    <p>Cảm ơn bạn đã đồng hành cùng Face Wash Fox.</p>
  `

  await sendEmail({ to: email, subject, text, html })
}
