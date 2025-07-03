
"use client";

import React, { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import { useAuth } from "@/hooks/use-auth";
import {
  SidebarProvider,
  Sidebar,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarInset,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { UserNav } from "@/components/user-nav";
import {
  LayoutGrid,
  Package,
  Truck,
  ShoppingCart,
  Settings,
  Banknote,
  FileText,
  ClipboardList,
} from "lucide-react";
import Image from 'next/image';

const navItems = [
  { href: "/dashboard", icon: LayoutGrid, label: "Tableau de bord", roles: ["admin", "depot", "delivery", "pos"] },
  { href: "/dashboard/stock", icon: Package, label: "Stock", roles: ["admin", "depot"] },
  { href: "/dashboard/pos", icon: ShoppingCart, label: "Point de Vente", roles: ["admin", "pos"] },
  { href: "/dashboard/delivery", icon: Truck, label: "Livraison", roles: ["admin", "delivery"] },
  { href: "/dashboard/facturation", icon: FileText, label: "Facturation & Documents", roles: ["admin"] },
  { href: "/dashboard/caisse", icon: Banknote, label: "Caisse", roles: ["admin", "pos"] },
  { href: "/dashboard/inventaires", icon: ClipboardList, label: "Inventaires", roles: ["admin"] },
  { href: "/dashboard/settings", icon: Settings, label: "Paramètres", roles: ["admin"] },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, loading } = useAuth();
  const router = useRouter();
  const pathname = usePathname();

  useEffect(() => {
    if (!loading && !user) {
      router.push("/login");
    }
  }, [user, loading, router]);

  if (loading) {
    return (
      <div className="flex h-screen w-full items-center justify-center">
        Vérification de la session...
      </div>
    );
  }

  if (!user) {
    return null;
  }

  const availableNavItems = navItems.filter(item => item.roles.includes(user.role));

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarContent className="pt-8">
          <div className="px-4 pb-4 flex justify-center">
            <Image
              src="https://i.imgur.com/pY1XfM5.png"
              alt="Image de présentation"
              width={150}
              height={150}
              className="rounded-full"
              data-ai-hint="presentation image"
            />
          </div>
          <SidebarMenu>
            {availableNavItems.map((item) => (
              <SidebarMenuItem key={item.href}>
                <Link href={item.href} passHref>
                  <SidebarMenuButton
                    isActive={pathname.startsWith(item.href) && (item.href !== '/dashboard' || pathname === '/dashboard')}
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
