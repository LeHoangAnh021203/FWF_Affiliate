import { Check, LinkIcon, TrendingUp } from 'lucide-react'

export function ProcessSteps() {
  const steps = [
    {
      number: "1",
      title: "Đăng Ký Làm Affiliate",
      description: "Tạo tài khoản miễn phí và được phê duyệt trong vòng 24 giờ",
      icon: Check,
      details: [
        "Điền thông tin cơ bản",
        "Xác thực email",
        "Chờ phê duyệt từ đội ngũ"
      ]
    },
    {
      number: "2",
      title: "Tạo Link Affiliate",
      description: "Nhận được link theo dõi độc nhất để chia sẻ trên các nền tảng của bạn",
      icon: LinkIcon,
      details: [
        "Chọn chiến dịch",
        "Tạo link theo dõi",
        "Tùy chỉnh tham số"
      ]
    },
    {
      number: "3",
      title: "Kiếm Hoa Hồng",
      description: "Nhận hoa hồng cho mỗi bán hàng thành công được thực hiện qua link của bạn",
      icon: TrendingUp,
      details: [
        "Theo dõi chuyển đổi real-time",
        "Nhận hoa hồng hàng tháng",
        "Rút tiền một cách dễ dàng"
      ]
    }
  ]

  return (
    <section className="py-20 px-4 sm:px-6 lg:px-8 bg-secondary/30">
      <div className="max-w-7xl mx-auto">
        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => {
            const Icon = step.icon
            return (
              <div key={index} className="relative">
                <div className="flex items-center gap-4 mb-6">
                  <div className="flex-shrink-0 w-12 h-12 bg-primary rounded-full flex items-center justify-center text-primary-foreground font-bold text-lg">
                    {step.number}
                  </div>
                </div>
                <h3 className="text-2xl font-bold mb-3">{step.title}</h3>
                <p className="text-muted-foreground mb-6">{step.description}</p>
                <ul className="space-y-3">
                  {step.details.map((detail, idx) => (
                    <li key={idx} className="flex items-start gap-3">
                      <Icon className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span className="text-sm">{detail}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
