"use client"

import { Modal } from "../ui/Modal"
import { Check, LinkIcon, TrendingUp } from "lucide-react"

const steps = [
  {
    number: "1",
    title: "Đăng Ký Làm Affiliate",
    description: "Tạo tài khoản miễn phí và được phê duyệt trong vòng 24 giờ",
    icon: Check,
    details: [
      "Điền thông tin cơ bản",
      "Xác thực thông tin liên hệ",
      "Chờ phê duyệt từ đội ngũ",
    ],
  },
  {
    number: "2",
    title: "Tạo Link Affiliate",
    description:
      "Nhận được link theo dõi độc nhất để chia sẻ trên các nền tảng của bạn",
    icon: LinkIcon,
    details: ["Chọn chiến dịch", "Tạo link theo dõi", "Tùy chỉnh tham số"],
  },
  {
    number: "3",
    title: "Nhận Hoa Hồng",
    description:
      "Nhận hoa hồng cho lượt sử dụng dịch vụ thành công được thực hiện qua link của bạn",
    icon: TrendingUp,
    details: [
      "Theo dõi chuyển đổi real-time",
      "Nhận hoa hồng hàng tháng",
      "Rút tiền một cách dễ dàng",
    ],
  },
]

interface HowItWorkModalProps {
  isOpen: boolean
  onClose: () => void
}

export function HowItWorkModal({ isOpen, onClose }: HowItWorkModalProps) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} maxWidth="xl">
      <div className="max-h-[80vh] overflow-y-auto">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-white mb-2">
            Cách Nhận Tiền Cùng Face Wash Fox
          </h2>
          <p className="text-sm text-gray-300">
            Ba bước đơn giản để bắt đầu kiếm hoa hồng từ việc quảng bá sản phẩm
            chăm sóc da hàng đầu
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20 hover:bg-white/15 transition"
              >
                <div className="flex items-center gap-4 mb-4">
                  <div className="flex-shrink-0 w-12 h-12 bg-rose-500 rounded-full flex items-center justify-center text-white font-bold text-lg">
                    {step.number}
                  </div>
                </div>
                <h3 className="text-xl font-bold text-white mb-3">
                  {step.title}
                </h3>
                <p className="text-gray-300 mb-4 text-sm">{step.description}</p>
                <ul className="space-y-2">
                  {step.details.map((detail, idx) => (
                    <li key={idx} className="flex items-start gap-2">
                      <Icon className="w-4 h-4 text-rose-400 flex-shrink-0 mt-0.5" />
                      <span className="text-sm text-gray-300">{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </div>
    </Modal>
  )
}

