"use client"

import Link from "next/link"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"
import { ArrowRight, Shield, TrendingUp, Wallet, Lock, Globe, BarChart3 } from "lucide-react"
import { TermsModal } from "@/components/terms-modal"

export default function HomePage() {
  const [showTerms, setShowTerms] = useState(false)

  const handleGetStarted = () => {
    setShowTerms(true)
  }

  const handleTermsAgree = () => {
    setShowTerms(false)
    localStorage.setItem("isAuthenticated", "true")
    localStorage.setItem("termsAccepted", "true")
    // Navigate to dashboard after accepting terms
    window.location.href = "/dashboard"
  }

  return (
    <div className="min-h-screen">
      {/* Header */}
      <header className="border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60 sticky top-0 z-50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
                <Wallet className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-semibold text-foreground">ARCMONT</span>
            </div>
            <nav className="hidden md:flex items-center gap-8">
              <Link
                href="#features"
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                Features
              </Link>
              <Link
                href="#about"
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                About
              </Link>
              <Link
                href="#security"
                className="text-sm font-medium text-muted-foreground hover:text-foreground transition-colors"
              >
                Security
              </Link>
            </nav>
            <Button onClick={handleGetStarted} className="bg-primary text-primary-foreground hover:bg-primary/90">
              Get Started
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden py-20 md:py-32">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-4xl text-center">
            <div className="inline-flex items-center gap-2 rounded-full bg-secondary/10 px-4 py-2 text-sm font-medium text-secondary mb-8">
              <div className="h-2 w-2 rounded-full bg-secondary animate-pulse" />
              Now accepting new investors
            </div>
            <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tight text-foreground mb-6 text-balance">
              Smart Investment Platform for Modern Wealth
            </h1>
            <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto text-pretty">
              Build your portfolio with confidence. Secure wallet integration, real-time analytics, and
              institutional-grade investment tools.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button
                onClick={handleGetStarted}
                size="lg"
                className="bg-primary text-primary-foreground hover:bg-primary/90 group"
              >
                Start Investing
                <ArrowRight className="ml-2 h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Button>
              <Button size="lg" variant="outline">
                Learn More
              </Button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="border-border bg-card hover:shadow-lg transition-shadow">
              <CardContent className="pt-8 pb-8">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary/10 mb-6">
                  <Shield className="h-6 w-6 text-secondary" />
                </div>
                <h3 className="text-xl font-semibold text-card-foreground mb-3">Secure Platform</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Bank-level encryption and multi-factor authentication to protect your investments and personal data.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border bg-card hover:shadow-lg transition-shadow">
              <CardContent className="pt-8 pb-8">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10 mb-6">
                  <TrendingUp className="h-6 w-6 text-accent" />
                </div>
                <h3 className="text-xl font-semibold text-card-foreground mb-3">Real-Time Analytics</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Track your portfolio performance with live market data and advanced analytics tools.
                </p>
              </CardContent>
            </Card>

            <Card className="border-border bg-card hover:shadow-lg transition-shadow">
              <CardContent className="pt-8 pb-8">
                <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary/10 mb-6">
                  <Wallet className="h-6 w-6 text-secondary" />
                </div>
                <h3 className="text-xl font-semibold text-card-foreground mb-3">Wallet Integration</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Seamless crypto wallet connection for secure and instant portfolio management.
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* About Section */}
      <section id="about" className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-balance">
                Built for Serious Investors
              </h2>
              <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
                ARCMONT combines traditional finance expertise with cutting-edge blockchain technology to deliver a
                comprehensive investment platform.
              </p>
              <div className="space-y-4">
                <div className="flex items-start gap-3">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-secondary/10 mt-1">
                    <Lock className="h-3 w-3 text-secondary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Institutional Security</h4>
                    <p className="text-sm text-muted-foreground">Multi-layer protection for your assets</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-accent/10 mt-1">
                    <Globe className="h-3 w-3 text-accent" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Global Markets</h4>
                    <p className="text-sm text-muted-foreground">Access to international investment opportunities</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-secondary/10 mt-1">
                    <BarChart3 className="h-3 w-3 text-secondary" />
                  </div>
                  <div>
                    <h4 className="font-semibold text-foreground mb-1">Advanced Analytics</h4>
                    <p className="text-sm text-muted-foreground">Professional-grade portfolio insights</p>
                  </div>
                </div>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4">
              <Card className="bg-card border-border">
                <CardContent className="pt-6 pb-6">
                  <div className="text-3xl font-bold text-secondary mb-2">$2.4B+</div>
                  <p className="text-sm text-muted-foreground">Assets Under Management</p>
                </CardContent>
              </Card>
              <Card className="bg-card border-border">
                <CardContent className="pt-6 pb-6">
                  <div className="text-3xl font-bold text-accent mb-2">150K+</div>
                  <p className="text-sm text-muted-foreground">Active Investors</p>
                </CardContent>
              </Card>
              <Card className="bg-card border-border">
                <CardContent className="pt-6 pb-6">
                  <div className="text-3xl font-bold text-secondary mb-2">24/7</div>
                  <p className="text-sm text-muted-foreground">Customer Support</p>
                </CardContent>
              </Card>
              <Card className="bg-card border-border">
                <CardContent className="pt-6 pb-6">
                  <div className="text-3xl font-bold text-accent mb-2">99.9%</div>
                  <p className="text-sm text-muted-foreground">Uptime Guarantee</p>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Security Section */}
      <section id="security" className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6 text-balance">
            Your Security is Our Priority
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-12 text-pretty">
            We employ industry-leading security measures to ensure your investments and personal information remain
            protected at all times.
          </p>
          <Button
            onClick={handleGetStarted}
            size="lg"
            className="bg-primary text-primary-foreground hover:bg-primary/90"
          >
            Open Your Account Today
          </Button>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border bg-card py-12">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div>
              <div className="flex items-center gap-2 mb-4">
                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-primary">
                  <Wallet className="h-4 w-4 text-primary-foreground" />
                </div>
                <span className="font-semibold text-foreground">ARCMONT</span>
              </div>
              <p className="text-sm text-muted-foreground">Professional investment platform for the modern investor.</p>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Platform</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Features
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Security
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Pricing
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Resources</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Documentation
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    API
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Support
                  </Link>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold text-foreground mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    About
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Contact
                  </Link>
                </li>
                <li>
                  <Link href="#" className="hover:text-foreground transition-colors">
                    Legal
                  </Link>
                </li>
              </ul>
            </div>
          </div>
          <div className="border-t border-border mt-8 pt-8 text-center text-sm text-muted-foreground">
            <p>&copy; 2025 ARCMONT. All rights reserved.</p>
          </div>
        </div>
      </footer>

      <TermsModal isOpen={showTerms} onAgree={handleTermsAgree} />
    </div>
  )
}
