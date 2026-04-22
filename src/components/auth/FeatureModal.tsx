"use client"

import { Modal } from "../ui/Modal"

interface FeatureModalProps {
  isOpen: boolean
  onClose: () => void
}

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

export function FeatureModal({ isOpen, onClose }: FeatureModalProps) {
  return (
    <Modal isOpen={isOpen} onClose={onClose} maxWidth="xl">
      <div className="max-h-[80vh] overflow-y-auto">
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-white mb-2">
            Why Choose Face Wash Fox?
          </h2>
          <p className="text-sm text-gray-300">
            Everything you need to succeed as an affiliate
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {features.map((feature, index) => (
            <div
              key={index}
              className="bg-white/10 backdrop-blur-sm rounded-lg p-5 border border-white/20 hover:bg-white/15 transition"
            >
              <div className="mb-3">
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
      </div>
    </Modal>
  )
}

