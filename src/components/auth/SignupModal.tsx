"use client"

import { useState, useEffect, useRef } from "react"
import type { ClipboardEvent, KeyboardEvent } from "react"
import { Modal } from "../ui/Modal"

interface SignupModalProps {
  isOpen: boolean
  onClose: () => void
  onSwitchToLogin: () => void
}

export function SignupModal({ isOpen, onClose, onSwitchToLogin }: SignupModalProps) {
  const OTP_LENGTH = 6
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    socialMediaLinks: [] as string[],
  })
  const [currentLink, setCurrentLink] = useState("")
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [showSuccess, setShowSuccess] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [otpModalOpen, setOtpModalOpen] = useState(false)
  const [otpDigits, setOtpDigits] = useState<string[]>(Array(OTP_LENGTH).fill(""))
  const [otpSent, setOtpSent] = useState(false)
  const [otpSending, setOtpSending] = useState(false)
  const [otpVerifying, setOtpVerifying] = useState(false)
  const [otpMessage, setOtpMessage] = useState<string | null>(null)
  const [otpError, setOtpError] = useState<string | null>(null)
  const [emailVerificationToken, setEmailVerificationToken] = useState<string | null>(null)
  const otpRefs = useRef<Array<HTMLInputElement | null>>([])
  const verifiedSnapshotRef = useRef<string | null>(null)


  useEffect(() => {
    const hadVerifiedData = Boolean(verifiedSnapshotRef.current)
    setEmailVerificationToken(null)
    setOtpSent(false)
    setOtpDigits(Array(OTP_LENGTH).fill(""))
    setOtpMessage(null)
    setOtpError(null)
    verifiedSnapshotRef.current = null

    if (hadVerifiedData) {
      setOtpModalOpen(true)
      setError("Email đã thay đổi, vui lòng xác thực email lại")
    }
  }, [formData.email])

  useEffect(() => {
    if (!emailVerificationToken || !verifiedSnapshotRef.current) {
      return
    }

    const snapshot = verifiedSnapshotRef.current
    const current = JSON.stringify({
      name: formData.name,
      email: formData.email,
      password: formData.password,
      confirmPassword: formData.confirmPassword,
      socialMediaLinks: [...formData.socialMediaLinks],
    })

    if (snapshot !== current) {
      setEmailVerificationToken(null)
      verifiedSnapshotRef.current = null
      setOtpSent(false)
      setOtpDigits(Array(OTP_LENGTH).fill(""))
      setOtpMessage(null)
      setOtpError(null)
      setOtpModalOpen(true)
      setError("Thông tin đăng ký đã thay đổi, vui lòng xác thực email lại")
    }
  }, [formData, emailVerificationToken])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    })
  }

  const handleAddLink = () => {
    if (currentLink.trim() && !formData.socialMediaLinks.includes(currentLink.trim())) {
      setFormData({
        ...formData,
        socialMediaLinks: [...formData.socialMediaLinks, currentLink.trim()],
      })
      setCurrentLink("")
    }
  }

  const handleRemoveLink = (index: number) => {
    setFormData({
      ...formData,
      socialMediaLinks: formData.socialMediaLinks.filter((_, i) => i !== index),
    })
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()

    if (formData.password !== formData.confirmPassword) {
      setError("Mật khẩu xác nhận không khớp")
      return
    }

    if (!emailVerificationToken) {
      setOtpModalOpen(true)
      setError("Vui lòng xác thực email trước khi đăng ký")
      return
    }

    setError(null)
    setIsSubmitting(true)

    try {
      const response = await fetch("/api/signup", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password,
          socialMediaLinks: formData.socialMediaLinks,
          emailVerificationToken,
        }),
      })

      const data = await response.json()

      if (data.success) {
        setShowSuccess(true)
        setError(null)
        setEmailVerificationToken(null)
        setOtpModalOpen(false)
        // Reset form
        setFormData({
          name: "",
          email: "",
          password: "",
          confirmPassword: "",
          socialMediaLinks: [],
        })
        setCurrentLink("")
        setOtpDigits(Array(OTP_LENGTH).fill(""))
        setOtpSent(false)
        setOtpMessage(null)
        setOtpError(null)
        verifiedSnapshotRef.current = null
      } else {
        setError(data.message || "Đăng ký thất bại, vui lòng thử lại")
      }
    } catch (error) {
      console.error("Signup error:", error)
      setError("Đã xảy ra lỗi, vui lòng thử lại")
    } finally {
      setIsSubmitting(false)
    }
  }

  const handleSendOtp = async () => {
    if (!formData.email) {
      setOtpError("Vui lòng nhập email trước")
      return
    }

    setOtpSending(true)
    setOtpError(null)
    setOtpMessage(null)
    setOtpDigits(Array(OTP_LENGTH).fill(""))

    try {
      const response = await fetch("/api/email-otp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          action: "send",
          email: formData.email,
        }),
      })

      const data = await response.json()

      if (data.success) {
        setOtpSent(true)
        setOtpMessage("OTP đã được gửi. Vui lòng kiểm tra email của bạn.")
      } else {
        setOtpError(data.message || "Không thể gửi OTP")
      }
    } catch (error) {
      console.error("Send OTP error:", error)
      setOtpError("Đã xảy ra lỗi khi gửi OTP")
    } finally {
      setOtpSending(false)
    }
  }

  const handleVerifyOtp = async () => {
    if (!formData.email) {
      setOtpError("Vui lòng nhập email trước")
      return
    }

    const code = otpDigits.join("")

    if (code.length !== OTP_LENGTH) {
      setOtpError("Vui lòng nhập đủ mã OTP")
      return
    }

    setOtpVerifying(true)
    setOtpError(null)
    setOtpMessage(null)

    try {
      const response = await fetch("/api/email-otp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          action: "verify",
          email: formData.email,
          code,
        }),
      })

      const data = await response.json()

      if (data.success && data.verificationToken) {
        setEmailVerificationToken(data.verificationToken)
        setOtpMessage("Xác thực email thành công!")
        setOtpModalOpen(false)
        setError(null)
        verifiedSnapshotRef.current = JSON.stringify({
          name: formData.name,
          email: formData.email,
          password: formData.password,
          confirmPassword: formData.confirmPassword,
          socialMediaLinks: [...formData.socialMediaLinks],
        })
      } else {
        setOtpError(data.message || "Mã OTP không hợp lệ")
      }
    } catch (error) {
      console.error("Verify OTP error:", error)
      setOtpError("Đã xảy ra lỗi khi xác thực OTP")
    } finally {
      setOtpVerifying(false)
    }
  }

  const focusOtpInput = (index: number) => {
    const ref = otpRefs.current[index]
    ref?.focus()
    ref?.select()
  }

  const handleOtpChange = (index: number, value: string) => {
    if (!/^[0-9]*$/.test(value)) {
      return
    }

    const digits = [...otpDigits]
    digits[index] = value.slice(-1)
    setOtpDigits(digits)

    if (value && index < OTP_LENGTH - 1) {
      focusOtpInput(index + 1)
    }
  }

  const handleOtpKeyDown = (index: number, event: KeyboardEvent<HTMLInputElement>) => {
    if (event.key === "Backspace") {
      event.preventDefault()
      const digits = [...otpDigits]
      if (digits[index]) {
        digits[index] = ""
        setOtpDigits(digits)
      } else if (index > 0) {
        focusOtpInput(index - 1)
        setOtpDigits((prev) => {
          const updated = [...prev]
          updated[index - 1] = ""
          return updated
        })
      }
      return
    }

    if (event.key === "ArrowLeft" && index > 0) {
      event.preventDefault()
      focusOtpInput(index - 1)
    }

    if (event.key === "ArrowRight" && index < OTP_LENGTH - 1) {
      event.preventDefault()
      focusOtpInput(index + 1)
    }
  }

  const handleOtpPaste = (event: ClipboardEvent<HTMLInputElement>) => {
    event.preventDefault()
    const pasted = event.clipboardData.getData("text").replace(/\D/g, "").slice(0, OTP_LENGTH)

    if (!pasted) return

    const digits = Array(OTP_LENGTH)
      .fill("")
      .map((_, index) => pasted[index] || "")

    setOtpDigits(digits)

    const nextIndex = Math.min(pasted.length, OTP_LENGTH - 1)
    focusOtpInput(nextIndex)
  }

  if (showSuccess) {
    return (
      <Modal isOpen={isOpen} onClose={onClose}>
        <div className="text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-green-500/20">
            <svg
              className="h-8 w-8 text-green-500"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>
          <h3 className="mt-6 text-2xl font-semibold text-white">Đăng ký thành công!</h3>
          <p className="mt-4 text-gray-300">
            Tài khoản của bạn đã được tạo thành công. Vui lòng chờ xét duyệt từ quản trị viên.
          </p>
          <p className="mt-2 text-sm text-gray-400">
            Chúng tôi sẽ thông báo cho bạn qua email khi tài khoản được phê duyệt.
          </p>
          <button
            onClick={() => {
              setShowSuccess(false)
              onClose()
            }}
            className="mt-6 w-full rounded-full bg-rose-500 px-6 py-3 font-semibold text-white shadow-lg transition hover:bg-rose-600 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:ring-offset-2 focus:ring-offset-black"
          >
            Đóng
          </button>
        </div>
      </Modal>
    )
  }

  return (
    <>
      <Modal isOpen={isOpen} onClose={onClose}>
      <div className="text-center">
        <h2 className="text-2xl font-semibold text-white">Face Wash Fox</h2>
        <h3 className="mt-6 text-3xl font-semibold">Create your account</h3>
        <p className="mt-2 text-sm text-gray-300">
          Already have an account?{" "}
          <button
            onClick={onSwitchToLogin}
            className="font-medium text-rose-400 hover:text-rose-300 transition"
          >
            Sign in
          </button>
        </p>
      </div>

      {error && (
        <div className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-4 py-2 text-sm text-rose-400">
          {error}
        </div>
      )}

      <form className="mt-8 space-y-6" onSubmit={handleSubmit}>
        <div className="space-y-4">
          <div>
            <label htmlFor="name" className="block text-sm font-medium text-gray-200">
              Full name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              required
              value={formData.name}
              onChange={handleChange}
              className="mt-2 block w-full rounded-lg border border-white/20 bg-white/5 px-4 py-3 text-white placeholder-gray-400 focus:border-rose-500 focus:outline-none focus:ring-2 focus:ring-rose-500/50 transition"
              placeholder="John Doe"
            />
          </div>
          <div>
            <label htmlFor="email" className="block text-sm font-medium text-gray-200">
              Email address
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              required
              value={formData.email}
              onChange={handleChange}
              className="mt-2 block w-full rounded-lg border border-white/20 bg-white/5 px-4 py-3 text-white placeholder-gray-400 focus:border-rose-500 focus:outline-none focus:ring-2 focus:ring-rose-500/50 transition"
              placeholder="you@example.com"
            />
            <div className="mt-2 flex flex-wrap items-center gap-3 text-xs">
              {emailVerificationToken ? (
                <span className="rounded-full border border-green-500/30 bg-green-500/15 px-3 py-1 text-green-300">
                  Email đã xác thực
                </span>
              ) : (
                <button
                  type="button"
                  onClick={() => setOtpModalOpen(true)}
                  className="rounded-full border border-rose-500/40 px-3 py-1 text-rose-400 transition hover:bg-rose-500/10"
                >
                  Xác thực email bằng OTP
                </button>
              )}
            </div>
          </div>
          <div>
            <label htmlFor="password" className="block text-sm font-medium text-gray-200">
              Password
            </label>
            <input
              id="password"
              name="password"
              type="password"
              autoComplete="new-password"
              required
              value={formData.password}
              onChange={handleChange}
              className="mt-2 block w-full rounded-lg border border-white/20 bg-white/5 px-4 py-3 text-white placeholder-gray-400 focus:border-rose-500 focus:outline-none focus:ring-2 focus:ring-rose-500/50 transition"
              placeholder="••••••••"
            />
          </div>
          <div>
            <label htmlFor="confirmPassword" className="block text-sm font-medium text-gray-200">
              Confirm password
            </label>
            <input
              id="confirmPassword"
              name="confirmPassword"
              type="password"
              autoComplete="new-password"
              required
              value={formData.confirmPassword}
              onChange={handleChange}
              className="mt-2 block w-full rounded-lg border border-white/20 bg-white/5 px-4 py-3 text-white placeholder-gray-400 focus:border-rose-500 focus:outline-none focus:ring-2 focus:ring-rose-500/50 transition"
              placeholder="••••••••"
            />
          </div>
          <div>
            <label htmlFor="socialMediaLinks" className="block text-sm font-medium text-gray-200">
              Social Media Links
            </label>
            <p className="mt-1 text-xs text-gray-400">
              Thêm link tài khoản mạng xã hội của bạn (Facebook, Instagram, TikTok, YouTube, etc.)
            </p>
            <div className="mt-2 flex gap-2">
              <input
                id="socialMediaLinks"
                type="url"
                value={currentLink}
                onChange={(e) => setCurrentLink(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault()
                    handleAddLink()
                  }
                }}
                className="block flex-1 rounded-lg border border-white/20 bg-white/5 px-4 py-3 text-white placeholder-gray-400 focus:border-rose-500 focus:outline-none focus:ring-2 focus:ring-rose-500/50 transition"
                placeholder="https://facebook.com/yourprofile"
              />
              <button
                type="button"
                onClick={handleAddLink}
                className="rounded-lg border border-white/20 bg-white/5 px-4 py-3 text-white transition hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-rose-500/50"
              >
                Thêm
              </button>
            </div>
            {formData.socialMediaLinks.length > 0 && (
              <div className="mt-3 space-y-2">
                {formData.socialMediaLinks.map((link, index) => (
                  <div
                    key={index}
                    className="flex items-center justify-between rounded-lg border border-white/20 bg-white/5 px-3 py-2"
                  >
                    <a
                      href={link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex-1 truncate text-sm text-rose-400 hover:text-rose-300"
                    >
                      {link}
                    </a>
                    <button
                      type="button"
                      onClick={() => handleRemoveLink(index)}
                      className="ml-2 text-gray-400 hover:text-red-400 transition"
                      aria-label="Remove link"
                    >
                      ✕
                    </button>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>

        <div className="flex items-center">
          <input
            id="agree-terms"
            name="agree-terms"
            type="checkbox"
            required
            className="h-4 w-4 rounded border-white/20 bg-white/5 text-rose-500 focus:ring-rose-500"
          />
          <label htmlFor="agree-terms" className="ml-2 block text-sm text-gray-300">
            I agree to the{" "}
            <button type="button" className="text-rose-400 hover:text-rose-300 transition">
              Terms of Service
            </button>{" "}
            and{" "}
            <button type="button" className="text-rose-400 hover:text-rose-300 transition">
              Privacy Policy
            </button>
          </label>
        </div>

        <div>
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-full bg-rose-500 px-6 py-3 font-semibold text-white shadow-lg transition hover:bg-rose-600 focus:outline-none focus:ring-2 focus:ring-rose-500 focus:ring-offset-2 focus:ring-offset-black disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {isSubmitting ? "Đang xử lý..." : "Create account"}
          </button>
        </div>
      </form>

      <div className="mt-6">
        <div className="relative">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-white/20" />
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="bg-black/40 px-2 text-gray-300">Or sign up with</span>
          </div>
        </div>

        <div className="mt-6 grid grid-cols-2 gap-3">
          <button
            type="button"
            className="flex w-full items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/5 px-4 py-3 text-sm font-medium text-white transition hover:bg-white/10"
          >
            <svg className="h-5 w-5" viewBox="0 0 24 24">
              <path
                fill="currentColor"
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
              />
              <path
                fill="currentColor"
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
              />
              <path
                fill="currentColor"
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
              />
              <path
                fill="currentColor"
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
              />
            </svg>
            Google
          </button>
          <button
            type="button"
            className="flex w-full items-center justify-center gap-2 rounded-lg border border-white/20 bg-white/5 px-4 py-3 text-sm font-medium text-white transition hover:bg-white/10"
          >
            <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z" />
            </svg>
            GitHub
          </button>
        </div>
      </div>
      </Modal>

      <Modal isOpen={otpModalOpen} onClose={() => setOtpModalOpen(false)}>
        <div className="space-y-5">
          <h3 className="text-xl font-semibold text-white">Xác thực email</h3>
          <p className="text-sm text-gray-300">
            Mã OTP sẽ được gửi đến email <span className="font-semibold">{formData.email || "(chưa nhập)"}</span>. Nhập đủ 6 chữ số để xác minh.
          </p>
          {otpError && (
            <div className="rounded-lg border border-rose-500/30 bg-rose-500/10 px-4 py-2 text-sm text-rose-400">
              {otpError}
            </div>
          )}
          {otpMessage && (
            <div className="rounded-lg border border-green-500/30 bg-green-500/10 px-4 py-2 text-sm text-green-400">
              {otpMessage}
            </div>
          )}
          <div className="space-y-3">
            <label className="text-sm font-semibold text-gray-300">OTP Code</label>
            <div className="flex items-center justify-between gap-2 md:gap-3">
              {otpDigits.map((digit, index) => (
                <input
                  key={index}
                  ref={(el) => {
                    otpRefs.current[index] = el
                  }}
                  id={index === 0 ? "otp" : undefined}
                  type="text"
                  inputMode="numeric"
                  pattern="[0-9]*"
                  maxLength={1}
                  autoComplete="one-time-code"
                  value={digit}
                  onChange={(e) => handleOtpChange(index, e.target.value)}
                  onKeyDown={(e) => handleOtpKeyDown(index, e)}
                  onPaste={handleOtpPaste}
                  className="h-16 w-12 rounded-2xl border-2 border-orange-400/70 bg-transparent text-center text-2xl font-bold tracking-widest text-white shadow-sm transition-all duration-200 focus:border-orange-400 focus:shadow-orange-500/20 focus:ring-orange-400/40 md:h-20 md:w-14"
                />
              ))}
            </div>
            <p className="text-center text-xs text-gray-400">Nhập mã 6 chữ số được gửi tới email của bạn</p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row">
            <button
              type="button"
              onClick={handleSendOtp}
              disabled={otpSending}
              className="flex-1 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {otpSending ? "Đang gửi OTP..." : otpSent ? "Gửi lại OTP" : "Gửi OTP"}
            </button>
            <button
              type="button"
              onClick={handleVerifyOtp}
              disabled={otpVerifying}
              className="flex-1 rounded-full bg-rose-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-rose-600 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {otpVerifying ? "Đang xác thực..." : "Xác thực mã OTP"}
            </button>
          </div>
        </div>
      </Modal>
    </>
  )
}
