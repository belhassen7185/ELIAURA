
"use client";

import React, { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/hooks/use-auth";
import {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
  SidebarTrigger
} from "@/components/ui/sidebar";
import { Logo } from "@/components/logo";
import { UserNav } from "@/components/user-nav";
import {
  LayoutGrid,
  Package,
  BarChart3,
  Truck,
  ShoppingCart,
  Warehouse,
  Settings,
  Banknote,
  Landmark,
  FileText,
} from "lucide-react";

const navItems = [
  { href: "/dashboard", icon: LayoutGrid, label: "Tableau de bord", roles: ["admin", "depot", "delivery", "pos"] },
  { href: "/dashboard/stock", icon: Package, label: "Stock", roles: ["admin", "depot"] },
  { href: "/dashboard/sales", icon: BarChart3, label: "Ventes", roles: ["admin"] },
  { href: "/dashboard/facturation", icon: FileText, label: "Facturation", roles: ["admin"] },
  { href: "/dashboard/depot", icon: Warehouse, label: "Dépôt", roles: ["admin", "depot"] },
  { href: "/dashboard/delivery", icon: Truck, label: "Livraison", roles: ["admin", "delivery"] },
  { href: "/dashboard/pos", icon: ShoppingCart, label: "Espace de vente", roles: ["admin", "pos"] },
  { href: "/dashboard/points-de-vente", icon: Landmark, label: "Points de Vente", roles: ["admin"] },
  { href: "/dashboard/caisse", icon: Banknote, label: "Caisse", roles: ["admin", "pos"] },
  { href: "/dashboard/settings", icon: Settings, label: "Paramètres", roles: ["admin"] },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!user) {
      router.push("/login");
    }
  }, [user, router]);

  if (!user) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        Chargement...
      </div>
    );
  }

  const availableNavItems = navItems.filter(item => item.roles.includes(user.role));

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarHeader>
          <Logo />
        </SidebarHeader>
        <SidebarContent>
          <SidebarMenu>
            {availableNavItems.map((item) => (
              <SidebarMenuItem key={item.href}>
                <Link href={item.href} passHref>
                  <SidebarMenuButton
                    isActive={pathname === item.href}
                    tooltip={{ children: item.label }}
                  >
                    <item.icon />
                    <span>{item.label}</span>
                  </SidebarMenuButton>
                </Link>
              </SidebarMenuItem>
            ))}
          </SidebarMenu>
        </SidebarContent>
      </Sidebar>
      <SidebarInset>
        <header className="sticky top-0 z-10 flex h-16 items-center justify-between border-b bg-background/80 px-4 backdrop-blur-sm sm:px-6">
            <SidebarTrigger className="md:hidden" />
            <div className="flex-1"></div>
            <UserNav />
        </header>
        <main className="flex-1 p-4 sm:p-6">{children}</main>
      </SidebarInset>
    </SidebarProvider>
  );
}
