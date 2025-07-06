
'use client';

import { Card, CardContent } from "@/components/ui/card";
import { ChevronRight, Link2 } from "lucide-react";
import Link from "next/link";

export default function IntegrationsPage() {
  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Intégrations</h2>
        <p className="text-muted-foreground">
          Connectez des services externes pour étendre les fonctionnalités de votre application.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        <Link href="/dashboard/integrations/livraison" className="group block">
          <Card className="overflow-hidden transition-shadow duration-300 group-hover:shadow-lg">
            <CardContent className="flex h-40 items-center justify-center p-6">
              <img
                src="/first-delivery-logo.png"
                alt="First Delivery Logo"
                className="h-auto w-40 max-h-full object-contain"
              />
            </CardContent>
            <div className="max-h-0 overflow-hidden opacity-0 transition-all duration-300 ease-in-out group-hover:max-h-40 group-hover:opacity-100">
                <div className="border-t p-4">
                  <div className="inline-flex items-center justify-between gap-2 whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 bg-primary text-primary-foreground hover:bg-primary/90 h-10 px-4 py-2 w-full">
                    <div className="flex items-center gap-2">
                        <Link2 className="h-4 w-4" />
                        <span>Intégrer</span>
                    </div>
                    <ChevronRight className="h-4 w-4" />
                  </div>
                </div>
            </div>
          </Card>
        </Link>
      </div>
    </div>
  );
}
