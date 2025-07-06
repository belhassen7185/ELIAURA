'use client';

import { useEffect, useState } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { KeyRound } from "lucide-react";

export default function IntegrationsPage() {
  const { toast } = useToast();
  const [deliveryApiKey, setDeliveryApiKey] = useState('');

  useEffect(() => {
    const savedKey = localStorage.getItem('deliveryApiKey');
    if (savedKey) {
        setDeliveryApiKey(savedKey);
    }
  }, []);
  
  const handleSaveApiKey = () => {
    localStorage.setItem('deliveryApiKey', deliveryApiKey);
    toast({
        title: "Clé API sauvegardée",
        description: "L'intégration avec la société de livraison est configurée.",
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Intégrations</h2>
        <p className="text-muted-foreground">
          Connectez des services externes comme votre société de livraison.
        </p>
      </div>
      <Card>
          <CardHeader>
              <CardTitle>Intégrations</CardTitle>
              <CardDescription>
                  Connectez des services externes comme votre société de livraison.
              </CardDescription>
          </CardHeader>
          <CardContent>
              <div className="space-y-2">
                  <Label htmlFor="delivery-api-key">Clé API de la société de livraison</Label>
                  <div className="flex items-center gap-2">
                      <KeyRound className="h-5 w-5 text-muted-foreground" />
                      <Input 
                          id="delivery-api-key" 
                          type="password"
                          placeholder="Collez votre clé API ici" 
                          value={deliveryApiKey}
                          onChange={(e) => setDeliveryApiKey(e.target.value)}
                      />
                  </div>
              </div>
          </CardContent>
          <CardFooter>
              <Button onClick={handleSaveApiKey}>Sauvegarder la clé</Button>
          </CardFooter>
      </Card>
    </div>
  );
}
