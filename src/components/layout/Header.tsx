import Link from "next/link";
import Image from "next/image";
import UserMenu from "@/components/user-menu";

export const Header = () => {
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-30">
      <div className="mx-auto flex max-w-6xl items-center justify-between gap-4 px-6 py-5 text-white">
        <Link
          href="/home"
          className="pointer-events-auto flex items-center gap-3"
        >
          <div className="flex h-24 w-24 items-center justify-center overflow-hidden rounded-full border border-white/30 bg-white/10">
            <Image
              src="/logo.png"
              alt="Face Wash Fox logo"
              width={96}
              height={96}
              className="h-full w-full object-contain"
              priority
            />
          </div>
          <div>
            <p className="text-xl uppercase tracking-[0.3em] text-orange-600">
              Face Wash Fox
            </p>
            <p className="text-lg font-semibold"> Affiliate </p>
          </div>
        </Link>
        <nav className="pointer-events-auto hidden items-center gap-6 text-lg md:flex">
          <Link href="/campaigns" className="transition hover:text-orange-300">
            Chiến Dịch
          </Link>

          <a href="#updates" className="transition hover:text-orange-300">
            Về Chúng Tôi
          </a>
          <a href="#support" className="transition hover:text-orange-300">
            Hỗ Trợ
          </a>
        </nav>
        <UserMenu />
      </div>
    </header>
  );
};
