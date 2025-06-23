'use client';
import { useStock } from '@/hooks/use-stock';
import { useAuth } from '@/hooks/use-auth';
import { ProductCard } from './components/product-card';
import { useToast } from '@/hooks/use-toast';
import { Input } from '@/components/ui/input';
import { useState } from 'react';

export default function PosPage() {
  const { products, recordSale } = useStock();
  const { user } = useAuth();
  const { toast } = useToast();
  const [searchTerm, setSearchTerm] = useState('');

  const handleSale = (productId: string, quantity: number) => {
    if (user) {
      const success = recordSale(productId, quantity, user.name);
      const product = products.find(p => p.id === productId);
      if (success && product) {
        toast({
          title: 'Sale Recorded',
          description: `${quantity} x ${product.name} sold.`,
        });
      } else {
        toast({
          variant: 'destructive',
          title: 'Sale Failed',
          description: 'Not enough stock available.',
        });
      }
    }
  };
  
  const filteredProducts = products.filter(product => 
    product.name.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold tracking-tight">Point of Sale</h2>
        <p className="text-muted-foreground">
          Select products to record a sale.
        </p>
      </div>
      <div className="sticky top-16 bg-background/95 backdrop-blur-sm z-10 py-4 -mt-4">
        <Input 
          placeholder="Search for products..."
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="max-w-sm"
        />
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
        {filteredProducts.map((product) => (
          <ProductCard key={product.id} product={product} onSale={handleSale} />
        ))}
      </div>
    </div>
  );
}
