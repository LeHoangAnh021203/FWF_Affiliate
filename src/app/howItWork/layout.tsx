import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Cách Kiếm Tiền | Face Wash Fox Affiliate Program",
  description:
    "Tìm hiểu cách hoạt động của chương trình affiliate Face Wash Fox. Ba bước đơn giản để bắt đầu kiếm hoa hồng từ việc quảng bá sản phẩm chăm sóc da.",
};

export default function HowItWorkLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}

