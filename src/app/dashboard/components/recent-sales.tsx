
"use client"

import {
  Avatar,
  AvatarFallback,
  AvatarImage,
} from "@/components/ui/avatar"
import { useStock } from "@/hooks/use-stock"

export function RecentSales() {
  const { sales } = useStock()
  const recentSales = sales.slice(0, 5)

  return (
    <div className="space-y-8">
      {recentSales.map((sale, index) => (
        <div className="flex items-center" key={`${sale.id}-${index}`}>
          <Avatar className="h-9 w-9">
             <AvatarImage src={`https://placehold.co/100x100.png`} data-ai-hint="receipt icon" alt="Avatar" />
            <AvatarFallback>{sale.productName.charAt(0)}</AvatarFallback>
          </Avatar>
          <div className="ml-4 space-y-1">
            <p className="text-sm font-medium leading-none">{sale.productName}</p>
            <p className="text-sm text-muted-foreground">
              Vendu par {sale.soldBy}
            </p>
          </div>
          <div className="ml-auto font-medium">
            +{sale.totalPrice.toLocaleString('fr-FR', { minimumFractionDigits: 3, maximumFractionDigits: 3 })} DT
          </div>
        </div>
      ))}
    </div>
  )
}
