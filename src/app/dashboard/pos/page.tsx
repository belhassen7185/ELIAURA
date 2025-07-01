
'use client';
import { useStock } from '@/hooks/use-stock';
import { useAuth } from '@/hooks/use-auth';
import { ProductCard } from './components/product-card';
import { useToast } from '@/hooks/use-toast';
import { Input } from '@/components/ui/input';
import { useState } from 'react';
import type { DestinationType } from '@/types';

export default function PosPage() {
  const { products, createTransfer } = useStock();
  const { user } = useAuth();
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState('');

  const handleTransfer = (
    productId: string,
    quantity: number,
    destinationType: DestinationType,
    destinationName: string,
    unitPrice: number
  ) => {
    if (!user) return;
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const success = createTransfer({
      productId,
      quantity,
      destinationType,
      destinationName,
      unitPrice
    });

    if (success) {
      toast({
        title: 'Transfert enregistré',
        description: `${quantity} x ${product.name} transférés vers ${destinationName}.`,
      });
    } else {
      toast({
        variant: 'destructive',
        title: 'Échec du transfert',
        description: 'Stock en dépôt insuffisant.',
      });
    }
  };
  
  const filteredProducts = products.filter(product => 
    product.name.toLowerCase().includes(searchTerm.toLowerCase()) && product.depotStock > 0
  );

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Dispatch de Stock</h2>
        <p className="text-muted-foreground">
          Sélectionnez des produits à transférer depuis le dépôt.
        </p>
      </div>
      <div className="sticky top-16 bg-background/95 backdrop-blur-sm z-10 py-4 -mt-4">
        <Input 
          placeholder="Rechercher des produits..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full md:max-w-sm"
        />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} onTransfer={handleTransfer} />
        ))}
      </div>
    </div>
  );
}
