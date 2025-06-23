'use client';

import { useStock } from '@/hooks/use-stock';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { toast } from '@/hooks/use-toast';

export default function DepotPage() {
  const { products, updateStock } = useStock();

  const handleReceiveStock = (productId: string) => {
    const product = products.find(p => p.id === productId);
    if (product) {
      const amount = 10;
      updateStock(productId, product.stock + amount);
      toast({
        title: "Stock reçu",
        description: `${amount} unités ajoutées à ${product.name}.`,
      });
    }
  };

  return (
    <div className="space-y-6">
       <div>
        <h2 className="text-3xl font-bold tracking-tight">Opérations du dépôt</h2>
        <p className="text-muted-foreground">Gérer les stocks entrants et sortants.</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Inventaire du dépôt</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Produit</TableHead>
                <TableHead>SKU</TableHead>
                <TableHead>Catégorie</TableHead>
                <TableHead>Stock actuel</TableHead>
                <TableHead>Emplacement</TableHead>
                <TableHead>Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {products.map((product) => (
                <TableRow key={product.id}>
                  <TableCell className="font-medium">{product.name}</TableCell>
                  <TableCell>{product.sku}</TableCell>
                  <TableCell>
                    <Badge variant="outline">{product.category}</Badge>
                  </TableCell>
                  <TableCell>{product.stock}</TableCell>
                  <TableCell>{product.location}</TableCell>
                  <TableCell>
                    <Button size="sm" onClick={() => handleReceiveStock(product.id)}>
                      Recevoir du stock
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
    </div>
  );
}
