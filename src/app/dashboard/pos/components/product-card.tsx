
'use client';
import Image from 'next/image';
import { useState, useEffect } from 'react';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Product, DestinationType } from '@/types';
import { Minus, Plus, Send } from 'lucide-react';
import { 
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogClose
} from '@/components/ui/dialog';
import { Label } from '@/components/ui/label';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';

interface ProductCardProps {
  product: Product;
  onTransfer: (productId: string, quantity: number, destinationType: DestinationType, destinationName: string, unitPrice: number) => void;
}

export function ProductCard({ product, onTransfer }: ProductCardProps) {
  const [open, setOpen] = useState(false);
  const [quantity, setQuantity] = useState(1);
  const [destinationType, setDestinationType] = useState<DestinationType>('Point de Vente');
  const [destinationName, setDestinationName] = useState('');
  const [unitPrice, setUnitPrice] = useState(product.price);

  useEffect(() => {
    if (destinationType === 'Vente en ligne') {
      setUnitPrice(product.price);
    }
  }, [destinationType, product.price]);

  const handleTransferClick = () => {
    if (quantity > 0 && destinationName) {
      onTransfer(product.id, quantity, destinationType, destinationName, unitPrice);
      setOpen(false);
      resetForm();
    }
  };

  const resetForm = () => {
    setQuantity(1);
    setDestinationType('Point de Vente');
    setDestinationName('');
    setUnitPrice(product.price);
  }
  
  const handleOpenChange = (isOpen: boolean) => {
    setOpen(isOpen);
    if (!isOpen) {
      resetForm();
    }
  }

  const increment = () => setQuantity(q => Math.min(product.depotStock, q + 1));
  const decrement = () => setQuantity(q => Math.max(0, q - 1));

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
        <p className="text-sm text-muted-foreground">En dépôt: {product.depotStock}</p>
        <p className="text-lg font-semibold mt-1">{product.price.toLocaleString('fr-FR', { minimumFractionDigits: 3, maximumFractionDigits: 3 })} DT</p>
      </CardContent>
      <CardFooter className="p-4 pt-0">
        <Dialog open={open} onOpenChange={handleOpenChange}>
          <DialogTrigger asChild>
            <Button className="w-full" disabled={product.depotStock === 0}>
              <Send className="mr-2 h-4 w-4" />
              Transférer
            </Button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[425px]">
            <DialogHeader>
              <DialogTitle>Transférer: {product.name}</DialogTitle>
              <DialogDescription>
                Sélectionnez la quantité et la destination du transfert. Stock max: {product.depotStock}
              </DialogDescription>
            </DialogHeader>
            <div className="grid gap-4 py-4">
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="quantity" className="text-right">
                  Quantité
                </Label>
                <div className="col-span-3 flex items-center space-x-2">
                   <Button variant="outline" size="icon" className="h-8 w-8" onClick={decrement}>
                      <Minus className="h-4 w-4" />
                    </Button>
                    <Input 
                      id="quantity"
                      type="number"
                      value={quantity}
                      onChange={(e) => {
                          const val = parseInt(e.target.value) || 0;
                          setQuantity(Math.min(product.depotStock, Math.max(0, val)));
                      }}
                      className="w-16 h-8 text-center"
                      min="0"
                      max={product.depotStock}
                    />
                    <Button variant="outline" size="icon" className="h-8 w-8" onClick={increment}>
                      <Plus className="h-4 w-4" />
                    </Button>
                </div>
              </div>
              <div className="grid grid-cols-4 items-center gap-4">
                <Label className="text-right">
                  Vers
                </Label>
                <RadioGroup 
                  value={destinationType} 
                  onValueChange={(value: DestinationType) => setDestinationType(value)} 
                  className="col-span-3"
                >
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Point de Vente" id="dest-pos" />
                    <Label htmlFor="dest-pos">Point de Vente</Label>
                  </div>
                  <div className="flex items-center space-x-2">
                    <RadioGroupItem value="Vente en ligne" id="dest-delivery" />
                    <Label htmlFor="dest-delivery">Vente en ligne</Label>
                  </div>
                </RadioGroup>
              </div>
              {destinationType === 'Point de Vente' && (
                <div className="grid grid-cols-4 items-center gap-4">
                  <Label htmlFor="unit-price" className="text-right">
                    Prix Unitaire
                  </Label>
                  <Input
                    id="unit-price"
                    type="number"
                    step="0.001"
                    value={unitPrice}
                    onChange={(e) => setUnitPrice(parseFloat(e.target.value) || 0)}
                    className="col-span-3"
                  />
                </div>
              )}
              <div className="grid grid-cols-4 items-center gap-4">
                <Label htmlFor="dest-name" className="text-right">
                  Nom
                </Label>
                <Input
                  id="dest-name"
                  value={destinationName}
                  onChange={(e) => setDestinationName(e.target.value)}
                  placeholder={destinationType === 'Point de Vente' ? "Nom du point de vente" : 'Nom du client/plateforme'}
                  className="col-span-3"
                />
              </div>
            </div>
            <DialogFooter>
              <DialogClose asChild>
                <Button type="button" variant="outline">Annuler</Button>
              </DialogClose>
              <Button type="button" onClick={handleTransferClick} disabled={!destinationName || quantity <= 0 || quantity > product.depotStock}>
                Confirmer le transfert
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </CardFooter>
    </Card>
  );
}
