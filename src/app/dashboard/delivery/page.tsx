
'use client';

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Truck, Undo2, CheckCircle, Building2, PackageCheck, PackageX, Send } from 'lucide-react';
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
import { Input } from '@/components/ui/input';
import { useStock } from '@/hooks/use-stock';
import { useToast } from '@/hooks/use-toast';
import type { Transfer } from '@/types';

export default function DeliveryPage() {
  const { transfers, completeTransfer, returnTransfer } = useStock();
  const { toast } = useToast();

  const itemsToDeliver = transfers.filter(t => t.status === 'En attente');
  const returnedItems = transfers.filter(t => t.status === 'Retourné' || t.status === 'Endommagé');
  const completedItems = transfers.filter(t => t.status === 'Livré');

  const [itemToProcess, setItemToProcess] = useState<Transfer | null>(null);
  const [actionQuantity, setActionQuantity] = useState<number | ''>(1);
  const [isDeliverDialogOpen, setIsDeliverDialogOpen] = useState(false);
  const [isReturnDialogOpen, setIsReturnDialogOpen] = useState(false);
  const [returnReason, setReturnReason] = useState<'Retourné' | 'Endommagé'>('Retourné');
  
  const companyName = 'Eliaura Distribution';

  const resetDialog = () => {
    setItemToProcess(null);
    setActionQuantity(1);
  };
  
  const handleOpenDeliverDialog = (item: Transfer) => {
    setItemToProcess(item);
    setActionQuantity(item.quantity);
    setIsDeliverDialogOpen(true);
  };

  const handleOpenReturnDialog = (item: Transfer) => {
    setItemToProcess(item);
    setActionQuantity(item.quantity);
    setReturnReason('Retourné');
    setIsReturnDialogOpen(true);
  };
  
  const handleConfirmDelivery = () => {
    if (!itemToProcess || typeof actionQuantity !== 'number' || actionQuantity <= 0) return;
    
    const success = completeTransfer(itemToProcess.id, actionQuantity);
    
    if (success) {
      toast({
        title: itemToProcess.destinationType === 'Point de Vente' ? "Envoi enregistré" : "Livraison enregistrée",
        description: `${actionQuantity} x ${itemToProcess.productName} marqué(s) comme livrés.`,
      });
    } else {
       toast({
        variant: "destructive",
        title: "Échec de l'opération",
        description: `Impossible de marquer le transfert comme livré. Vérifiez le stock ou la quantité.`,
      });
    }
    
    setIsDeliverDialogOpen(false);
    resetDialog();
  };

  const handleConfirmReturn = () => {
    if (!itemToProcess || typeof actionQuantity !== 'number' || actionQuantity <= 0) return;

    returnTransfer(itemToProcess.id, actionQuantity, returnReason);
    
    toast({
      title: "Retour enregistré",
      description: `${actionQuantity} x ${itemToProcess.productName} marqué comme ${returnReason.toLowerCase()}.`,
    });

    setIsReturnDialogOpen(false);
    resetDialog();
  };


  return (
    <div className="space-y-8">
       <div>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Manifeste de livraison</h2>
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
          <div className="w-full overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Produit</TableHead>
                <TableHead>Quantité</TableHead>
                <TableHead>Type Dest.</TableHead>
                <TableHead>Nom Dest.</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {itemsToDeliver.length > 0 ? (
                itemsToDeliver.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="font-medium">{item.productName}</TableCell>
                    <TableCell>{item.quantity}</TableCell>
                    <TableCell>{item.destinationType}</TableCell>
                    <TableCell>{item.destinationName}</TableCell>
                    <TableCell>
                      <div className="flex flex-col sm:flex-row justify-end gap-2">
                        <Button variant="outline" size="sm" onClick={() => handleOpenReturnDialog(item)} className="w-full sm:w-auto">
                            Retour
                        </Button>
                        <Button size="sm" onClick={() => handleOpenDeliverDialog(item)} className="w-full sm:w-auto">
                            {item.destinationType === 'Point de Vente' ? <Send className="mr-2 h-4 w-4" /> : <Truck className="mr-2 h-4 w-4" />}
                            {item.destinationType === 'Point de Vente' ? 'Envoyer' : 'Livrer'}
                        </Button>
                      </div>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={5} className="text-center h-24">
                    Aucun article en cours de livraison.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
          </div>
        </CardContent>
      </Card>
      
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-xl">
            <Undo2 />
            Retours & Articles Endommagés
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="w-full overflow-x-auto">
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
          </div>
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
          <div className="w-full overflow-x-auto">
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
          </div>
        </CardContent>
      </Card>

      <AlertDialog open={isDeliverDialogOpen} onOpenChange={(open) => !open && setIsDeliverDialogOpen(false)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{itemToProcess?.destinationType === 'Point de Vente' ? 'Envoyer vers le point de vente' : 'Livrer au client'}: {itemToProcess?.productName}</AlertDialogTitle>
            <AlertDialogDescription>
                Entrez la quantité {itemToProcess?.destinationType === 'Point de Vente' ? 'envoyée' : 'livrée'}. Max: {itemToProcess?.quantity}.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="py-4">
            <Label htmlFor="deliver-quantity">Quantité</Label>
            <Input 
                id="deliver-quantity"
                type="number"
                value={actionQuantity}
                onChange={(e) => {
                    const val = e.target.value === '' ? '' : parseInt(e.target.value);
                    if (val === '' || (val >= 0 && val <= (itemToProcess?.quantity || 0))) {
                        setActionQuantity(val);
                    }
                }}
                min="0"
                max={itemToProcess?.quantity}
                placeholder="Entrez la quantité"
            />
          </div>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={() => setIsDeliverDialogOpen(false)}>Annuler</AlertDialogCancel>
            <AlertDialogAction onClick={handleConfirmDelivery}>Confirmer {itemToProcess?.destinationType === 'Point de Vente' ? "l'envoi" : 'la livraison'}</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      <AlertDialog open={isReturnDialogOpen} onOpenChange={(open) => !open && setIsReturnDialogOpen(false)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Retourner: {itemToProcess?.productName}</AlertDialogTitle>
            <AlertDialogDescription>
              Sélectionnez le motif et la quantité du retour. Max: {itemToProcess?.quantity}.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="py-4 space-y-4">
            <div>
              <Label htmlFor="return-quantity">Quantité</Label>
              <Input 
                  id="return-quantity"
                  type="number"
                  value={actionQuantity}
                  onChange={(e) => {
                      const val = e.target.value === '' ? '' : parseInt(e.target.value);
                      if (val === '' || (val >= 0 && val <= (itemToProcess?.quantity || 0))) {
                          setActionQuantity(val);
                      }
                  }}
                  min="0"
                  max={itemToProcess?.quantity}
                  placeholder="Entrez la quantité"
              />
            </div>
            <RadioGroup value={returnReason} onValueChange={(value: 'Retourné' | 'Endommagé') => setReturnReason(value)}>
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
            <AlertDialogCancel onClick={() => setIsReturnDialogOpen(false)}>Annuler</AlertDialogCancel>
            <AlertDialogAction onClick={handleConfirmReturn}>Confirmer le retour</AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

    </div>
  );
}
