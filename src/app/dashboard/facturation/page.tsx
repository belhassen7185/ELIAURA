'use client';

import React, { useState, useRef, useEffect } from 'react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { useStock } from '@/hooks/use-stock';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button, buttonVariants } from "@/components/ui/button";
import { PlusCircle, MoreHorizontal, FileText, Pencil, Trash2 } from "lucide-react";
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
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/hooks/use-auth';
import type { Invoice, InvoiceStatus } from '@/types';
import { InvoicePDF } from './components/invoice-pdf';
import { useIsMobile } from '@/hooks/use-mobile';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';

export default function FacturationPage() {
  const { invoices, updateInvoiceStatus, deleteInvoice } = useStock();
  const { reauthenticate } = useAuth();
  const { toast } = useToast();
  const [invoiceToPrint, setInvoiceToPrint] = useState<Invoice | null>(null);
  const [invoiceToDelete, setInvoiceToDelete] = useState<Invoice | null>(null);
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [password, setPassword] = useState('');
  const pdfRef = useRef<HTMLDivElement>(null);
  const isMobile = useIsMobile();

  const handleStatusChange = (invoiceId: string, status: InvoiceStatus) => {
    updateInvoiceStatus(invoiceId, status);
    toast({
      title: 'Statut du document mis à jour',
      description: `Le document a été marqué comme "${status}".`,
    });
  };

  const handleDownloadPdf = (invoice: Invoice) => {
    setInvoiceToPrint(invoice);
  };

  useEffect(() => {
    if (invoiceToPrint && pdfRef.current) {
      const input = pdfRef.current;
      html2canvas(input, { scale: 2 }).then((canvas) => {
        const imgData = canvas.toDataURL('image/png');
        const pdf = new jsPDF('p', 'mm', 'a4');
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = pdf.internal.pageSize.getHeight();
        const canvasWidth = canvas.width;
        const canvasHeight = canvas.height;
        const ratio = canvasWidth / canvasHeight;
        const imgWidth = pdfWidth - 20; // with margin
        const imgHeight = imgWidth / ratio;
        let heightLeft = imgHeight;
        let position = 10;

        pdf.addImage(imgData, 'PNG', 10, position, imgWidth, imgHeight);
        heightLeft -= (pdfHeight - 20);

        while (heightLeft > 0) {
          position = -pdfHeight + 20;
          pdf.addPage();
          pdf.addImage(imgData, 'PNG', 10, position, imgWidth, imgHeight);
          heightLeft -= (pdfHeight- 20);
        }
        
        const filename = `${invoiceToPrint.docType.toLowerCase().replace(' ', '_')}_${invoiceToPrint.invoiceNumber}.pdf`;
        pdf.save(filename);
        toast({
          title: "Téléchargement PDF",
          description: `Le document ${filename} a été généré.`,
        });
        setInvoiceToPrint(null);
      });
    }
  }, [invoiceToPrint, toast]);

  const openDeleteDialog = (invoice: Invoice) => {
    setInvoiceToDelete(invoice);
    setIsDeleteDialogOpen(true);
    setPassword('');
  };

  const handleConfirmDelete = async () => {
    if (!invoiceToDelete || !password) {
      toast({
        variant: 'destructive',
        title: 'Erreur',
        description: 'Mot de passe requis.',
      });
      return;
    }

    const isAuthenticated = await reauthenticate(password);
    if (!isAuthenticated) {
      toast({
        variant: 'destructive',
        title: 'Échec de la suppression',
        description: 'Le mot de passe est incorrect.',
      });
      return;
    }

    await deleteInvoice(invoiceToDelete.id);
    toast({
      title: 'Document supprimé',
      description: `Le document #${invoiceToDelete.invoiceNumber} a été supprimé.`,
    });
    setIsDeleteDialogOpen(false);
    setInvoiceToDelete(null);
  };


  return (
    <div className="space-y-6">
       <div className="flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Facturation & Documents</h2>
          <p className="text-muted-foreground">
            Gérez et suivez toutes vos factures, devis et bons de livraison.
          </p>
        </div>
        <div className="flex w-full sm:w-auto">
            <Link href="/dashboard/facturation/creer" className="w-full sm:w-auto">
                <Button className="w-full">
                    <PlusCircle className="mr-2 h-4 w-4"/>
                    Créer un document
                </Button>
            </Link>
        </div>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>Liste des documents</CardTitle>
          <CardDescription>
            Voici la liste des documents récents.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="w-full overflow-x-auto">
           <Table>
            <TableHeader>
              <TableRow>
                <TableHead>N° Document</TableHead>
                <TableHead>Type</TableHead>
                <TableHead>Client</TableHead>
                <TableHead>Montant</TableHead>
                {!isMobile && <TableHead>Date</TableHead>}
                <TableHead>Statut</TableHead>
                <TableHead className="text-right">Actions</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {invoices.length > 0 ? (
                invoices.map((invoice) => (
                  <TableRow key={invoice.id}>
                    <TableCell className="font-medium">{invoice.invoiceNumber}</TableCell>
                    <TableCell>
                      <Badge variant={
                          invoice.docType === 'Facture' ? 'secondary' :
                          invoice.docType === 'Bon de livraison' ? 'default' :
                          'outline'
                        }>{invoice.docType}</Badge>
                    </TableCell>
                    <TableCell>{invoice.clientName}</TableCell>
                    <TableCell>
                      {`${invoice.total.toLocaleString('fr-FR', { minimumFractionDigits: 3, maximumFractionDigits: 3 })} DT`}
                    </TableCell>
                    {!isMobile && <TableCell>{format(new Date(invoice.invoiceDate), "d MMM yy", { locale: fr })}</TableCell>}
                    <TableCell>
                       <Badge variant={
                          invoice.status === 'Payée' || invoice.status === 'Accepté' || invoice.status === 'Livré' ? 'default' : 
                          invoice.status === 'En retard' || invoice.status === 'Refusé' || invoice.status === 'Annulé' ? 'destructive' : 
                          'secondary'
                        }>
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
                           <Link href={`/dashboard/facturation/modifier/${invoice.id}`} passHref>
                            <DropdownMenuItem>
                              <Pencil className="mr-2 h-4 w-4" />
                              Modifier
                            </DropdownMenuItem>
                          </Link>
                          <DropdownMenuItem onClick={() => handleDownloadPdf(invoice)}>
                            <FileText className="mr-2 h-4 w-4" />
                            Télécharger (PDF)
                          </DropdownMenuItem>
                          <DropdownMenuItem onClick={() => openDeleteDialog(invoice)} className="text-destructive focus:text-destructive focus:bg-destructive/10">
                              <Trash2 className="mr-2 h-4 w-4" />
                              Supprimer
                          </DropdownMenuItem>
                          <DropdownMenuSeparator />
                          <DropdownMenuLabel>Changer le statut</DropdownMenuLabel>
                          {invoice.docType === 'Facture' ? (
                            <>
                              <DropdownMenuItem disabled={invoice.status === 'Payée'} onClick={() => handleStatusChange(invoice.id, 'Payée')}>
                                Marquer comme Payée
                              </DropdownMenuItem>
                              <DropdownMenuItem disabled={invoice.status === 'En attente'} onClick={() => handleStatusChange(invoice.id, 'En attente')}>
                                Marquer comme En attente
                              </DropdownMenuItem>
                              <DropdownMenuItem disabled={invoice.status === 'En retard'} onClick={() => handleStatusChange(invoice.id, 'En retard')}>
                                Marquer comme En retard
                              </DropdownMenuItem>
                            </>
                          ) : invoice.docType === 'Devis' ? (
                            <>
                              <DropdownMenuItem disabled={invoice.status === 'Accepté'} onClick={() => handleStatusChange(invoice.id, 'Accepté')}>
                                Marquer comme Accepté
                              </DropdownMenuItem>
                              <DropdownMenuItem disabled={invoice.status === 'Refusé'} onClick={() => handleStatusChange(invoice.id, 'Refusé')}>
                                Marquer comme Refusé
                              </DropdownMenuItem>
                               <DropdownMenuItem disabled={invoice.status === 'Annulé'} onClick={() => handleStatusChange(invoice.id, 'Annulé')}>
                                Marquer comme Annulé
                              </DropdownMenuItem>
                            </>
                          ) : (
                             <>
                              <DropdownMenuItem disabled={invoice.status === 'Livré'} onClick={() => handleStatusChange(invoice.id, 'Livré')}>
                                Marquer comme Livré
                              </DropdownMenuItem>
                              <DropdownMenuItem disabled={invoice.status === 'En attente'} onClick={() => handleStatusChange(invoice.id, 'En attente')}>
                                Marquer comme En attente
                              </DropdownMenuItem>
                               <DropdownMenuItem disabled={invoice.status === 'Annulé'} onClick={() => handleStatusChange(invoice.id, 'Annulé')}>
                                Marquer comme Annulé
                              </DropdownMenuItem>
                            </>
                          )}
                        </DropdownMenuContent>
                      </DropdownMenu>
                    </TableCell>
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={isMobile ? 6 : 7} className="text-center h-24">
                    Aucun document à afficher.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
          </div>
        </CardContent>
      </Card>
      
      {invoiceToPrint && (
        <div style={{ position: 'absolute', left: '-9999px', top: 'auto' }}>
            <InvoicePDF ref={pdfRef} invoice={invoiceToPrint} />
        </div>
      )}

      <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirmer la suppression</AlertDialogTitle>
            <AlertDialogDescription>
              Cette action est irréversible. Pour supprimer le document <strong>{invoiceToDelete?.invoiceNumber}</strong>, veuillez entrer votre mot de passe.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="py-4 space-y-2">
            <Label htmlFor="password">Mot de passe</Label>
            <Input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Entrez votre mot de passe"
              autoFocus
            />
          </div>
          <AlertDialogFooter>
            <AlertDialogCancel>Annuler</AlertDialogCancel>
            <AlertDialogAction
              onClick={handleConfirmDelete}
              disabled={!password}
              className={buttonVariants({ variant: "destructive" })}
            >
              Supprimer le document
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}
