
'use client';

import { useStock } from '@/hooks/use-stock';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { FileDown, PlusCircle } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';

export default function FacturationPage() {
  const { invoices } = useStock();

  return (
    <div className="space-y-6">
       <div className="flex items-center justify-between">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">Facturation</h2>
          <p className="text-muted-foreground">
            Gérez et suivez toutes vos factures.
          </p>
        </div>
        <div className="flex items-center space-x-2">
            <Link href="/dashboard/facturation/creer">
                <Button>
                    <PlusCircle className="mr-2 h-4 w-4"/>
                    Créer une facture
                </Button>
            </Link>
            <Button variant="outline">
                <FileDown className="mr-2 h-4 w-4" />
                Exporter
            </Button>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Liste des factures</CardTitle>
          <CardDescription>
            Voici la liste des factures récentes.
          </CardDescription>
        </CardHeader>
        <CardContent>
           <Table>
            <TableHeader>
              <TableRow>
                <TableHead>N° Facture</TableHead>
                <TableHead>Client</TableHead>
                <TableHead>Montant</TableHead>
                <TableHead>Date</TableHead>
                <TableHead>Statut</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {invoices.length > 0 ? (
                invoices.map((invoice) => (
                  <TableRow key={invoice.id}>
                    <TableCell className="font-medium">{invoice.invoiceNumber}</TableCell>
                    <TableCell>{invoice.clientName}</TableCell>
                    <TableCell>{invoice.total.toLocaleString('fr-FR', { minimumFractionDigits: 2, maximumFractionDigits: 2 })} DT</TableCell>
                    <TableCell>{format(new Date(invoice.invoiceDate), "d MMMM yyyy", { locale: fr })}</TableCell>
                    <TableCell>
                      <Badge variant={invoice.status === 'Payée' ? 'default' : invoice.status === 'En retard' ? 'destructive' : 'secondary'}>
                          {invoice.status}
                      </Badge>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={5} className="text-center h-24">
                    Aucune facture à afficher.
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
