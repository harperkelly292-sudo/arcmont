"use client"

import type React from "react"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card } from "@/components/ui/card"
import { AlertCircle } from "lucide-react"

interface TermsModalProps {
  isOpen: boolean
  onAgree: () => void
}

export function TermsModal({ isOpen, onAgree }: TermsModalProps) {
  const [scrolledToBottom, setScrolledToBottom] = useState(false)

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const target = e.currentTarget
    const isAtBottom = target.scrollHeight - target.scrollTop - target.clientHeight < 50
    setScrolledToBottom(isAtBottom)
  }

  if (!isOpen) {
    return null
  }

  return (
    <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50 p-4">
      <Card className="w-full max-w-2xl max-h-[90vh] flex flex-col border-border bg-card">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-border">
          <div className="flex items-center gap-3">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary/10">
              <AlertCircle className="h-5 w-5 text-primary" />
            </div>
            <h2 className="text-xl font-bold text-foreground">Terms and Conditions</h2>
          </div>
        </div>

        {/* Content */}
        <div onScroll={handleScroll} className="flex-1 overflow-y-auto px-6 py-6 space-y-4">
          <div className="space-y-4 text-sm text-foreground/90">
            <section className="space-y-2">
              <h3 className="font-semibold text-foreground">Welcome to ARCMONT</h3>
              <p>
                By accessing or using our website, you agree to these Terms and Conditions. If you do not agree, do not
                use the website.
              </p>
            </section>

            <section className="space-y-2">
              <h3 className="font-semibold text-foreground">Age and Compliance Requirements</h3>
              <p>
                You must be 18 years and above, comply with applicable laws in your country, and not be prohibited from
                using crypto services.
              </p>
            </section>

            <section className="space-y-2">
              <h3 className="font-semibold text-foreground">Non-Custodial Nature</h3>
              <p>ARCMONT is a non-custodial website. We:</p>
              <ul className="list-disc list-inside space-y-1 ml-2">
                <li>Do not hold user funds</li>
                <li>Do not transfer assets on your behalf</li>
                <li>Cannot access your wallet</li>
                <li>Never request private keys or seed phrases</li>
              </ul>
              <p className="mt-2">You are fully responsible for your wallet security.</p>
            </section>

            <section className="space-y-2">
              <h3 className="font-semibold text-foreground">Services Provided</h3>
              <p>We provide market analysis, tools, alerts, signals, and investment opportunities.</p>
            </section>

            <section className="space-y-2">
              <h3 className="font-semibold text-foreground">Liability Disclaimer</h3>
              <p>ARCMONT is not responsible for:</p>
              <ul className="list-disc list-inside space-y-1 ml-2">
                <li>Trading losses</li>
                <li>Incorrect market predictions</li>
                <li>Missed opportunities</li>
                <li>Technical errors affecting market access</li>
              </ul>
            </section>

            <section className="space-y-2">
              <h3 className="font-semibold text-foreground">Wallet Connection</h3>
              <p>
                When you connect a wallet, the website may read balance to ensure users are ready to invest. We do not
                collect private keys or full access credentials. You may disconnect your wallet at any time.
              </p>
            </section>

            <section className="space-y-2">
              <h3 className="font-semibold text-foreground">Fees and Payments</h3>
              <p>
                Some features may require payment. We may charge subscription fees, introduce premium tools, and change
                pricing over time.
              </p>
            </section>

            <section className="space-y-2">
              <h3 className="font-semibold text-foreground">Prohibited Use</h3>
              <p>You agree not to use the website to:</p>
              <ul className="list-disc list-inside space-y-1 ml-2">
                <li>Conduct scams and fraud</li>
                <li>Manipulate markets</li>
                <li>Launder money</li>
                <li>Violate sanctions or law</li>
                <li>Impersonation</li>
              </ul>
              <p className="mt-2">We may suspend or terminate accounts violating these terms.</p>
            </section>

            <section className="space-y-2">
              <h3 className="font-semibold text-foreground">Privacy</h3>
              <p>We may collect limited information to improve services. We do not sell personal data.</p>
            </section>

            <section className="space-y-2">
              <h3 className="font-semibold text-foreground">Changes to Terms</h3>
              <p>We may update these terms at any time. Continued use of the platform means you accept the changes.</p>
            </section>

            <section className="space-y-2">
              <h3 className="font-semibold text-foreground">Contact</h3>
              <p>If you have questions, please contact us via email or Telegram.</p>
            </section>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-border p-6 space-y-3">
          <p className="text-xs text-muted-foreground">
            {scrolledToBottom
              ? "You have read the entire Terms and Conditions."
              : "Please scroll down to read the complete Terms and Conditions before agreeing."}
          </p>
          <Button
            onClick={onAgree}
            disabled={!scrolledToBottom}
            className="w-full bg-primary text-primary-foreground hover:bg-primary/90 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {scrolledToBottom ? "I Agree to Terms and Conditions" : "Scroll down to continue"}
          </Button>
        </div>
      </Card>
    </div>
  )
}
