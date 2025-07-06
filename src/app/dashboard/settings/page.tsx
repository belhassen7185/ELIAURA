'use client';

import { useEffect, useState } from "react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent, CardFooter } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button, buttonVariants } from "@/components/ui/button";
import { Switch } from "@/components/ui/switch";
import { useAuth } from "@/hooks/use-auth";
import { useStock } from "@/hooks/use-stock";
import { useToast } from "@/hooks/use-toast";
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { useTheme } from "next-themes";
import { KeyRound } from "lucide-react";


export default function SettingsPage() {
  const { user } = useAuth();
  const { resetAllData } = useStock();
  const { toast } = useToast();
  const { theme, setTheme } = useTheme();
  const [mounted, setMounted] = useState(false);
  const [deliveryApiKey, setDeliveryApiKey] = useState('');

  useEffect(() => {
    setMounted(true);
    const savedKey = localStorage.getItem('deliveryApiKey');
    if (savedKey) {
        setDeliveryApiKey(savedKey);
    }
  }, []);

  const handleReset = async () => {
    const success = await resetAllData();
    if (success) {
        toast({
            title: "Données réinitialisées",
            description: "Toutes les données de l'application ont été remises à leur état initial.",
        });
    } else {
        toast({
            variant: "destructive",
            title: "Erreur de réinitialisation",
            description: "Une erreur s'est produite. Consultez la console pour plus de détails.",
        });
    }
  };
  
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
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Paramètres</h2>
        <p className="text-muted-foreground">
          Gérez les paramètres de votre compte et de l'application.
        </p>
      </div>
      <div className="space-y-6">
        <Card>
          <CardHeader>
            <CardTitle>Apparence</CardTitle>
            <CardDescription>
              Personnalisez l'apparence de l'application.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between rounded-lg border p-4">
              <div className="space-y-0.5">
                <Label htmlFor="dark-mode" className="text-base">
                  Mode Sombre
                </Label>
                <p className="text-sm text-muted-foreground">
                  Activez le thème sombre pour une expérience visuelle différente.
                </p>
              </div>
              {mounted && (
                <Switch 
                  id="dark-mode" 
                  checked={theme === 'dark'}
                  onCheckedChange={(checked) => setTheme(checked ? 'dark' : 'light')}
                />
              )}
            </div>
          </CardContent>
        </Card>

        <Card>
            <CardHeader>
                <CardTitle>Intégrations</CardTitle>
                <CardDescription>
                    Connectez des services externes comme votre société de livraison.
                </CardDescription>
            </Header>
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

        <Card>
            <CardHeader>
                <CardTitle>Réinitialisation des données</CardTitle>
                <CardDescription>
                    Cette action est irréversible. Elle supprimera toutes les données actuelles (produits, ventes, factures, etc.) et les remplacera par les données initiales de démonstration.
                </CardDescription>
            </CardHeader>
            <CardContent>
                <AlertDialog>
                    <AlertDialogTrigger asChild>
                        <Button variant="destructive">Réinitialiser toutes les données</Button>
                    </AlertDialogTrigger>
                    <AlertDialogContent>
                        <AlertDialogHeader>
                            <AlertDialogTitle>Êtes-vous absolument certain(e) ?</AlertDialogTitle>
                            <AlertDialogDescription>
                                Cette action est irréversible. Toutes les données que vous avez entrées seront définitivement supprimées.
                            </AlertDialogDescription>
                        </AlertDialogHeader>
                        <AlertDialogFooter>
                            <AlertDialogCancel>Annuler</AlertDialogCancel>
                            <AlertDialogAction
                                className={buttonVariants({ variant: "destructive" })}
                                onClick={handleReset}
                            >
                                Oui, réinitialiser
                            </AlertDialogAction>
                        </AlertDialogFooter>
                    </AlertDialogContent>
                </AlertDialog>
            </CardContent>
        </Card>
      </div>
    </div>
  );
}
