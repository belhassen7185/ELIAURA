'use client';

import { Card, CardHeader, CardTitle, CardContent } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Truck, Undo2, CheckCircle, Building2 } from 'lucide-react';

export default function DeliveryPage() {
  // Données factices pour la démonstration
  const deliveryItems = [
    { id: 'prod_1', name: 'Organic Bananas', quantity: 30, destination: 'POS-001' },
    { id: 'prod_7', name: 'Spinach (Bag)', quantity: 25, destination: 'POS-002' },
  ];

  const returnedItems = [
    { id: 'prod_3', name: 'Sourdough Bread', quantity: 2, reason: 'Endommagé' },
  ];

  const completedItems = [
    { id: 'prod_2', name: 'Whole Milk (1 Gallon)', quantity: 15 },
    { id: 'prod_4', name: 'Free-Range Eggs (Dozen)', quantity: 24 },
    { id: 'prod_5', name: 'Avocado Hass', quantity: 50 },
  ];
  
  const companyName = 'StockSync Distribution';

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
              {deliveryItems.length > 0 ? (
                deliveryItems.map((item) => (
                  <TableRow key={item.id}>
                    <TableCell className="font-medium">{item.name}</TableCell>
                    <TableCell>{item.quantity}</TableCell>
                    <TableCell>{item.destination}</TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={3} className="text-center h-24">
                    Aucun article en cours de livraison.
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
