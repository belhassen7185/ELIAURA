'use client';

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Truck, Undo2, CheckCircle, Building2, PackageCheck, PackageX } from 'lucide-react';
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { 
  AlertDialog, 
  AlertDialogAction, 
  AlertDialogCancel, 
  AlertDialogContent, 
  AlertDialogDescription, 
  AlertDialogFooter, 
  AlertDialogHeader, 
  AlertDialogTitle 
} from '@/components/ui/alert-dialog';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { useStock } from '@/hooks/use-stock';
import { useToast } from '@/hooks/use-toast';
import type { Transfer } from '@/types';

export default function DeliveryPage() {
  const { transfers, completeTransfer, returnTransfer } = useStock();
  const { toast } = useToast();

  const itemsToDeliver = transfers.filter(t => t.status === 'En attente');
  const returnedItems = transfers.filter(t => t.status === 'Retourné' || t.status === 'Endommagé');
  const completedItems = transfers.filter(t => t.status === 'Livré');

  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [itemToReturn, setItemToReturn] = useState<Transfer | null>(null);
  const [returnReason, setReturnReason] = useState<'Retourné' | 'Endommagé'>('Retourné');
  
  const companyName = 'StockSync Distribution';

  const handleSelectAll = (checked: boolean | 'indeterminate') => {
    if (checked === true) {
      setSelectedItems(itemsToDeliver.map(item => item.id));
    } else {
      setSelectedItems([]);
    }
  };

  const handleSelectItem = (id: string, checked: boolean) => {
    setSelectedItems(prev => 
      checked ? [...prev, id] : prev.filter(itemId => itemId !== id)
    );
  };

  const handleMarkAsDelivered = () => {
    let deliveredCount = 0;
    for (const transferId of selectedItems) {
      const success = completeTransfer(transferId);
      if(success) deliveredCount++;
    }

    if (deliveredCount > 0) {
      toast({
        title: "Livraisons enregistrées",
        description: `${deliveredCount} transfert(s) marqué(s) comme livrés.`,
      });
    } else if (selectedItems.length > 0) {
      toast({
        variant: "destructive",
        title: "Échec",
        description: `Impossible de marquer le(s) transfert(s) comme livrés. Vérifiez le stock.`,
      });
    }
    
    setSelectedItems([]);
  };

  const handleReturnClick = (item: Transfer) => {
    setItemToReturn(item);
  };

  const handleConfirmReturn = () => {
    if (!itemToReturn) return;

    returnTransfer(itemToReturn.id, returnReason);
    
    toast({
      title: "Retour enregistré",
      description: `${itemToReturn.quantity} x ${itemToReturn.productName} marqué comme ${returnReason.toLowerCase()}.`,
    });

    setSelectedItems(prev => prev.filter(id => id !== itemToReturn.id));
    setItemToReturn(null);
    setReturnReason('Retourné');
  };

  const numSelected = selectedItems.length;
  const numDeliveryItems = itemsToDeliver.length;
  const allSelected = numSelected === numDeliveryItems && numDeliveryItems > 0;
  const isIndeterminate = numSelected > 0 && !allSelected;

  return (
    <div className="space-y-8">
       <div>
        <h2 className="text-3xl font-bold tracking-tight">Manifeste de livraison</h2>
        <p className="text-muted-foreground mt-1 flex items-center gap-2">
            <Building2 className="h-5 w-5" />
            {companyName}
        </p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-xl">
            <Truck />
            Articles à livrer
          </CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          <Table>
            <TableHeader>
              <TableRow>
                 <TableHead className="w-[40px] pl-4">
                  <Checkbox 
                    checked={allSelected ? true : isIndeterminate ? 'indeterminate' : false}
                    onCheckedChange={handleSelectAll}
                    aria-label="Tout sélectionner"
                  />
                </TableHead>
                <TableHead>Produit</TableHead>
                <TableHead>Quantité</TableHead>
                <TableHead>Type Dest.</TableHead>
                <TableHead>Nom Dest.</TableHead>
                <TableHead className="text-right">Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {itemsToDeliver.length > 0 ? (
                itemsToDeliver.map((item) => (
                  <TableRow key={item.id} data-state={selectedItems.includes(item.id) && "selected"}>
                    <TableCell className="pl-4">
                       <Checkbox
                        checked={selectedItems.includes(item.id)}
                        onCheckedChange={(checked) => handleSelectItem(item.id, !!checked)}
                        aria-label="Sélectionner la ligne"
                      />
                    </TableCell>
                    <TableCell className="font-medium">{item.productName}</TableCell>
                    <TableCell>{item.quantity}</TableCell>
                    <TableCell>{item.destinationType}</TableCell>
                    <TableCell>{item.destinationName}</TableCell>
                    <TableCell className="text-right">
                        <Button variant="outline" size="sm" onClick={() => handleReturnClick(item)}>
                            Retour
                        </Button>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={6} className="text-center h-24">
                    Aucun article en cours de livraison.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
        {numSelected > 0 && (
          <CardFooter className="border-t px-6 py-3">
             <Button onClick={handleMarkAsDelivered}>Marquer comme livré ({numSelected})</Button>
          </CardFooter>
        )}
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-xl">
            <Undo2 />
            Retours & Articles Endommagés
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Produit</TableHead>
                <TableHead>Quantité</TableHead>
                <TableHead>Destination</TableHead>
                <TableHead>Statut</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {returnedItems.length > 0 ? (
                returnedItems.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="font-medium">{item.productName}</TableCell>
                    <TableCell>{item.quantity}</TableCell>
                    <TableCell>{item.destinationName}</TableCell>
                    <TableCell>
                      <span className={`flex items-center gap-2 ${item.status === 'Endommagé' ? 'text-destructive' : ''}`}>
                         {item.status === 'Retourné' ? <PackageCheck className="h-4 w-4" /> : <PackageX className="h-4 w-4" />}
                         {item.status}
                      </span>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={4} className="text-center h-24">
                    Aucun retour enregistré.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-xl">
            <CheckCircle />
            Transferts Effectués
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Produit</TableHead>
                <TableHead>Quantité</TableHead>
                <TableHead>Destination</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {completedItems.length > 0 ? (
                completedItems.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="font-medium">{item.productName}</TableCell>
                    <TableCell>{item.quantity}</TableCell>
                    <TableCell>{item.destinationName}</TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={3} className="text-center h-24">
                    Aucune livraison effectuée.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

      <AlertDialog open={!!itemToReturn} onOpenChange={(open) => !open && setItemToReturn(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Retourner: {itemToReturn?.productName}</AlertDialogTitle>
            <AlertDialogDescription>
              Veuillez sélectionner le motif du retour pour la quantité de {itemToReturn?.quantity}.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="py-4">
            <RadioGroup defaultValue="Retourné" value={returnReason} onValueChange={(value: 'Retourné' | 'Endommagé') => setReturnReason(value)}>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="Retourné" id="r1" />
                <Label htmlFor="r1">Retourné (remettre en stock dépôt)</Label>
              </div>
              <div className="flex items-center space-x-2">
                <RadioGroupItem value="Endommagé" id="r2" />
                <Label htmlFor="r2">Endommagé (retirer du stock)</Label>
              </div>
            </RadioGroup>
          </div>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setItemToReturn(null)}>Annuler</AlertDialogCancel>
            <AlertDialogAction onClick={handleConfirmReturn}>Confirmer le retour</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

    </div>
  );
}
