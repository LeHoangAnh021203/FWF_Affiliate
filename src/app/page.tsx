"use client";

import { Suspense, useEffect, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Preload } from "@react-three/drei";
import { ParticleSphere } from "@/components/particle-sphere";
import { LoginModal } from "@/components/auth/LoginModal";
import { SignupModal } from "@/components/auth/SignupModal";
import { FeatureModal } from "@/components/auth/FeatureModal";
import { HowItWorkModal } from "@/components/auth/HowItWorkModal";
import { PricingModal } from "@/components/auth/PricingModal";

const TRUSTED_BRANDS = [
  { label: "Instagram", href: "https://www.instagram.com/facewashfox/" },
  { label: "TikTok", href: "https://www.tiktok.com/@facewashfox" },
  { label: "YouTube", href: "https://www.youtube.com/@facewashfox" },
  { label: "Facebook", href: "https://www.facebook.com/facewashfox" },
];
const NAV_LINKS = [
  { label: "Features", href: "#features", isModal: true, modalType: "feature" },
  {
    label: "How it Works",
    href: "#how-it-works",
    isModal: true,
    modalType: "howItWork",
  },
  { label: "Pricing", href: "#pricing", isModal: true, modalType: "pricing" },
];

function CanvasLoader() {
  return (
    <div className="flex h-screen items-center justify-center">
      <div className="h-12 w-12 animate-spin rounded-full border-b-2 border-white" />
    </div>
  );
}

export default function Home() {
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isSignupOpen, setIsSignupOpen] = useState(false);
  const [isFeatureOpen, setIsFeatureOpen] = useState(false);
  const [isHowItWorkOpen, setIsHowItWorkOpen] = useState(false);
  const [isPricingOpen, setIsPricingOpen] = useState(false);
  const [userStats, setUserStats] = useState<{
    total: number;
    approved: number;
    pending: number;
    rejected: number;
    banned: number;
  } | null>(null);
  const [statsError, setStatsError] = useState<string | null>(null);

  const openLogin = () => {
    setIsSignupOpen(false);
    setIsFeatureOpen(false);
    setIsHowItWorkOpen(false);
    setIsPricingOpen(false);
    setIsLoginOpen(true);
  };

  const openSignup = () => {
    setIsLoginOpen(false);
    setIsFeatureOpen(false);
    setIsHowItWorkOpen(false);
    setIsPricingOpen(false);
    setIsSignupOpen(true);
  };

  const openFeature = () => {
    setIsLoginOpen(false);
    setIsSignupOpen(false);
    setIsHowItWorkOpen(false);
    setIsPricingOpen(false);
    setIsFeatureOpen(true);
  };

  const openHowItWork = () => {
    setIsLoginOpen(false);
    setIsSignupOpen(false);
    setIsFeatureOpen(false);
    setIsPricingOpen(false);
    setIsHowItWorkOpen(true);
  };

  const openPricing = () => {
    setIsLoginOpen(false);
    setIsSignupOpen(false);
    setIsFeatureOpen(false);
    setIsHowItWorkOpen(false);
    setIsPricingOpen(true);
  };

  const closeModals = () => {
    setIsLoginOpen(false);
    setIsSignupOpen(false);
    setIsFeatureOpen(false);
    setIsHowItWorkOpen(false);
    setIsPricingOpen(false);
  };

  useEffect(() => {
    let mounted = true;

    const fetchStats = async () => {
      try {
        const response = await fetch("/api/users/stats");
        const data = await response.json();

        if (!mounted) return;

        if (data.success) {
          setUserStats(data.data);
          setStatsError(null);
        } else {
          setStatsError(data.message || "Không thể lấy thống kê");
        }
      } catch (error) {
        if (mounted) {
          setStatsError("Không thể lấy thống kê");
        }
      }
    };

    fetchStats();

    return () => {
      mounted = false;
    };
  }, []);

  const formatNumber = (value?: number) => {
    if (typeof value !== "number") return "--";
    return value.toLocaleString("vi-VN");
  };

  return (
    <div className="relative min-h-screen w-full overflow-hidden bg-black text-white">
      <div className="absolute inset-0">
        <Suspense fallback={<CanvasLoader />}>
          <Canvas
            camera={{ position: [-10, 1.5, 10], fov: 50 }}
            gl={{ antialias: true, alpha: true }}
            dpr={[1, 2]}
            performance={{ min: 0.5 }}
          >
            <ambientLight intensity={0.5} />
            <pointLight position={[10, 10, 10]} intensity={1} />
            <Suspense fallback={null}>
              <ParticleSphere />
            </Suspense>
            <OrbitControls
              enablePan
              enableZoom
              enableRotate
              minDistance={5}
              maxDistance={20}
            />
            <Preload all />
          </Canvas>
        </Suspense>
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/70 via-black/50 to-black/80" />
      </div>

      <div className="pointer-events-none relative z-10 flex min-h-screen flex-col p-6 md:p-12">
        <header className="pointer-events-auto flex flex-wrap items-center justify-between gap-4">
          <span className="text-2xl font-semibold">Face Wash Fox</span>
          <nav className="hidden gap-8 text-sm text-gray-200 md:flex">
            {NAV_LINKS.map((link) =>
              link.isModal ? (
                <button
                  key={link.label}
                  onClick={
                    link.modalType === "feature"
                      ? openFeature
                      : link.modalType === "howItWork"
                      ? openHowItWork
                      : openPricing
                  }
                  className="transition hover:text-white"
                >
                  {link.label}
                </button>
              ) : (
                <a
                  key={link.label}
                  href={link.href}
                  className="transition hover:text-white"
                >
                  {link.label}
                </a>
              )
            )}
          </nav>

          <div className="flex items-center gap-3">
            <button
              onClick={openLogin}
              className="rounded-full px-4 py-2 text-sm font-medium text-gray-200 transition hover:text-white"
            >
              Sign In
            </button>
            <button
              onClick={openSignup}
              className="rounded-full bg-rose-500 px-5 py-2 text-sm font-semibold text-white shadow-sm transition hover:bg-rose-600"
            >
              Get Started
            </button>
          </div>
        </header>

        <main className="pointer-events-none flex flex-1 flex-col items-center justify-center text-center">
          <div className="max-w-3xl space-y-6">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-rose-300">
              Trusted affiliate program
            </p>
            <h1 className="text-4xl font-semibold leading-tight md:text-6xl">
              Earn Real Money Promoting{" "}
              <span className="text-rose-400">Face Wash Fox</span>
            </h1>
            <p className="text-lg text-gray-200">
              Join our affiliate network and start earning generous commissions.
              Track every click, conversion, and payment in real-time with
              intuitive dashboards.
            </p>
          </div>

          <div className="pointer-events-auto mt-8 flex flex-wrap items-center justify-center gap-4">
            <button
              onClick={openSignup}
              className="rounded-full bg-rose-500 px-6 py-3 font-semibold text-white shadow-lg transition hover:bg-rose-600"
            >
              Become an Affiliate
            </button>
            <button className="rounded-full border border-white/40 px-6 py-3 font-semibold text-white transition hover:border-white hover:bg-white/10">
              Learn More
            </button>
          </div>

          <div className="pointer-events-auto mt-12 w-full max-w-3xl border-t border-white/20 pt-6">
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-gray-300">
              Trusted by influencers and creators
            </p>
            <div className="mt-4 flex flex-wrap items-center justify-center gap-6 text-sm font-medium text-gray-200">
              {TRUSTED_BRANDS.map((brand) => (
                <a
                  key={brand.label}
                  href={brand.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="transition hover:text-white hover:underline"
                >
                  {brand.label}
                </a>
              ))}
            </div>
          </div>
        </main>
      </div>

      <LoginModal
        isOpen={isLoginOpen}
        onClose={closeModals}
        onSwitchToSignup={openSignup}
      />
      <SignupModal
        isOpen={isSignupOpen}
        onClose={closeModals}
        onSwitchToLogin={openLogin}
      />
      <FeatureModal isOpen={isFeatureOpen} onClose={closeModals} />
      <HowItWorkModal isOpen={isHowItWorkOpen} onClose={closeModals} />
      <PricingModal isOpen={isPricingOpen} onClose={closeModals} />
    </div>
  );
}
