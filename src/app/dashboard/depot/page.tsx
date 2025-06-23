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
        title: "Stock Received",
        description: `Added ${amount} units to ${product.name}.`,
      });
    }
  };

  return (
    <div className="space-y-6">
       <div>
        <h2 className="text-3xl font-bold tracking-tight">Depot Operations</h2>
        <p className="text-muted-foreground">Manage incoming and outgoing stock.</p>
      </div>
      <Card>
        <CardHeader>
          <CardTitle>Depot Inventory</CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Product</TableHead>
                <TableHead>SKU</TableHead>
                <TableHead>Category</TableHead>
                <TableHead>Current Stock</TableHead>
                <TableHead>Location</TableHead>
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
                      Receive Stock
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
