'use client';

import { useState } from 'react';
import { Card, CardHeader, CardTitle, CardContent, CardFooter } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Truck, Undo2, CheckCircle, Building2 } from 'lucide-react';
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";

export default function DeliveryPage() {
  const [deliveryItems, setDeliveryItems] = useState([
    { id: 'prod_1', name: 'Organic Bananas', quantity: 30, destination: 'POS-001' },
    { id: 'prod_7', name: 'Spinach (Bag)', quantity: 25, destination: 'POS-002' },
  ]);

  const [returnedItems, setReturnedItems] = useState([
    { id: 'prod_3', name: 'Sourdough Bread', quantity: 2, reason: 'Endommagé' },
  ]);

  const [completedItems, setCompletedItems] = useState([
    { id: 'prod_2', name: 'Whole Milk (1 Gallon)', quantity: 15 },
    { id: 'prod_4', name: 'Free-Range Eggs (Dozen)', quantity: 24 },
    { id: 'prod_5', name: 'Avocado Hass', quantity: 50 },
  ]);
  
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  
  const companyName = 'StockSync Distribution';

  const handleSelectAll = (checked: boolean | 'indeterminate') => {
    if (checked === true) {
      setSelectedItems(deliveryItems.map(item => item.id));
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
    const itemsToMove = deliveryItems.filter(item => selectedItems.includes(item.id));
    const remainingItems = deliveryItems.filter(item => !selectedItems.includes(item.id));

    setCompletedItems(prev => [
      ...prev, 
      ...itemsToMove.map(({ id, name, quantity }) => ({ id, name, quantity }))
    ]);
    setDeliveryItems(remainingItems);
    setSelectedItems([]);
  };

  const handleReturnItem = (itemId: string) => {
    const itemToReturn = deliveryItems.find(item => item.id === itemId);
    if (!itemToReturn) return;

    // Pour l'instant, nous utiliserons une raison générique.
    // Un dialogue pourrait être implémenté ici pour demander une raison et une quantité.
    const reason = "Retourné par le livreur"; 

    setReturnedItems(prev => [
      ...prev,
      { ...itemToReturn, reason: reason }
    ]);

    setDeliveryItems(prev => prev.filter(item => item.id !== itemId));
    
    // Retirer également de la sélection pour éviter les erreurs
    setSelectedItems(prev => prev.filter(id => id !== itemId));
  };


  const numSelected = selectedItems.length;
  const numDeliveryItems = deliveryItems.length;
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
            Produits en livraison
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
                <TableHead>Destination</TableHead>
                <TableHead>Action</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {deliveryItems.length > 0 ? (
                deliveryItems.map((item) => (
                  <TableRow key={item.id} data-state={selectedItems.includes(item.id) && "selected"}>
                    <TableCell className="pl-4">
                       <Checkbox
                        checked={selectedItems.includes(item.id)}
                        onCheckedChange={(checked) => handleSelectItem(item.id, !!checked)}
                        aria-label="Sélectionner la ligne"
                      />
                    </TableCell>
                    <TableCell className="font-medium">{item.name}</TableCell>
                    <TableCell>{item.quantity}</TableCell>
                    <TableCell>{item.destination}</TableCell>
                    <TableCell>
                        <Button variant="outline" size="sm" onClick={() => handleReturnItem(item.id)}>
                            Retour
                        </Button>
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
            Retours
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Produit</TableHead>
                <TableHead>Quantité</TableHead>
                <TableHead>Motif</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {returnedItems.length > 0 ? (
                returnedItems.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="font-medium">{item.name}</TableCell>
                    <TableCell>{item.quantity}</TableCell>
                    <TableCell>{item.reason}</TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={3} className="text-center h-24">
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
            Produits livrés (Effectués)
          </CardTitle>
        </CardHeader>
        <CardContent>
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>Produit</TableHead>
                <TableHead>Quantité</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {completedItems.length > 0 ? (
                completedItems.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="font-medium">{item.name}</TableCell>
                    <TableCell>{item.quantity}</TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={2} className="text-center h-24">
                    Aucune livraison effectuée.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        </CardContent>
      </Card>

    </div>
  );
}
