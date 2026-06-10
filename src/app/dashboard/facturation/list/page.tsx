
'use client';

import React, { useState, useRef, useEffect } from 'react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { useStock } from '@/hooks/use-stock';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Button } from "@/components/ui/button";
import { PlusCircle, MoreHorizontal, FileText, Pencil, FilePlus, Receipt, Trash2 } from "lucide-react";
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
} from "@/components/ui/alert-dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useToast } from '@/hooks/use-toast';
import { useAuth } from '@/hooks/use-auth';
import type { Invoice, InvoiceStatus } from '@/types';
import { InvoicePDF } from '../components/invoice-pdf';
import { useIsMobile } from '@/hooks/use-mobile';

export default function FacturationListPage() {
  const { invoices, updateInvoiceStatus, deleteInvoice } = useStock();
  const { user } = useAuth();
  const { toast } = useToast();
  const [invoiceToPrint, setInvoiceToPrint] = useState<Invoice | null>(null);
  const pdfRef = useRef<HTMLDivElement>(null);
  const isMobile = useIsMobile();

  // State for deletion
  const [isDeleteDialogOpen, setIsDeleteDialogOpen] = useState(false);
  const [invoiceToDelete, setInvoiceToDelete] = useState<string | null>(null);
  const [deletePassword, setDeletePassword] = useState("");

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

  const openDeleteDialog = (id: string) => {
    setInvoiceToDelete(id);
    setDeletePassword("");
    setIsDeleteDialogOpen(true);
  };

  const confirmDelete = async () => {
    if (deletePassword === "wafa" && invoiceToDelete) {
      await deleteInvoice(invoiceToDelete);
      toast({
        title: "Document supprimé",
        description: "Le document a été définitivement supprimé.",
      });
      setIsDeleteDialogOpen(false);
    }
  };

  useEffect(() => {
    if (invoiceToPrint && pdfRef.current) {
      const input = pdfRef.current;
      html2canvas(input, { scale: 3, useCORS: true }).then((canvas) => {
        const imgData = canvas.toDataURL('image/png');
        const pdf = new jsPDF('p', 'mm', 'a4');
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = pdf.internal.pageSize.getHeight();
        
        const canvasWidth = canvas.width;
        const canvasHeight = canvas.height;
        const ratio = canvasWidth / canvasHeight;

        let imgWidth = pdfWidth - 20; // margin 10mm on each side
        let imgHeight = imgWidth / ratio;
        
        if (imgHeight > pdfHeight - 20) {
            imgHeight = pdfHeight - 20; // margin 10mm top and bottom
            imgWidth = imgHeight * ratio;
        }

        const x = (pdfWidth - imgWidth) / 2;
        const y = 10; // 10mm margin top

        pdf.addImage(imgData, 'PNG', x, y, imgWidth, imgHeight);
        
        const filename = `${invoiceToPrint.docType.toLowerCase().replace(/ /g, '_')}_${invoiceToPrint.invoiceNumber}.pdf`;
        pdf.save(filename);

        toast({
          title: "Téléchargement PDF",
          description: `Le document ${filename} a été généré.`,
        });
        setInvoiceToPrint(null);
      });
    }
  }, [invoiceToPrint, toast]);

  const validInvoices = invoices.filter(inv => inv.id && inv.id !== '');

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
            Voici la liste de tous les documents générés.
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
                {user?.role === 'admin' && <TableHead className="text-right">Actions</TableHead>}
              </TableRow>
            </TableHeader>
            <TableBody>
              {validInvoices.length > 0 ? (
                validInvoices.map((invoice) => (
                  <TableRow key={invoice.id}>
                    <TableCell className="font-medium">{invoice.invoiceNumber}</TableCell>
                    <TableCell>
                      <Badge variant={
                          invoice.docType === 'Facture' ? 'secondary' :
                          invoice.docType === 'Bon de livraison' ? 'default' :
                          invoice.docType === 'Avoir' ? 'destructive' :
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
                    {user?.role === 'admin' && (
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
                             <DropdownMenuItem asChild>
                                <Link href={`/dashboard/facturation/modifier/${invoice.id}`}>
                                  <Pencil className="mr-2 h-4 w-4" />
                                  Modifier
                                </Link>
                              </DropdownMenuItem>
                            
                            {invoice.docType === 'Bon de livraison' && (
                                <DropdownMenuItem asChild>
                                    <Link href={`/dashboard/facturation/creer?fromId=${invoice.id}&targetType=Facture`}>
                                        <FilePlus className="mr-2 h-4 w-4" />
                                        Transformer en Facture
                                    </Link>
                                </DropdownMenuItem>
                            )}

                            {invoice.docType === 'Facture' && (
                                <DropdownMenuItem asChild>
                                    <Link href={`/dashboard/facturation/creer?fromId=${invoice.id}&targetType=Avoir`}>
                                        <Receipt className="mr-2 h-4 w-4" />
                                        Créer un Avoir
                                    </Link>
                                </DropdownMenuItem>
                            )}

                            <DropdownMenuItem onClick={() => handleDownloadPdf(invoice)}>
                              <FileText className="mr-2 h-4 w-4" />
                              Télécharger (PDF)
                            </DropdownMenuItem>
                            
                            <DropdownMenuSeparator />
                            <DropdownMenuLabel>Changer le statut</DropdownMenuLabel>
                            {invoice.docType === 'Facture' || invoice.docType === 'Avoir' ? (
                              <>
                                <DropdownMenuItem disabled={invoice.status === 'Payée'} onClick={() => handleStatusChange(invoice.id, 'Payée')}>
                                  Marquer comme {invoice.docType === 'Avoir' ? 'Remboursé' : 'Payée'}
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

                            <DropdownMenuSeparator />
                            <DropdownMenuItem 
                              className="text-destructive focus:text-destructive"
                              onClick={() => openDeleteDialog(invoice.id)}
                            >
                              <Trash2 className="mr-2 h-4 w-4" />
                              Supprimer
                            </DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    )}
                  </TableRow>
                ))
              ) : (
                <TableRow>
                  <TableCell colSpan={isMobile ? 5 : (user?.role === 'admin' ? 7 : 6)} className="text-center h-24">
                    Aucun document à afficher.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
          </div>
        </CardContent>
      </Card>
      
      {/* Deletion Confirmation Dialog */}
      <AlertDialog open={isDeleteDialogOpen} onOpenChange={setIsDeleteDialogOpen}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Confirmation de suppression</AlertDialogTitle>
            <AlertDialogDescription>
              Cette action est irréversible. Veuillez saisir le mot de passe administrateur pour confirmer.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <div className="py-4 space-y-2">
            <Label htmlFor="admin-password">Mot de passe administrateur</Label>
            <Input 
              id="admin-password" 
              type="password" 
              placeholder="Saisissez le mot de passe"
              value={deletePassword}
              onChange={(e) => setDeletePassword(e.target.value)}
            />
          </div>
          <AlertDialogFooter>
            <AlertDialogCancel>Annuler</AlertDialogCancel>
            <Button 
              variant="destructive" 
              onClick={confirmDelete}
              disabled={deletePassword !== "wafa"}
            >
              Confirmer la suppression
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {invoiceToPrint && (
        <div style={{ position: 'absolute', left: '-9999px', top: 'auto' }}>
            <InvoicePDF ref={pdfRef} invoice={invoiceToPrint} />
        </div>
      )}

    </div>
  );
}
