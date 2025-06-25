'use client';
import Image from 'next/image';
import { useState } from 'react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Product } from '@/types';
import { Minus, Plus, ShoppingCart } from 'lucide-react';

interface ProductCardProps {
  product: Product;
  onSale: (productId: string, quantity: number) => void;
}

export function ProductCard({ product, onSale }: ProductCardProps) {
  const [quantity, setQuantity] = useState(1);

  const handleSell = () => {
    if (quantity > 0) {
      onSale(product.id, quantity);
    }
  };

  const increment = () => setQuantity(q => q + 1);
  const decrement = () => setQuantity(q => Math.max(1, q - 1));

  return (
    <Card className="flex flex-col">
      <CardHeader className="p-0">
        <div className="aspect-square relative w-full overflow-hidden rounded-t-lg">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover"
            sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
            data-ai-hint={product['data-ai-hint']}
          />
        </div>
      </CardHeader>
      <CardContent className="p-4 flex-grow">
        <CardTitle className="text-base font-medium leading-tight mb-1">{product.name}</CardTitle>
        <p className="text-sm text-muted-foreground">En stock: {product.stock}</p>
        <p className="text-lg font-semibold mt-1">{product.price.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} DT</p>
      </CardContent>
      <CardFooter className="p-4 pt-0 flex-col items-stretch gap-2">
        <div className="flex items-center justify-center space-x-2">
          <Button variant="outline" size="icon" className="h-8 w-8" onClick={decrement}>
            <Minus className="h-4 w-4" />
          </Button>
          <Input 
            type="number"
            value={quantity}
            onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
            className="w-16 h-8 text-center"
          />
          <Button variant="outline" size="icon" className="h-8 w-8" onClick={increment}>
            <Plus className="h-4 w-4" />
          </Button>
        </div>
        <Button onClick={handleSell} disabled={product.stock < quantity}>
          <ShoppingCart className="mr-2 h-4 w-4" />
          Vendre
        </Button>
      </CardFooter>
    </Card>
  );
}
