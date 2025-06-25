
'use client';

import { useStock } from '@/hooks/use-stock';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { FileDown, PlusCircle, MoreHorizontal } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import { useToast } from '@/hooks/use-toast';
import { exportToCsv } from '@/lib/utils';
import type { Invoice } from '@/types';

export default function FacturationPage() {
  const { invoices, updateInvoiceStatus } = useStock();
  const { toast } = useToast();

  const handleStatusChange = (invoiceId: string, status: 'Payée' | 'En attente' | 'En retard') => {
    updateInvoiceStatus(invoiceId, status);
    toast({
      title: 'Statut de la facture mis à jour',
      description: `La facture a été marquée comme "${status}".`,
    });
  };

  const handleExportAll = () => {
    if (invoices.length === 0) {
      toast({
        variant: 'destructive',
        title: 'Aucune donnée à exporter',
        description: "Il n'y a aucune facture à exporter.",
      });
      return;
    }
    exportToCsv(invoices, 'stocksync_invoices_export.csv');
    toast({
      title: "Exportation réussie",
      description: "Vos données de facturation ont été exportées en fichier CSV.",
    });
  };

  const handleExportSingle = (invoice: Invoice) => {
    exportToCsv([invoice], `facture_${invoice.invoiceNumber}.csv`);
    toast({
      title: "Exportation réussie",
      description: `La facture ${invoice.invoiceNumber} a été exportée.`,
    });
  }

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
            <Button variant="outline" onClick={handleExportAll}>
                <FileDown className="mr-2 h-4 w-4" />
                Exporter tout (CSV)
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
                <TableHead className="text-right">Actions</TableHead>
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
                    <TableCell className="text-right">
                      <DropdownMenu>
                        <DropdownMenuTrigger asChild>
                          <Button variant="ghost" className="h-8 w-8 p-0">
                            <span className="sr-only">Ouvrir le menu</span>
                            <MoreHorizontal className="h-4 w-4" />
                          </Button>
                        </DropdownMenuTrigger>
                        <DropdownMenuContent align="end">
                          <DropdownMenuLabel>Actions</DropdownMenuLabel>
                           <DropdownMenuItem onClick={() => handleExportSingle(invoice)}>
                            <FileDown className="mr-2 h-4 w-4" />
                            Télécharger (CSV)
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => navigator.clipboard.writeText(invoice.id)}>
                            Copier l'ID de la facture
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuLabel>Changer le statut</DropdownMenuLabel>
                          <DropdownMenuItem disabled={invoice.status === 'Payée'} onClick={() => handleStatusChange(invoice.id, 'Payée')}>
                            Marquer comme Payée
                          </DropdownMenuItem>
                          <DropdownMenuItem disabled={invoice.status === 'En attente'} onClick={() => handleStatusChange(invoice.id, 'En attente')}>
                            Marquer comme En attente
                          </DropdownMenuItem>
                          <DropdownMenuItem disabled={invoice.status === 'En retard'} onClick={() => handleStatusChange(invoice.id, 'En retard')}>
                            Marquer comme En retard
                          </DropdownMenuItem>
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={6} className="text-center h-24">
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
