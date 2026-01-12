import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { TrendingUp, TrendingDown } from "lucide-react"

export function PortfolioOverview() {
  const investments = [
    {
      name: "Bitcoin (BTC)",
      amount: "$0.00",
      shares: "0 BTC",
      change: "0%",
      positive: true,
    },
    {
      name: "Ethereum (ETH)",
      amount: "$0.00",
      shares: "0 ETH",
      change: "0%",
      positive: true,
    },
    {
      name: "S&P 500 Index",
      amount: "$0.00",
      shares: "0 shares",
      change: "0%",
      positive: true,
    },
    {
      name: "Tech Growth Fund",
      amount: "$0.00",
      shares: "0 shares",
      change: "0%",
      positive: false,
    },
  ]

  return (
    <Card className="border-border bg-card">
      <CardHeader>
        <CardTitle className="text-card-foreground">Active Investments</CardTitle>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {investments.map((investment, index) => (
            <div
              key={index}
              className="flex items-center justify-between p-4 rounded-lg bg-muted/30 border border-border"
            >
              <div>
                <p className="font-semibold text-foreground">{investment.name}</p>
                <p className="text-sm text-muted-foreground mt-1">{investment.shares}</p>
              </div>
              <div className="text-right">
                <p className="font-semibold text-foreground">{investment.amount}</p>
                <div className="flex items-center gap-1 mt-1">
                  {investment.positive ? (
                    <TrendingUp className="h-3 w-3 text-accent" />
                  ) : (
                    <TrendingDown className="h-3 w-3 text-destructive" />
                  )}
                  <p className={`text-sm ${investment.positive ? "text-accent" : "text-destructive"}`}>
                    {investment.change}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
