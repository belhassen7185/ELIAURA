'use client';

import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { ArrowRight, Truck } from "lucide-react";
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
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        <Link href="/dashboard/integrations/livraison" className="block hover:shadow-lg transition-shadow rounded-lg">
            <Card className="h-full flex flex-col">
            <CardHeader>
                <div className="flex items-center gap-4">
                    <div className="bg-primary/10 text-primary p-3 rounded-lg">
                        <Truck className="h-6 w-6" />
                    </div>
                    <CardTitle>Livraison</CardTitle>
                </div>
            </CardHeader>
            <CardContent className="flex-grow">
                <CardDescription>
                Connectez vos sociétés de livraison préférées pour automatiser les expéditions et le suivi.
                </CardDescription>
            </CardContent>
            <div className="p-4 pt-0 text-sm font-medium text-primary flex items-center justify-end">
                Configurer <ArrowRight className="ml-2 h-4 w-4" />
            </div>
            </Card>
        </Link>
      </div>
    </div>
  );
}
