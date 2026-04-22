"use client";

import { useState } from "react";
import { Modal } from "../ui/Modal";
import { Check, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SignupModal } from "./SignupModal";
import { LoginModal } from "./LoginModal";

const tiers = [
  {
    name: "Đồng",
    price: "< 10.000",
    period: " follwers",
    description: "Hoàn hảo để bắt đầu",
    features: [
      "Truy cập 1 chiến dịch",
      "Dashboard cơ bản",
      "Hoa hồng lên đến 15%",
      "Hỗ trợ email",
      "Dữ liệu lưu trữ 30 ngày",
    ],
    highlighted: false,
  },
  {
    name: "Bạc",
    price: "> 10.000",
    period: " follwers",
    description: "Bạn có sức ảnh hưởng trên mạng xã hội",
    features: [
      "Truy cập không giới hạn chiến dịch",
      "Dashboard nâng cao + API",
      "Hoa hồng lên đến 25%",
      "Hỗ trợ ưu tiên 24/7",
      "Dữ liệu lưu trữ 1 năm",
      "Công cụ tiếp thị nâng cao",
      "Quản lý đội nhóm",
    ],
    highlighted: true,
  },
  {
    name: "Vàng",
    price: "> 100.000",
    period: " followers",
    description: "Bạn là một KOL/KOC tiềm năng!!!",
    features: [
      "Truy cập không giới hạn chiến dịch",
      "Dashboard nâng cao + API",
      "Hoa hồng lên đến 25%",
      "Hỗ trợ ưu tiên 24/7",
      "Dữ liệu lưu trữ 1 năm",
      "Công cụ tiếp thị nâng cao",
      "Quản lý đội nhóm",
    ],
    highlighted: true,
  },
];

const faqs = [
  {
    question: "Tôi có thể bắt đầu miễn phí không?",
    answer:
      "Có! Gói Starter của chúng tôi hoàn toàn miễn phí. Bạn có thể bắt đầu kiếm tiền ngay lập tức không cần thanh toán.",
  },
  {
    question: "Tôi có thể nâng cấp hoặc hạ cấp bất kỳ lúc nào không?",
    answer:
      "Có, bạn có thể thay đổi gói của mình bất kỳ lúc nào. Nếu bạn nâng cấp, các thay đổi sẽ có hiệu lực ngay lập tức. Nếu bạn hạ cấp, nó sẽ có hiệu lực vào chu kỳ tiếp theo.",
  },
  {
    question: "Hoa hồng được trả bao lâu?",
    answer:
      "Hoa hồng được tính hàng tháng và được trả vào ngày 15 của tháng sau. Bạn có thể xem trạng thái thanh toán của mình trong bảng điều khiển bất kỳ lúc nào.",
  },
  {
    question: "Tôi có thể sử dụng nhiều liên kết affiliate không?",
    answer:
      "Có! Bạn có thể tạo liên kết affiliate không giới hạn cho các chiến dịch khác nhau để theo dõi hiệu suất một cách chi tiết.",
  },
  {
    question: "Có hỗ trợ nào không?",
    answer:
      "Đúng! Tất cả các gói đều bao gồm hỗ trợ. Gói Starter có hỗ trợ email, trong khi gói Professional và Enterprise có hỗ trợ ưu tiên 24/7.",
  },
];

interface PricingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function PricingModal({ isOpen, onClose }: PricingModalProps) {
  const [openFaqIndex, setOpenFaqIndex] = useState(0);
  const [isSignupOpen, setIsSignupOpen] = useState(false);
  const [isLoginOpen, setIsLoginOpen] = useState(false);

  const openSignup = () => {
    setIsLoginOpen(false);
    setIsSignupOpen(true);
  };

  const openLogin = () => {
    setIsSignupOpen(false);
    setIsLoginOpen(true);
  };

  const closeAuthModals = () => {
    setIsSignupOpen(false);
    setIsLoginOpen(false);
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} maxWidth="2xl">
      <div className="max-h-[80vh] overflow-y-auto custom-scrollbar">
        {/* Hero Section */}
        <div className="text-center mb-8">
          <div className="inline-block mb-4 px-4 py-2 bg-rose-500/10 rounded-full">
            <span className="text-sm font-semibold text-rose-400">
              Các Gói Affiliate
            </span>
          </div>
          <h2 className="text-3xl font-bold text-white mb-2">
            Tìm Gói Phù Hợp Cho Bạn
          </h2>
          <p className="text-sm text-gray-300">
            Bắt đầu miễn phí và nâng cấp khi bạn sẵn sàng. Không có hợp đồng dài
            hạn, hủy bất kỳ lúc nào.
          </p>
        </div>

        {/* Pricing Tiers */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
          {tiers.map((tier, index) => (
            <div
              key={index}
              className={`rounded-lg border transition-all ${
                tier.highlighted
                  ? "border-rose-500 bg-rose-500/10 ring-2 ring-rose-500/20 shadow-lg relative"
                  : "border-white/20 bg-white/5 hover:bg-white/10"
              } p-6`}
            >
              {tier.highlighted && (
                <div className="absolute -top-3 left-1/2 transform -translate-x-1/2">
                  <span className="bg-rose-500 text-white text-xs font-semibold px-3 py-1 rounded-full">
                    Được Đề Xuất
                  </span>
                </div>
              )}
              <h3 className="text-xl font-bold text-white mb-2">{tier.name}</h3>
              <p className="text-gray-300 text-xs mb-4">{tier.description}</p>
              <div className="mb-4">
                <span className="text-3xl font-bold text-white">
                  {tier.price}
                </span>
                {tier.period && (
                  <span className="text-gray-300 text-sm">{tier.period}</span>
                )}
              </div>
              <Button
                className="w-full mb-4"
                variant={tier.highlighted ? "primary" : "outline"}
                onClick={openSignup}
              >
                Bắt Đầu Ngay
              </Button>
              <ul className="space-y-2">
                {tier.features.map((feature, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <Check className="w-4 h-4 text-rose-400 flex-shrink-0 mt-0.5" />
                    <span className="text-xs text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        {/* FAQ Section */}
        <div className="border-t border-white/20 pt-6">
          <h3 className="text-2xl font-bold text-white text-center mb-4">
            Câu Hỏi Thường Gặp
          </h3>
          <div className="space-y-3">
            {faqs.map((faq, index) => (
              <div
                key={index}
                className="border border-white/20 rounded-lg overflow-hidden"
              >
                <button
                  onClick={() =>
                    setOpenFaqIndex(openFaqIndex === index ? -1 : index)
                  }
                  className="w-full px-4 py-3 flex items-center justify-between hover:bg-white/10 transition-colors"
                >
                  <span className="font-semibold text-left text-sm text-white">
                    {faq.question}
                  </span>
                  <ChevronDown
                    className={`w-4 h-4 text-gray-300 transition-transform ${
                      openFaqIndex === index ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {openFaqIndex === index && (
                  <div className="px-4 py-3 bg-white/5 border-t border-white/20">
                    <p className="text-xs text-gray-300">{faq.answer}</p>
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      <SignupModal
        isOpen={isSignupOpen}
        onClose={closeAuthModals}
        onSwitchToLogin={openLogin}
      />
      <LoginModal
        isOpen={isLoginOpen}
        onClose={closeAuthModals}
        onSwitchToSignup={openSignup}
      />
    </Modal>
  );
}
