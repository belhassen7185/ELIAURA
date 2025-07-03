
"use client";

import { useState } from "react";
import { useStock } from "@/hooks/use-stock";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Overview } from "./components/overview";
import { RecentSales } from "./components/recent-sales";
import { Package, DollarSign, ShoppingCart, Warehouse, Truck, PackageX, Gift, Info } from "lucide-react";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import type { Product } from "@/types";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Skeleton } from "@/components/ui/skeleton";

function ProductStats({ product }: { product: Product }) {
  const { getProductStockDetails } = useStock();
  const details = getProductStockDetails(product.id);

  return (
    <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
        <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Quantité en dépôt</CardTitle>
                <Warehouse className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div className="text-lg sm:text-xl font-bold">{details.depotStock}</div>
            </CardContent>
        </Card>
        <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Quantité en point de vente</CardTitle>
                <ShoppingCart className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div className="text-lg sm:text-xl font-bold">{details.posStock}</div>
            </CardContent>
        </Card>
        <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Quantité en livraison</CardTitle>
                <Truck className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div className="text-lg sm:text-xl font-bold">{details.deliveryStock}</div>
            </CardContent>
        </Card>
         <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Quantité Défectueuse</CardTitle>
                <PackageX className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div className="text-lg sm:text-xl font-bold">{details.defectiveStock}</div>
            </CardContent>
        </Card>
         <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Quantité échantillon</CardTitle>
                <Gift className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div className="text-lg sm:text-xl font-bold">0</div>
            </CardContent>
        </Card>
         <Card>
            <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <CardTitle className="text-sm font-medium">Quantité gratuite</CardTitle>
                <Info className="h-4 w-4 text-muted-foreground" />
            </CardHeader>
            <CardContent>
                <div className="text-lg sm:text-xl font-bold">0</div>
            </CardContent>
        </Card>
    </div>
  )
}

function PointOfSaleStats({ pdvName }: { pdvName: string }) {
  const { transfers, products } = useStock();

  const posTransfers = transfers.filter(
    t =>
      t.destinationType === 'Point de Vente' &&
      t.destinationName === pdvName &&
      t.status === 'Livré'
  );

  const stockByProduct = posTransfers.reduce((acc, transfer) => {
    const product = products.find(p => p.id === transfer.productId);
    if (product) {
      if (!acc[transfer.productId]) {
        acc[transfer.productId] = {
          ...product,
          quantity: 0
        };
      }
      acc[transfer.productId].quantity += transfer.quantity;
    }
    return acc;
  }, {} as Record<string, Product & { quantity: number }>);
  
  const stockByProductArray = Object.values(stockByProduct);

  const totalItems = stockByProductArray.reduce((sum, p) => sum + p.quantity, 0);
  const totalValue = stockByProductArray.reduce((sum, p) => sum + (p.quantity * p.price), 0);
  const distinctProducts = stockByProductArray.length;

  return (
    <>
      <div className="grid gap-4 grid-cols-1 sm:grid-cols-2 lg:grid-cols-3">
          <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Articles en stock</CardTitle>
                  <ShoppingCart className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                  <div className="text-lg sm:text-xl font-bold">{totalItems}</div>
                  <p className="text-xs text-muted-foreground">Total des articles reçus</p>
              </CardContent>
          </Card>
          <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Valeur du stock</CardTitle>
                  <DollarSign className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                  <div className="text-lg sm:text-xl font-bold">{totalValue.toLocaleString('fr-FR', { minimumFractionDigits: 3, maximumFractionDigits: 3 })} DT</div>
                  <p className="text-xs text-muted-foreground">Valeur totale des articles reçus</p>
              </CardContent>
          </Card>
          <Card>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                  <CardTitle className="text-sm font-medium">Produits distincts</CardTitle>
                  <Package className="h-4 w-4 text-muted-foreground" />
              </CardHeader>
              <CardContent>
                  <div className="text-lg sm:text-xl font-bold">{distinctProducts}</div>
                   <p className="text-xs text-muted-foreground">Nombre de types de produits</p>
              </CardContent>
          </Card>
      </div>
      <div className="pt-4">
          <h4 className="text-md font-medium mb-2">Détail du stock du point de vente</h4>
          <Card>
            <CardContent className="p-0">
              {stockByProductArray.length > 0 ? (
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Produit</TableHead>
                      <TableHead className="text-right">Quantité</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {stockByProductArray.map(p => (
                      <TableRow key={p.id}>
                        <TableCell className="font-medium">{p.name}</TableCell>
                        <TableCell className="text-right">{p.quantity}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              ) : (
                <div className="text-center text-muted-foreground p-8">Aucun stock pour ce point de vente.</div>
              )}
            </CardContent>
          </Card>
      </div>
    </>
  );
}


export default function DashboardPage() {
  const { products, sales, transfers, loading } = useStock();
  const [selectedProductId, setSelectedProductId] = useState<string | null>(null);
  const [selectedPdv, setSelectedPdv] = useState<string | null>(null);

  if (loading) {
    return (
      <div className="space-y-6">
        <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
          <Skeleton className="h-[108px] w-full" />
          <Skeleton className="h-[108px] w-full" />
          <Skeleton className="h-[108px] w-full" />
        </div>
        <div className="grid gap-6 grid-cols-1 md:grid-cols-2">
          <Skeleton className="h-[240px] w-full" />
          <Skeleton className="h-[240px] w-full" />
        </div>
        <div className="grid grid-cols-1 lg:grid-cols-7 gap-4">
          <Skeleton className="col-span-1 lg:col-span-4 h-[426px]" />
          <Skeleton className="col-span-1 lg:col-span-3 h-[426px]" />
        </div>
      </div>
    );
  }

  const totalStock = products.reduce((sum, product) => sum + product.stock, 0);
  const totalRevenue = sales.reduce(
    (sum, sale) => sum + sale.totalPrice,
    0
  );
  const totalSales = sales.reduce((sum, sale) => sum + sale.quantity, 0);

  const selectedProduct = products.find(p => p.id === selectedProductId);

  const pointsDeVente = [...new Set(
    transfers
        .filter(t => t.destinationType === 'Point de Vente')
        .map(t => t.destinationName)
  )];

  return (
    <div className="space-y-6">
      <div className="grid gap-4 grid-cols-1 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Stock total</CardTitle>
            <Package className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-lg sm:text-xl font-bold">{totalStock.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              Unités totales pour tous les produits
            </p>
          </CardContent>
        </Card>
        <Card className="bg-sidebar-gradient text-primary-foreground">
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Revenu total</CardTitle>
            <DollarSign className="h-4 w-4 text-primary-foreground/70" />
          </CardHeader>
          <CardContent>
            <div className="text-lg sm:text-xl font-bold">
              {totalRevenue.toLocaleString('fr-FR', { minimumFractionDigits: 3, maximumFractionDigits: 3 })} DT
            </div>
            <p className="text-xs text-primary-foreground/80">
              De toutes les ventes enregistrées
            </p>
          </CardContent>
        </Card>
        <Card>
          <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
            <CardTitle className="text-sm font-medium">Articles vendus</CardTitle>
            <ShoppingCart className="h-4 w-4 text-muted-foreground" />
          </CardHeader>
          <CardContent>
            <div className="text-lg sm:text-xl font-bold">+{totalSales.toLocaleString()}</div>
            <p className="text-xs text-muted-foreground">
              Unités totales vendues
            </p>
          </CardContent>
        </Card>
      </div>
      
      <div className="grid gap-6 grid-cols-1 md:grid-cols-2">
        <Card>
          <CardHeader>
              <CardTitle>Statistiques par produit</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
             <Select onValueChange={setSelectedProductId}>
                <SelectTrigger className="w-full sm:w-[280px]">
                    <SelectValue placeholder="Sélectionner un produit" />
                </SelectTrigger>
                <SelectContent>
                    {products.map(product => (
                        <SelectItem key={product.id} value={product.id}>{product.name}</SelectItem>
                    ))}
                </SelectContent>
            </Select>
            {selectedProduct && <ProductStats product={selectedProduct} />}
          </CardContent>
        </Card>
         <Card>
          <CardHeader>
              <CardTitle>Statistiques par point de vente</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
              <Select onValueChange={setSelectedPdv}>
                  <SelectTrigger className="w-full sm:w-[280px]">
                      <SelectValue placeholder="Sélectionner un point de vente" />
                  </SelectTrigger>
                  <SelectContent>
                      {pointsDeVente.map(pdv => (
                          <SelectItem key={pdv} value={pdv}>{pdv}</SelectItem>
                      ))}
                  </SelectContent>
              </Select>
              {selectedPdv && <PointOfSaleStats pdvName={selectedPdv} />}
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-7 gap-4">
        <Card className="col-span-1 lg:col-span-4">
          <CardHeader>
            <CardTitle>Niveaux de stock</CardTitle>
          </CardHeader>
          <CardContent className="pl-2">
            <Overview />
          </CardContent>
        </Card>
        <Card className="col-span-1 lg:col-span-3">
          <CardHeader>
            <CardTitle>Ventes récentes</CardTitle>
          </CardHeader>
          <CardContent>
            <RecentSales />
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
