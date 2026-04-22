"use client";

import { useState, useRef, useEffect } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Link from "next/link";
import { clearSession, getStoredSession, isAdmin } from "@/lib/auth";
import type { AuthSession } from "@/types";

interface UserMenuProps {
  name?: string;
  tier?: string;
  email?: string;
  avatarSrc?: string;
}

const tierStyleMap: Record<
  string,
  { text: string; border: string; badge: string }
> = {
  đồng: {
    text: "text-amber-600",
    border: "border-amber-600/60",
    badge: "text-amber-600",
  },
  bạc: {
    text: "text-slate-200",
    border: "border-slate-200/60",
    badge: "text-slate-200",
  },
  vàng: {
    text: "text-yellow-300",
    border: "border-yellow-300/60",
    badge: "text-yellow-200",
  },
  default: {
    text: "text-white/70",
    border: "border-white/20",
    badge: "text-white/70",
  },
};

export default function UserMenu({
  name = "Publisher",
  tier = "Vàng",
  email = "demo@facewashfox.com",
  avatarSrc = "/logo.png",
}: UserMenuProps) {
  const [session, setSession] = useState<AuthSession | null>(null);
  const [isOpen, setIsOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const router = useRouter();

  useEffect(() => {
    setSession(getStoredSession());
    const handleStorage = () => {
      setSession(getStoredSession());
    };
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("storage", handleStorage);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("storage", handleStorage);
    };
  }, []);

  const displayName = session?.user.name ?? name;
  const displayTier = session?.user.tier ?? tier;
  const displayEmail = session?.user.email ?? email;
  const displayAvatar = session?.user.avatar ?? avatarSrc;

  const tierKey = displayTier?.toLowerCase() || "default";
  const tierStyles = tierStyleMap[tierKey] || tierStyleMap.default;

  const userIsAdmin = isAdmin(session?.user ?? displayEmail);

  const handleLogout = () => {
    clearSession("/");
    setIsOpen(false);
    router.push("/");
  };

  return (
    <div className="pointer-events-auto relative" ref={menuRef}>
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className={`flex items-center gap-3 rounded-full border ${tierStyles.border} bg-white/5 px-4 py-2 text-left text-white transition hover:bg-white/10`}
      >
        <div className={`h-10 w-10 overflow-hidden rounded-full border ${tierStyles.border}`}>
          <Image
            src={displayAvatar}
            alt={`${displayName} avatar`}
            width={40}
            height={40}
            className="h-full w-full object-cover"
          />
        </div>
        <div className="hidden flex-col text-xs uppercase tracking-[0.2em] text-white/70 sm:flex">
          <span>{displayName}</span>
          <span className={`text-[0.85em] ${tierStyles.text}`}>{displayTier}</span>
        </div>
        <svg
          className={`h-4 w-4 text-white transition-transform ${
            isOpen ? "rotate-180" : ""
          }`}
          viewBox="0 0 20 20"
          fill="currentColor"
        >
          <path
            fillRule="evenodd"
            d="M5.23 7.21a.75.75 0 011.06.02L10 10.94l3.71-3.71a.75.75 0 111.06 1.06l-4.24 4.25a.75.75 0 01-1.06 0L5.21 8.27a.75.75 0 01.02-1.06z"
            clipRule="evenodd"
          />
        </svg>
      </button>

      {isOpen && (
        <div className="absolute right-0 mt-3 w-56 rounded-2xl border border-white/20 bg-black/80 p-4 text-white shadow-2xl backdrop-blur">
          <div className="mb-3 border-b border-white/10 pb-3 text-xs uppercase tracking-[0.2em] text-white/70">
            <p>{displayName}</p>
            <p className={tierStyles.text}>{displayTier}</p>
            <p className="normal-case tracking-normal text-white/60">{displayEmail}</p>
          </div>
          <Link
            href="/account"
            onClick={() => setIsOpen(false)}
            className="mb-3 flex w-full items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
              />
            </svg>
            Thông tin tài khoản
          </Link>
          {!userIsAdmin && (
            <Link
              href="/my-commissions"
              onClick={() => setIsOpen(false)}
              className="mb-3 flex w-full items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10"
            >
              <svg
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8V6m0 12v-2m9-3c0 7-9 11-9 11S3 20 3 13a9 9 0 1118 0z"
                />
              </svg>
              Hoa hồng của tôi
            </Link>
          )}
          {userIsAdmin && (
            <>
              <Link
                href="/admin"
                onClick={() => setIsOpen(false)}
                className="mb-3 flex w-full items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                <svg
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"
                  />
                </svg>
                Quản lý tài khoản
              </Link>
              <Link
                href="/commissions"
                onClick={() => setIsOpen(false)}
                className="mb-3 flex w-full items-center justify-center gap-2 rounded-full border border-white/20 bg-white/5 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                <svg
                  className="h-4 w-4"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8V6m0 12v-2m9-3c0 7-9 11-9 11S3 20 3 13a9 9 0 1118 0z"
                  />
                </svg>
                Hoa hồng
              </Link>
            </>
          )}
          <button
            type="button"
            onClick={handleLogout}
            className="flex w-full items-center justify-center gap-2 rounded-full bg-rose-500 px-4 py-2 text-sm font-semibold text-white transition hover:bg-rose-600"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"
              />
            </svg>
            Log out
          </button>
        </div>
      )}
    </div>
  );
}
