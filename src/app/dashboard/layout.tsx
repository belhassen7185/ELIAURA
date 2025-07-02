
"use client";

import React, { useEffect } from "react";
import { useRouter, usePathname } from "next/navigation";
import Link from "next/link";
import Image from "next/image";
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
  Truck,
  ShoppingCart,
  Settings,
  Banknote,
  FileText,
  ClipboardList,
} from "lucide-react";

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
        <SidebarHeader>
          <Logo />
        </SidebarHeader>
        <SidebarContent>
          <div className="p-2">
            <div className="relative aspect-[2/1] w-full overflow-hidden rounded-md group-data-[collapsible=icon]:hidden">
                <Image
                    src="https://placehold.co/250x125.png"
                    alt="Image de présentation"
                    fill
                    className="object-cover"
                    data-ai-hint="office team"
                    priority
                />
            </div>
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
