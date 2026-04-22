"use client"

import { Suspense, useState } from "react"
import { Canvas } from "@react-three/fiber"
import { OrbitControls, Preload } from "@react-three/drei"
import { ParticleSphere } from "@/components/particle-sphere"
import { LoginModal } from "@/components/auth/LoginModal"
import { SignupModal } from "@/components/auth/SignupModal"
import HowItWorkModal from "../howItWork/page"

const NAV_LINKS = [
  { label: "Features", href: "/feature" },
  { label: "How it Works", href: "/howItWork" },
  { label: "Pricing", href: "#pricing" },
]

const features = [
  {
    title: "Real-Time Tracking",
    description: "Monitor every click, conversion, and earning instantly",
  },
  {
    title: "Competitive Commissions",
    description: "Industry-leading payouts for your promotions",
  },
  {
    title: "Easy Link Generation",
    description: "Create custom tracking links in seconds",
  },
  {
    title: "Detailed Analytics",
    description: "Comprehensive reports on your performance",
  },
  {
    title: "Multiple Payouts",
    description: "Get paid via bank transfer or digital wallet",
  },
  {
    title: "Dedicated Support",
    description: "24/7 customer support for all questions",
  },
]

function CanvasLoader() {
  return (
    <div className="flex h-screen items-center justify-center">
      <div className="h-12 w-12 animate-spin rounded-full border-b-2 border-white" />
    </div>
  )
}

export default function FeaturePage() {
  const [isLoginOpen, setIsLoginOpen] = useState(false)
  const [isSignupOpen, setIsSignupOpen] = useState(false)

  const openLogin = () => {
    setIsSignupOpen(false)
    setIsLoginOpen(true)
  }

  const openSignup = () => {
    setIsLoginOpen(false)
    setIsSignupOpen(true)
  }

  const closeModals = () => {
    setIsLoginOpen(false)
    setIsSignupOpen(false)
  }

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
        <header className="pointer-events-auto flex flex-wrap items-center justify-between gap-4 mb-8">
          <a href="/" className="text-2xl font-semibold">
            Face Wash Fox
          </a>
          <nav className="hidden gap-8 text-sm text-gray-200 md:flex">
            {NAV_LINKS.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={`transition ${
                  link.href === "/feature"
                    ? "text-white font-medium"
                    : "hover:text-white"
                }`}
              >
                {link.label}
              </a>
            ))}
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

        <main className="pointer-events-auto flex-1 container mx-auto max-w-6xl py-8">
          {/* Header Section */}
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-white mb-4">
              Why Choose Face Wash Fox?
            </h1>
            <p className="text-lg text-gray-200">
              Everything you need to succeed as an affiliate
            </p>
          </div>

          {/* Features Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {features.map((feature, index) => (
              <div
                key={index}
                className="bg-white/10 backdrop-blur-sm rounded-lg p-6 border border-white/20 hover:bg-white/15 transition"
              >
                <div className="mb-4">
                  <div className="w-10 h-10 rounded-full bg-rose-500 flex items-center justify-center">
                    <svg
                      className="w-6 h-6 text-white"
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
                </div>
                <h3 className="text-lg font-bold text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-gray-300 text-sm leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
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
    </div>
  )
}
