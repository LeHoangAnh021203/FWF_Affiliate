"use client"
import { useState } from "react"
import { ChevronDown } from 'lucide-react'

export function PricingFAQ() {
  const [openIndex, setOpenIndex] = useState(0)

  const faqs = [
    {
      question: "Tôi có thể bắt đầu miễn phí không?",
      answer: "Có! Gói Starter của chúng tôi hoàn toàn miễn phí. Bạn có thể bắt đầu kiếm tiền ngay lập tức không cần thanh toán."
    },
    {
      question: "Tôi có thể nâng cấp hoặc hạ cấp bất kỳ lúc nào không?",
      answer: "Có, bạn có thể thay đổi gói của mình bất kỳ lúc nào. Nếu bạn nâng cấp, các thay đổi sẽ có hiệu lực ngay lập tức. Nếu bạn hạ cấp, nó sẽ có hiệu lực vào chu kỳ tiếp theo."
    },
    {
      question: "Hoa hồng được trả bao lâu?",
      answer: "Hoa hồng được tính hàng tháng và được trả vào ngày 15 của tháng sau. Bạn có thể xem trạng thái thanh toán của mình trong bảng điều khiển bất kỳ lúc nào."
    },
    {
      question: "Tôi có thể sử dụng nhiều liên kết affiliate không?",
      answer: "Có! Bạn có thể tạo liên kết affiliate không giới hạn cho các chiến dịch khác nhau để theo dõi hiệu suất một cách chi tiết."
    },
    {
      question: "Có hỗ trợ nào không?",
      answer: "Đúng! Tất cả các gói đều bao gồm hỗ trợ. Gói Starter có hỗ trợ email, trong khi gói Professional và Enterprise có hỗ trợ ưu tiên 24/7."
    }
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/30">
      <div className="max-w-3xl mx-auto">
        <h2 className="text-4xl font-bold text-center mb-4 text-balance">Câu Hỏi Thường Gặp</h2>
        <p className="text-center text-muted-foreground mb-12 text-balance">
          Tìm câu trả lời cho những câu hỏi phổ biến về chương trình affiliate của chúng tôi
        </p>
        <div className="space-y-4">
          {faqs.map((faq, index) => (
            <div 
              key={index}
              className="border border-border rounded-lg overflow-hidden"
            >
              <button
                onClick={() => setOpenIndex(openIndex === index ? -1 : index)}
                className="w-full px-6 py-4 flex items-center justify-between hover:bg-secondary/50 transition-colors"
              >
                <span className="font-semibold text-left">{faq.question}</span>
                <ChevronDown 
                  className={`w-5 h-5 text-muted-foreground transition-transform ${
                    openIndex === index ? 'rotate-180' : ''
                  }`}
                />
              </button>
              {openIndex === index && (
                <div className="px-6 py-4 bg-secondary/20 border-t border-border">
                  <p className="text-muted-foreground">{faq.answer}</p>
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
