"use client"

import { useRouter } from "next/navigation"
import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Wallet, CheckCircle2, XCircle, X } from "lucide-react"

export function WalletConnect() {
  const router = useRouter()
  const [isConnected, setIsConnected] = useState(false)
  const [isConnecting, setIsConnecting] = useState(false)
  const [connectedAddress, setConnectedAddress] = useState("")
  const [showWalletForm, setShowWalletForm] = useState(false)
  const [walletInput, setWalletInput] = useState("")
  const [formError, setFormError] = useState("")

  const submitWalletAddress = () => {
    if (!walletInput.trim()) {
      setFormError("Please enter a wallet address")
      return
    }

    setIsConnecting(true)
    // Simulate wallet connection
    setTimeout(() => {
      setConnectedAddress(walletInput)
      setIsConnected(true)
      setIsConnecting(false)
      setShowWalletForm(false)
      setWalletInput("")
      setFormError("")
    }, 1500)
  }

  const connectWallet = () => {
    router.push("/wallets")
  }

  const disconnectWallet = () => {
    setIsConnected(false)
    localStorage.removeItem("selectedWallet")
  }

  const closeModal = () => {
    setShowWalletForm(false)
    setWalletInput("")
    setFormError("")
  }

  return (
    <>
      <Card className="border-border bg-card">
        <CardHeader>
          <CardTitle className="text-card-foreground">Connect Wallet</CardTitle>
          <CardDescription className="text-muted-foreground">
            Link your existing crypto wallet to your account
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          {!isConnected ? (
            <>
              <Button onClick={connectWallet} className="w-full bg-primary text-primary-foreground hover:bg-primary/90">
                <Wallet className="mr-2 h-4 w-4" />
                Connect Wallet
              </Button>

              <div className="space-y-2">
                <p className="text-xs font-medium text-muted-foreground">Supported Wallets:</p>
                <div className="grid grid-cols-3 gap-2">
                  <div className="rounded-lg border border-border bg-background p-3 text-center">
                    <p className="text-xs font-medium text-foreground">MetaMask</p>
                  </div>
                  <div className="rounded-lg border border-border bg-background p-3 text-center">
                    <p className="text-xs font-medium text-foreground">WalletConnect</p>
                  </div>
                  <div className="rounded-lg border border-border bg-background p-3 text-center">
                    <p className="text-xs font-medium text-foreground">Trust Wallet</p>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <>
              <div className="rounded-lg bg-accent/10 border border-accent/20 p-4">
                <div className="flex items-center gap-2 mb-3">
                  <CheckCircle2 className="h-5 w-5 text-accent" />
                  <p className="text-sm font-semibold text-foreground">Wallet Connected</p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div className="rounded-lg bg-background border border-border p-3">
                  <p className="text-xs text-muted-foreground mb-1">Balance</p>
                  <p className="text-lg font-semibold text-foreground">2.45 ETH</p>
                </div>
                <div className="rounded-lg bg-background border border-border p-3">
                  <p className="text-xs text-muted-foreground mb-1">Network</p>
                  <p className="text-lg font-semibold text-foreground">Ethereum</p>
                </div>
              </div>

              <Button onClick={disconnectWallet} variant="outline" className="w-full bg-transparent">
                <XCircle className="mr-2 h-4 w-4" />
                Disconnect Wallet
              </Button>
            </>
          )}
        </CardContent>
      </Card>

      {showWalletForm && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50 p-4">
          <div className="bg-card border border-border rounded-lg shadow-lg max-w-md w-full">
            <div className="flex items-center justify-between p-6 border-b border-border">
              <h2 className="text-lg font-semibold text-foreground">Connect Wallet</h2>
              <button onClick={closeModal} className="text-muted-foreground hover:text-foreground transition-colors">
                <X className="h-5 w-5" />
              </button>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <label className="block text-sm font-medium text-foreground mb-2">Wallet Address</label>
                <input
                  placeholder="Enter your wallet address"
                  value={walletInput}
                  onChange={(e) => {
                    setWalletInput(e.target.value)
                    setFormError("")
                  }}
                  className="bg-background border-border text-foreground"
                />
                {formError && <p className="text-sm text-red-500 mt-2">{formError}</p>}
                <p className="text-xs text-muted-foreground mt-2">Enter your wallet address</p>
              </div>

              <div className="flex gap-3 pt-4">
                <Button onClick={closeModal} variant="outline" className="flex-1 bg-transparent">
                  Cancel
                </Button>
                <Button
                  onClick={submitWalletAddress}
                  disabled={isConnecting}
                  className="flex-1 bg-primary text-primary-foreground hover:bg-primary/90"
                >
                  {isConnecting ? "Connecting..." : "Connect"}
                </Button>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
