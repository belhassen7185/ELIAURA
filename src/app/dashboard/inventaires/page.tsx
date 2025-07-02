
'use client';

import { useState } from 'react';
import { useStock } from '@/hooks/use-stock';
import { useToast } from '@/hooks/use-toast';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

export default function InventairesPage() {
  const { products, correctDepotStock } = useStock();
  const { toast } = useToast();
  const [newQuantities, setNewQuantities] = useState<Record<string, string | number>>({});

  const handleQuantityChange = (productId: string, value: string) => {
    setNewQuantities(prev => ({ ...prev, [productId]: value }));
  };

  const handleCorrection = (productId: string) => {
    const product = products.find(p => p.id === productId);
    const newQuantityStr = newQuantities[productId];
    
    if (!product || newQuantityStr === undefined || newQuantityStr === '') {
      toast({
        variant: 'destructive',
        title: 'Erreur',
        description: 'Veuillez entrer une quantité valide.',
      });
      return;
    }

    const newQuantity = Number(newQuantityStr);

    if (isNaN(newQuantity) || newQuantity < 0) {
      toast({
        variant: 'destructive',
        title: 'Quantité invalide',
        description: 'La quantité doit être un nombre positif.',
      });
      return;
    }

    correctDepotStock(productId, newQuantity);
    
    toast({
      title: 'Stock corrigé',
      description: `Le stock de "${product.name}" a été mis à jour à ${newQuantity}.`,
    });
    
    setNewQuantities(prev => {
        const updated = {...prev};
        delete updated[productId];
        return updated;
    });
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Inventaire</h2>
        <p className="text-muted-foreground">
          Corrigez les niveaux de stock du dépôt en cas d'erreur.
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Correction des stocks du dépôt</CardTitle>
          <CardDescription>
            Entrez la nouvelle quantité de stock pour un produit et validez pour mettre à jour.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="w-full overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead className="w-[40%]">Produit</TableHead>
                <TableHead className="text-center">Stock Dépôt Actuel</TableHead>
                <TableHead className="w-[20%]">Nouvelle Quantité</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {products.map((product) => (
                <TableRow key={product.id}>
                  <TableCell className="font-medium">{product.name}</TableCell>
                  <TableCell className="text-center">{product.depotStock}</TableCell>
                  <TableCell>
                    <Input
                      type="number"
                      placeholder="Nouvelle qté"
                      value={newQuantities[product.id] ?? ''}
                      onChange={(e) => handleQuantityChange(product.id, e.target.value)}
                      min="0"
                      className="text-right"
                    />
                  </TableCell>
                  <TableCell className="text-right">
                    <Button 
                      size="sm" 
                      onClick={() => handleCorrection(product.id)}
                      disabled={newQuantities[product.id] === undefined || newQuantities[product.id] === ''}
                    >
                      Valider
                    </Button>
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
