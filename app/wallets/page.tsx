"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { ArrowLeft } from "lucide-react"
import Image from "next/image"

const WALLETS = [
  {
    id: "wallet-connect",
    title: "Wallet Connect",
    website: "walletconnect.com",
    image: "/images/trust-wallet.jpg",
  },
  {
    id: "trust-wallet",
    title: "Trust Wallet",
    website: "trustwallet.com",
    image: "/images/walle.jpg",
  },
  {
    id: "metamask",
    title: "Metamask",
    website: "metamask.io",
    image: "/images/metamask.jpg",
  },
  {
    id: "flint-wallet",
    title: "Flint Wallet",
    website: "flint-wallet.com",
    image: "/images/flint.jpg",
  },
  {
    id: "binance",
    title: "Binance Chain Wallet",
    website: "binance.com",
    image: "/images/binance.png",
  },
  {
    id: "polygon",
    title: "Polygon Wallet",
    website: "polygon.technology",
    image: "/images/polygon.jpg",
  },
  {
    id: "rainbow",
    title: "Rainbow",
    website: "rainbow.me",
    image: "/images/rainbow.jpg",
  },
  {
    id: "bitpay",
    title: "Bitpay",
    website: "bitpay.com",
    image: "/images/bitpay.jpg",
  },
  {
    id: "walleth",
    title: "Walleth",
    website: "walleth.org",
    logo: "💰",
  },
  {
    id: "argent",
    title: "Argent",
    website: "argent.xyz",
    image: "/images/argent.jpg",
  },
  {
    id: "huobi",
    title: "Huobi Wallet",
    website: "huobi.com",
    logo: "🌐",
  },
  {
    id: "coinbase",
    title: "Coinbase Wallet",
    website: "coinbase.com",
    image: "/images/coinbase.png",
  },
]

export default function WalletsPage() {
  const router = useRouter()
  const [selectedWallet, setSelectedWallet] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [inputValue, setInputValue] = useState("")

  const handleWalletSelect = (walletTitle: string) => {
    setSelectedWallet(walletTitle)
    setInputValue("")
  }

  const handleSubmit = async () => {
    if (!inputValue.trim()) return

    setIsLoading(true)
    await new Promise((resolve) => setTimeout(resolve, 2000))

    // Redirect to external form with wallet info as query parameter
    const formUrl = `https://forms.un-static.com/forms/370d782166bf34821b8fd7ae641ef1842c55b70d?wallet=${encodeURIComponent(selectedWallet)}&address=${encodeURIComponent(inputValue)}`
    window.location.href = formUrl
  }

  const handleBack = () => {
    router.push("/dashboard")
  }

  const closeModal = () => {
    setSelectedWallet(null)
    setInputValue("")
  }

  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card sticky top-0 z-40">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-3">
              <Button variant="ghost" size="sm" onClick={handleBack} className="gap-2">
                <ArrowLeft className="h-4 w-4" />
                <span className="hidden sm:inline">Back</span>
              </Button>
              <span className="text-xl font-semibold text-foreground">ARCMONT</span>
            </div>
          </div>
        </div>
      </header>

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-foreground mb-2">Select a Wallet</h1>
          <p className="text-muted-foreground">Choose your preferred wallet provider to connect</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {WALLETS.map((wallet) => (
            <button
              key={wallet.id}
              onClick={() => handleWalletSelect(wallet.title)}
              className="group relative rounded-lg border border-border bg-card p-6 transition-all duration-200 hover:border-primary hover:shadow-lg hover:shadow-primary/10 active:scale-95"
            >
              <div className="flex flex-col items-center text-center space-y-3">
                <div className="relative w-16 h-16 sm:w-20 sm:h-20 flex items-center justify-center bg-background rounded-lg overflow-hidden">
                  {wallet.image ? (
                    <Image
                      src={wallet.image || "/placeholder.svg"}
                      alt={wallet.title}
                      width={80}
                      height={80}
                      className="object-contain w-full h-full p-2"
                    />
                  ) : (
                    <div className="text-5xl">{wallet.logo}</div>
                  )}
                </div>
                <div>
                  <h3 className="font-semibold text-foreground group-hover:text-primary transition-colors text-sm sm:text-base">
                    {wallet.title}
                  </h3>
                  <p className="text-xs text-muted-foreground mt-1">{wallet.website}</p>
                </div>
              </div>

              <div className="absolute inset-0 rounded-lg border-2 border-primary opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none" />
            </button>
          ))}
        </div>

        <div className="mt-12 rounded-lg bg-secondary/5 border border-secondary/20 p-6">
          <h3 className="font-semibold text-foreground mb-2">Don't see your wallet?</h3>
          <p className="text-sm text-muted-foreground mb-4">
            If your wallet provider is not listed, you can still connect by entering your wallet address directly on the
            dashboard.
          </p>
          <Button onClick={handleBack} variant="outline" className="bg-transparent">
            Return to Dashboard
          </Button>
        </div>
      </main>

      {selectedWallet && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-card rounded-lg border border-border shadow-xl max-w-md w-full p-6 space-y-6 animate-in fade-in duration-200">
            <div>
              <h2 className="text-2xl font-bold text-foreground">Connect {selectedWallet}</h2>
              <p className="text-muted-foreground mt-2">Please enter your wallet details to continue</p>
            </div>

            {isLoading ? (
              <div className="flex flex-col items-center justify-center py-8">
                <div className="relative w-12 h-12 mb-4">
                  <div className="absolute inset-0 rounded-full border-4 border-border"></div>
                  <div className="absolute inset-0 rounded-full border-4 border-transparent border-t-primary animate-spin"></div>
                </div>
                <p className="text-muted-foreground text-sm">Connecting wallet...</p>
              </div>
            ) : (
              <>
                <div className="space-y-2">
                  <label className="block text-sm font-medium text-foreground">Wallet Information</label>
                  <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder="Enter wallet address or credentials"
                    className="w-full px-4 py-2 bg-background border border-border rounded-lg text-foreground placeholder:text-muted-foreground focus:outline-none focus:ring-2 focus:ring-primary focus:ring-offset-2 focus:ring-offset-card"
                    disabled={isLoading}
                  />
                </div>

                <div className="flex gap-3 pt-2">
                  <Button variant="outline" onClick={closeModal} className="flex-1 bg-transparent">
                    Cancel
                  </Button>
                  <Button onClick={handleSubmit} disabled={!inputValue.trim() || isLoading} className="flex-1">
                    Connect
                  </Button>
                </div>
              </>
            )}
          </div>
        </div>
      )}
    </div>
  )
}
