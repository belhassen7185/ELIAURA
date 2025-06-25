"use client";

import { useRouter } from "next/navigation";
import {
  Building,
  UserCheck,
  Truck,
  ShoppingCart,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { useAuth } from "@/hooks/use-auth";
import { UserRole } from "@/types";
import { Logo } from "@/components/logo";

export default function LoginPage() {
  const { login } = useAuth();
  const router = useRouter();

  const handleLogin = (role: UserRole) => {
    login(role);
    router.push("/dashboard");
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-background p-4">
      <div className="w-full max-w-md space-y-8">
        <div className="flex justify-center">
          <Logo />
        </div>
        <Card className="w-full">
          <CardHeader>
            <CardTitle>Bienvenue sur StockSync</CardTitle>
            <CardDescription>
              Veuillez sélectionner votre rôle pour continuer
            </CardDescription>
          </CardHeader>
          <CardContent className="grid gap-4">
            <Button
              className="w-full justify-start text-base py-6"
              onClick={() => handleLogin("admin")}
              variant="outline"
            >
              <UserCheck className="mr-4 h-5 w-5" /> Connexion en tant qu'administrateur
            </Button>
            <Button
              className="w-full justify-start text-base py-6"
              onClick={() => handleLogin("depot")}
              variant="outline"
            >
              <Building className="mr-4 h-5 w-5" /> Connexion en tant que personnel de dépôt
            </Button>
            <Button
              className="w-full justify-start text-base py-6"
              onClick={() => handleLogin("delivery")}
              variant="outline"
            >
              <Truck className="mr-4 h-5 w-5" /> Connexion en tant que livreur
            </Button>
            <Button
              className="w-full justify-start text-base py-6"
              onClick={() => handleLogin("pos")}
              variant="outline"
            >
              <ShoppingCart className="mr-4 h-5 w-5" /> Connexion en tant qu'employé d'espace de vente
            </Button>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
