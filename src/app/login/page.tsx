
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuth } from "@/hooks/use-auth";
import { Logo } from "@/components/logo";
import { useToast } from "@/hooks/use-toast";

export default function LoginPage() {
  const { login } = useAuth();
  const router = useRouter();
  const { toast } = useToast();
  const [username, setUsername] = useState("admin");
  const [password, setPassword] = useState("admin123");
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    const email = username === 'admin' ? 'admin@eliaura.com' : username;
    const result = await login(email, password);

    if (result.success) {
      router.push("/dashboard");
    } else {
      toast({
        variant: "destructive",
        title: "Échec de la connexion",
        description: result.error || "Une erreur est survenue.",
      });
      setIsLoading(false);
    }
  };

  return (
    <div className="w-full lg:grid lg:min-h-screen lg:grid-cols-2 bg-login-gradient">
      <div className="hidden lg:flex items-center justify-center p-8">
        <Image
          src="https://placehold.co/600x400.png"
          alt="Illustration de gestion de stock"
          width={600}
          height={400}
          className="rounded-lg"
          data-ai-hint="warehouse inventory"
        />
      </div>
      <div className="flex items-center justify-center py-12 px-4 min-h-screen">
        <div className="mx-auto w-full max-w-sm">
            <div className="text-center mb-6">
                <div className="inline-block">
                    <Logo />
                </div>
                <h1 className="text-3xl font-bold text-foreground mt-4">
                    Bienvenue sur Eliaura
                </h1>
                <p className="text-foreground/80 mt-2">
                    Votre solution centralisée pour la gestion des stocks, des ventes et de la facturation.
                </p>
            </div>
            <Card>
            <CardHeader>
                <CardTitle className="text-2xl">Connexion</CardTitle>
                <CardDescription>
                    Entrez vos identifiants ci-dessous pour accéder à votre espace
                </CardDescription>
            </CardHeader>
            <CardContent>
                <form onSubmit={handleLogin} className="grid gap-4">
                <div className="grid gap-2">
                    <Label htmlFor="username">Login</Label>
                    <Input
                    id="username"
                    type="text"
                    placeholder="admin"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    required
                    />
                </div>
                <div className="grid gap-2">
                    <div className="flex items-center">
                    <Label htmlFor="password">Mot de passe</Label>
                    </div>
                    <Input
                    id="password"
                    type="password"
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    />
                </div>
                <Button type="submit" className="w-full" disabled={isLoading}>
                    {isLoading ? "Connexion en cours..." : "Se connecter"}
                </Button>
                </form>
            </CardContent>
            </Card>
        </div>
      </div>
    </div>
  );
}
