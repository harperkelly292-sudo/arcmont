"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Copy, RefreshCw, CheckCircle2 } from "lucide-react"

export function WalletGenerator() {
  const [walletAddress, setWalletAddress] = useState("")
  const [copied, setCopied] = useState(false)

  const generateWallet = () => {
    // Generate a random wallet address (mock)
    const characters = "0123456789abcdef"
    let address = "0x"
    for (let i = 0; i < 40; i++) {
      address += characters.charAt(Math.floor(Math.random() * characters.length))
    }
    setWalletAddress(address)
    setCopied(false)
  }

  const copyToClipboard = async () => {
    if (walletAddress) {
      await navigator.clipboard.writeText(walletAddress)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    }
  }

  return (
    <Card className="border-border bg-card">
      <CardHeader>
        <CardTitle className="text-card-foreground">Generate Deposit Wallet</CardTitle>
        <CardDescription className="text-muted-foreground">Create a unique wallet address for deposits</CardDescription>
      </CardHeader>
      <CardContent className="space-y-4">
        <Button
          onClick={generateWallet}
          className="w-full bg-secondary text-secondary-foreground hover:bg-secondary/90"
        >
          <RefreshCw className="mr-2 h-4 w-4" />
          Generate New Wallet Address
        </Button>

        {walletAddress && (
          <div className="space-y-3">
            <div className="rounded-lg bg-muted/50 p-4 border border-border">
              <p className="text-xs font-medium text-muted-foreground mb-2">Deposit Address</p>
              <p className="text-sm font-mono text-foreground break-all">{walletAddress}</p>
            </div>

            <Button onClick={copyToClipboard} variant="outline" className="w-full bg-transparent" disabled={copied}>
              {copied ? (
                <>
                  <CheckCircle2 className="mr-2 h-4 w-4 text-accent" />
                  Copied!
                </>
              ) : (
                <>
                  <Copy className="mr-2 h-4 w-4" />
                  Copy Address
                </>
              )}
            </Button>

            <div className="bg-accent/10 border border-accent/20 rounded-lg p-3">
              <p className="text-xs text-accent leading-relaxed">
                <strong>Important:</strong> Send only supported cryptocurrencies to this address. Sending unsupported
                assets may result in permanent loss.
              </p>
            </div>
          </div>
        )}

        {!walletAddress && (
          <div className="text-center py-8">
            <p className="text-sm text-muted-foreground">Click the button above to generate a deposit wallet address</p>
          </div>
        )}
      </CardContent>
    </Card>
  )
}
