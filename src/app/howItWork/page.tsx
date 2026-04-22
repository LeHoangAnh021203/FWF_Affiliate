"use client";
import { Suspense, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { OrbitControls, Preload } from "@react-three/drei";
import { ParticleSphere } from "@/components/particle-sphere";
import { LoginModal } from "@/components/auth/LoginModal";
import { SignupModal } from "@/components/auth/SignupModal";
import { Navigation } from "@/components/navigation";
import { HowItWorksHero } from "@/components/howItWorkHero";
import { ProcessSteps } from "@/components/processSteps";
import { CTASection } from "@/components/ctaSection";

const NAV_LINKS = [
  { label: "Features", href: "/feature" },
  { label: "How it Works", href: "/howItWork" },
  { label: "Pricing", href: "#pricing" },
];

interface HowItWorkModalProps {
  isOpen: boolean;
  onClose: () => void;
}

function CanvasLoader() {
  return (
    <div className="flex h-screen items-center justify-center">
      <div className="h-12 w-12 animate-spin rounded-full border-b-2 border-white" />
    </div>
  );
}

export default function HowItWorkPage() {
  const [isLoginOpen, setIsLoginOpen] = useState(false);
  const [isSignupOpen, setIsSignupOpen] = useState(false);

  const openLogin = () => {
    setIsSignupOpen(false);
    setIsLoginOpen(true);
  };

  const openSignup = () => {
    setIsLoginOpen(false);
    setIsSignupOpen(true);
  };

  const closeModals = () => {
    setIsLoginOpen(false);
    setIsSignupOpen(false);
  };
  return (
    <div className="min-h-screen bg-background">
        
      <Navigation />
      <HowItWorksHero />
      <ProcessSteps />
      <CTASection />
    </div>
  );
}
