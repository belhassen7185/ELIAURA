'use client';

import { useEffect, useState } from "react";
import Link from "next/link";
import { Card, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { Check, KeyRound, ArrowLeft } from "lucide-react";

export default function LivraisonIntegrationPage() {
  const { toast } = useToast();
  const [apiKey, setApiKey] = useState('');

  useEffect(() => {
    const savedKey = localStorage.getItem('firstDeliveryApiKey');
    if (savedKey) {
        setApiKey(savedKey);
    }
  }, []);
  
  const handleSaveApiKey = () => {
    localStorage.setItem('firstDeliveryApiKey', apiKey);
    toast({
        title: "Clé API First Delivery sauvegardée",
        description: "L'intégration avec First Delivery est maintenant configurée.",
    });
  };
  
  return (
    <div className="space-y-6">
       <div className="flex items-center gap-4">
        <Link href="/dashboard/integrations">
            <Button variant="outline" size="icon">
                <ArrowLeft className="h-4 w-4" />
            </Button>
        </Link>
        <div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Intégration de Livraison</h2>
            <p className="text-muted-foreground">
                Gérez vos connexions avec les sociétés de livraison.
            </p>
        </div>
      </div>

      <Card>
        <CardContent className="p-6">
            <div className="flex flex-col md:flex-row items-center gap-6 md:gap-10">
                <div className="w-48 flex-shrink-0">
                     <img 
                        src="https://i.imgur.com/k9Q2aLg.png" 
                        alt="First Delivery Logo"
                        className="object-contain w-full h-auto"
                    />
                </div>
                <div className="flex flex-wrap items-center justify-center gap-3">
                     <Button variant="outline" className="border-primary text-primary hover:bg-primary/10">
                        <Check className="mr-2 h-4 w-4" />
                        Ajouter
                    </Button>
                     <Button variant="outline" className="border-primary text-primary hover:bg-primary/10">
                        <Check className="mr-2 h-4 w-4" />
                        Suivie
                    </Button>
                     <Button variant="outline" className="border-primary text-primary hover:bg-primary/10">
                        <Check className="mr-2 h-4 w-4" />
                        Bordereaux
                    </Button>
                </div>
            </div>
            <div className="mt-6 border-t pt-6">
                <div className="space-y-2 max-w-lg">
                  <Label htmlFor="api-key">Clé API First Delivery</Label>
                  <div className="flex items-center gap-2">
                      <KeyRound className="h-5 w-5 text-muted-foreground" />
                      <Input 
                          id="api-key" 
                          type="password"
                          placeholder="Collez votre clé API ici" 
                          value={apiKey}
                          onChange={(e) => setApiKey(e.target.value)}
                      />
                  </div>
                  <CardDescription>
                      Vous pouvez trouver votre clé API dans votre tableau de bord First Delivery.
                  </CardDescription>
                </div>
            </div>
        </CardContent>
        <CardFooter>
            <Button onClick={handleSaveApiKey} disabled={!apiKey}>Sauvegarder la clé</Button>
        </CardFooter>
      </Card>
    </div>
  );
}
