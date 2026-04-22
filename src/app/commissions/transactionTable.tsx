"use client"

import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/Card"
import { Badge } from "@/components/ui/Badge"

const transactions = [
  { id: 1, affiliate: "John Smith", type: "Click", amount: 1.0, date: "2024-12-07", status: "completed" },
  { id: 2, affiliate: "Sarah Jones", type: "Order", amount: 30.0, date: "2024-12-07", status: "completed" },
  { id: 3, affiliate: "Mike Wilson", type: "Click", amount: 1.0, date: "2024-12-07", status: "completed" },
  { id: 4, affiliate: "Emma Brown", type: "Order", amount: 30.0, date: "2024-12-06", status: "completed" },
  { id: 5, affiliate: "Alex Taylor", type: "Payout", amount: -500.0, date: "2024-12-06", status: "processed" },
  { id: 6, affiliate: "John Smith", type: "Order", amount: 30.0, date: "2024-12-05", status: "completed" },
]

export default function TransactionsTable() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Transactions</CardTitle>
        <CardDescription>All clicks, orders, and payouts</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 font-medium text-foreground">Affiliate</th>
                <th className="text-left py-3 px-4 font-medium text-foreground">Type</th>
                <th className="text-right py-3 px-4 font-medium text-foreground">Amount</th>
                <th className="text-left py-3 px-4 font-medium text-foreground">Date</th>
                <th className="text-center py-3 px-4 font-medium text-foreground">Status</th>
              </tr>
            </thead>
            <tbody>
              {transactions.map((tx) => (
                <tr key={tx.id} className="border-b border-border hover:bg-muted/50">
                  <td className="py-3 px-4 text-foreground font-medium">{tx.affiliate}</td>
                  <td className="py-3 px-4">
                    <Badge variant="outline">{tx.type}</Badge>
                  </td>
                  <td
                    className={`py-3 px-4 text-right font-semibold ${tx.amount > 0 ? "text-green-600" : "text-red-600"}`}
                  >
                    ${Math.abs(tx.amount).toFixed(2)}
                  </td>
                  <td className="py-3 px-4 text-muted-foreground">{tx.date}</td>
                  <td className="py-3 px-4 text-center">
                    <Badge variant="default">{tx.status}</Badge>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </CardContent>
    </Card>
  )
}
