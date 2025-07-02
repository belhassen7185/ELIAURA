
'use client';

import { useStock } from '@/hooks/use-stock';
import { Card, CardHeader, CardTitle, CardContent, CardDescription } from '@/components/ui/card';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Landmark } from 'lucide-react';
import type { Transfer } from '@/types';

export default function PointsDeVentePage() {
  const { transfers } = useStock();

  const pointsDeVente = transfers.reduce((acc, transfer) => {
    if (transfer.destinationType === 'Point de Vente') {
      if (!acc[transfer.destinationName]) {
        acc[transfer.destinationName] = {
          name: transfer.destinationName,
          transfers: [],
        };
      }
      acc[transfer.destinationName].transfers.push(transfer);
    }
    return acc;
  }, {} as Record<string, { name: string; transfers: Transfer[] }>);

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Points de Vente</h2>
        <p className="text-muted-foreground">Suivez les activités de transfert pour chaque point de vente.</p>
      </div>

      <div className="space-y-8">
        {Object.keys(pointsDeVente).length > 0 ? Object.values(pointsDeVente).map(pdv => {
          return (
            <Card key={pdv.name}>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Landmark className="h-5 w-5" />
                  {pdv.name}
                </CardTitle>
                <CardDescription>
                  Historique récent des transferts pour ce point de vente.
                </CardDescription>
              </CardHeader>
              <CardContent>
                <div className="w-full overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Produit</TableHead>
                      <TableHead>Quantité</TableHead>
                      <TableHead>Date</TableHead>
                      <TableHead>Statut</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {pdv.transfers.sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime()).slice(0, 5).map(transfer => (
                      <TableRow key={transfer.id}>
                        <TableCell>{transfer.productName}</TableCell>
                        <TableCell>{transfer.quantity}</TableCell>
                        <TableCell>{new Date(transfer.date).toLocaleDateString('fr-FR')}</TableCell>
                        <TableCell>{transfer.status}</TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
                </div>
              </CardContent>
            </Card>
          )
        }) : (
          <Card>
            <CardContent className="p-6 text-center text-muted-foreground">
              Aucun point de vente avec des transferts enregistrés.
            </CardContent>
          </Card>
        )}
      </div>
    </div>
  );
}
