
"use client";

import React from "react";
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
  Puzzle,
  Warehouse,
  Landmark,
} from "lucide-react";
import { Logo } from "@/components/logo";
import { Skeleton } from "@/components/ui/skeleton";
import { usePathname } from "next/navigation";

const navItems = [
  { href: "/dashboard", icon: LayoutGrid, label: "Tableau de bord", roles: ["admin", "depot", "delivery", "pos"] },
  { href: "/dashboard/stock", icon: Package, label: "Stock", roles: ["admin", "depot"] },
  { href: "/dashboard/pos", icon: ShoppingCart, label: "Dispatch", roles: ["admin", "depot"] },
  { href: "/dashboard/depot", icon: Warehouse, label: "Dépôt", roles: ["admin", "depot"] },
  { href: "/dashboard/points-de-vente", icon: Landmark, label: "Points de Vente", roles: ["admin", "depot"] },
  { href: "/dashboard/delivery", icon: Truck, label: "Livraison", roles: ["admin", "delivery"] },
  { href: "/dashboard/facturation/list", icon: FileText, label: "Facturation & Documents", roles: ["admin"] },
  { href: "/dashboard/caisse", icon: Banknote, label: "Caisse", roles: ["admin", "pos"] },
  { href: "/dashboard/inventaires", icon: ClipboardList, label: "Inventaires", roles: ["admin"] },
  { href: "/dashboard/integrations", icon: Puzzle, label: "Intégrations", roles: ["admin"] },
  { href: "/dashboard/settings", icon: Settings, label: "Paramètres", roles: ["admin"] },
];

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const { user, loading } = useAuth();
  const pathname = usePathname();

  const availableNavItems = navItems.filter(item => user && item.roles.includes(user.role));

  return (
    <SidebarProvider>
      <Sidebar>
        <SidebarContent className="pt-8">
          <div className="px-4 pb-4">
            <Logo />
          </div>
          <SidebarMenu>
            {loading ? (
                <>
                    {Array.from({ length: 5 }).map((_, i) => (
                         <SidebarMenuItem key={i}>
                            <Skeleton className="h-8 w-full" />
                         </SidebarMenuItem>
                    ))}
                </>
            ) : (
                availableNavItems.map((item) => (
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
                ))
            )}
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
