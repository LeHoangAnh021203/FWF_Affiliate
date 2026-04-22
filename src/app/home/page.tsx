import InfiniteGallery from "@/components/infiniteGallery";
import { Header, Footer } from "@/components/layout";

export default function Home() {
  const sampleImages = [
    { src: "/Cáo tiền/Asset 1@4x.png", alt: "Chiến dịch nổi bật", label: "Chiến Dịch", href: "/feature" },
    { src: "/Cáo tiền/Asset 2@4x.png", alt: "Bảng giá", label: "Bảng Giá", href: "/pricing" },
    { src: "/Cáo tiền/Asset 3@4x.png", alt: "Hệ thống hoạt động", label: "Cách Hoạt Động", href: "/howItWork" },
    { src: "/logo.png", alt: "Trang tổng quan", label: "Dashboard", href: "/home" },
  ];

  return (
    <main className="relative min-h-screen">
      <Header />

      <InfiniteGallery
        images={sampleImages}
        speed={10}
        zSpacing={3}
        visibleCount={12}
        falloff={{ near: 0.8, far: 14 }}
        className="h-screen w-full overflow-hidden rounded-lg"
      />

      <div className="pointer-events-none fixed inset-0 flex h-screen items-center justify-center px-3 text-center text-orange-200 mix-blend-exclusion">
        <h1 className="font-serif text-4xl tracking-tight md:text-5xl">
          <span className="italic">Rất vui được đồng hành cùng bạn</span> trên
          hệ thống Affiliate của Face Wash Fox.
        </h1>
      </div>

      <Footer />
    </main>
  );
}
