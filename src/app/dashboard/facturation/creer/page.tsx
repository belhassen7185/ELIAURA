
'use client';

import { useState, useEffect, useMemo, Suspense } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useStock } from '@/hooks/use-stock';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { Calendar } from '@/components/ui/calendar';
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover';
import { Calendar as CalendarIcon, PlusCircle, Trash2, ArrowLeft, Loader2 } from 'lucide-react';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import { useToast } from '@/hooks/use-toast';
import { cn } from '@/lib/utils';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import type { Product, InvoiceItem, DocType, Invoice } from '@/types';

function CreerFactureForm() {
  const { products, addInvoice, invoices, loading: stockLoading } = useStock();
  const router = useRouter();
  const searchParams = useSearchParams();
  const { toast } = useToast();
  
  const [clientName, setClientName] = useState('');
  const [clientAddress, setClientAddress] = useState('');
  const [clientTVA, setClientTVA] = useState('');
  const [invoiceDate, setInvoiceDate] = useState<Date | undefined>();
  const [items, setItems] = useState<InvoiceItem[]>([]);
  const [docType, setDocType] = useState<DocType>('Facture');
  const [isSaving, setIsSaving] = useState(false);

  const fromId = searchParams.get('fromId');
  const targetType = searchParams.get('targetType') as DocType | null;

  useEffect(() => {
    setInvoiceDate(new Date());
  }, []);

  useEffect(() => {
    if (fromId && !stockLoading && invoices.length > 0) {
      const sourceDoc = invoices.find(inv => inv.id === fromId);
      if (sourceDoc) {
        setClientName(sourceDoc.clientName);
        setClientAddress(sourceDoc.clientAddress || '');
        setClientTVA(sourceDoc.clientTVA || '');
        const newItems = sourceDoc.items.map(item => ({
          ...item,
          id: `item_copied_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`
        }));
        setItems(newItems);
        
        if (targetType) {
            setDocType(targetType);
        } else if (sourceDoc.docType === 'Bon de livraison') {
            setDocType('Facture');
        }
        
        toast({
          title: "Informations importées",
          description: `Formulaire pré-rempli à partir du document ${sourceDoc.invoiceNumber}.`,
        });
      }
    }
  }, [fromId, targetType, stockLoading, invoices, toast]);

  const documentNumber = useMemo(() => {
    const relevantInvoices = invoices.filter(inv => inv.docType === docType);
    let maxNum = 0;
    relevantInvoices.forEach(inv => {
      const numStr = inv.invoiceNumber.split('-').pop();
      if (numStr) {
        const num = parseInt(numStr, 10);
        if (!isNaN(num) && num > maxNum) {
          maxNum = num;
        }
      }
    });

    const nextNumber = maxNum + 1;

    let prefix = 'FVE';
    if (docType === 'Devis') prefix = 'DEV';
    if (docType === 'Bon de livraison') prefix = 'BL';
    if (docType === 'Avoir') prefix = 'AVO';
    
    return `${prefix}-${String(nextNumber).padStart(3, '0')}`;
  }, [docType, invoices]);


  const handleAddItem = () => {
    const newItem: InvoiceItem = {
      id: `item_${Date.now()}`,
      productId: '',
      productName: '',
      quantity: 1,
      freeQuantity: 0,
      unitPrice: 0,
      discount: 0,
      total: 0,
    };
    setItems([...items, newItem]);
  };

  const handleItemChange = (itemId: string, field: keyof InvoiceItem, value: any) => {
    setItems(items.map(item => {
      if (item.id === itemId) {
        const updatedItem = { ...item, [field]: value };
        
        if (field === 'productId') {
            const product = products.find(p => p.id === value);
            if(product) {
                updatedItem.productName = product.name;
                updatedItem.unitPrice = product.price;
            }
        }

        const quantity = Number(updatedItem.quantity) || 0;
        const unitPrice = Number(updatedItem.unitPrice) || 0;
        const discount = Number(updatedItem.discount) || 0;
        
        const discountAmount = (quantity * unitPrice * discount) / 100;
        updatedItem.total = (quantity * unitPrice) - discountAmount;

        return updatedItem;
      }
      return item;
    }));
  };

  const handleRemoveItem = (itemId: string) => {
    setItems(items.filter(item => item.id !== itemId));
  };
  
  const subtotal = items.reduce((sum, item) => sum + (item.quantity * item.unitPrice), 0);
  const totalDiscount = items.reduce((sum, item) => {
    const discountAmount = (item.quantity * item.unitPrice * item.discount) / 100;
    return sum + discountAmount;
  }, 0);

  const subtotalAfterDiscount = subtotal - totalDiscount;
  const vat = subtotalAfterDiscount * 0.19;
  const stampDuty = (docType === 'Facture' || docType === 'Avoir') ? 1.000 : 0;
  const total = subtotalAfterDiscount + vat + stampDuty;

  const handleSaveInvoice = async () => {
     if (!clientName || items.length === 0 || !invoiceDate) {
      toast({
        variant: 'destructive',
        title: 'Champs manquants',
        description: 'Veuillez renseigner le nom du client et ajouter au moins un article.',
      });
      return;
    }

    setIsSaving(true);
    try {
      const invoicePayload: Omit<Invoice, 'id' | 'invoiceNumber' | 'status'> = {
        docType,
        clientName,
        clientAddress,
        clientTVA,
        invoiceDate: invoiceDate.toISOString(),
        items,
        subtotal,
        totalDiscount,
        vat,
        total,
      };
      
      if (docType === 'Facture' || docType === 'Avoir') {
        invoicePayload.stampDuty = stampDuty;
      }

      await addInvoice(invoicePayload, fromId || undefined);
      
      toast({
          title: `${docType} sauvegardé(e)`,
          description: `Le document pour ${clientName} a été créé.`,
      });

      router.push('/dashboard/facturation/list');
    } catch (error) {
      console.error(error);
      toast({
        variant: 'destructive',
        title: 'Erreur',
        description: 'Une erreur est survenue lors de l\'enregistrement.',
      });
    } finally {
      setIsSaving(false);
    }
  };

  const getDocName = () => {
    switch(docType) {
        case 'Facture': return 'facture';
        case 'Devis': return 'devis';
        case 'Bon de livraison': return 'bon de livraison';
        case 'Avoir': return 'avoir';
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/dashboard/facturation/list">
            <Button variant="outline" size="icon">
                <ArrowLeft className="h-4 w-4" />
            </Button>
        </Link>
        <div>
            <h2 className="text-2xl sm:text-3xl font-bold tracking-tight">Créer un nouveau document</h2>
            <p className="text-muted-foreground">Remplissez les détails ci-dessous.</p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2 space-y-6">
            <Card>
                <CardHeader>
                    <CardTitle>Détails du document</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="space-y-2">
                        <Label>Type de document</Label>
                        <RadioGroup
                            value={docType}
                            onValueChange={(value: DocType) => setDocType(value)}
                            className="flex flex-wrap items-center gap-4 pt-1"
                        >
                            <div className="flex items-center space-x-2">
                                <RadioGroupItem value="Facture" id="r-facture" />
                                <Label htmlFor="r-facture">Facture</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                                <RadioGroupItem value="Devis" id="r-devis" />
                                <Label htmlFor="r-devis">Devis</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                                <RadioGroupItem value="Bon de livraison" id="r-bl" />
                                <Label htmlFor="r-bl">Bon de livraison</Label>
                            </div>
                            <div className="flex items-center space-x-2">
                                <RadioGroupItem value="Avoir" id="r-avoir" />
                                <Label htmlFor="r-avoir">Avoir</Label>
                            </div>
                        </RadioGroup>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="client-name">Nom du client</Label>
                            <Input id="client-name" value={clientName} onChange={(e) => setClientName(e.target.value)} placeholder="Nom de l'entreprise ou du particulier" />
                        </div>
                         <div className="space-y-2">
                            <Label htmlFor="invoice-number">Numéro (provisoire)</Label>
                            <Input id="invoice-number" value={documentNumber} readOnly />
                        </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label htmlFor="client-address">Adresse client</Label>
                            <Input id="client-address" value={clientAddress} onChange={(e) => setClientAddress(e.target.value)} placeholder="Adresse complète" />
                        </div>
                        <div className="space-y-2">
                            <Label htmlFor="client-tva">Numéro TVA / Matricule fiscal</Label>
                            <Input id="client-tva" value={clientTVA} onChange={(e) => setClientTVA(e.target.value)} placeholder="Ex: 1234567/A/B/C/000" />
                        </div>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4">
                        <div className="space-y-2">
                            <Label>Date du document</Label>
                            <Popover>
                                <PopoverTrigger asChild>
                                    <Button variant={"outline"} className={cn("w-full justify-start text-left font-normal", !invoiceDate && "text-muted-foreground")}>
                                        <CalendarIcon className="mr-2 h-4 w-4" />
                                        {invoiceDate ? format(invoiceDate, "PPP", { locale: fr }) : <span>Choisissez une date</span>}
                                    </Button>
                                </PopoverTrigger>
                                <PopoverContent className="w-auto p-0">
                                    <Calendar mode="single" selected={invoiceDate} onSelect={setInvoiceDate} initialFocus />
                                </PopoverContent>
                            </Popover>
                        </div>
                    </div>
                </CardContent>
            </Card>
            
            <Card>
                <CardHeader>
                    <CardTitle>Articles du document</CardTitle>
                </CardHeader>
                <CardContent>
                    <div className="w-full overflow-x-auto">
                        <Table>
                            <TableHeader>
                                <TableRow>
                                    <TableHead>Produit</TableHead>
                                    <TableHead>Quantité</TableHead>
                                    <TableHead>Gratuit</TableHead>
                                    <TableHead>Prix Unitaire</TableHead>
                                    <TableHead>Remise (%)</TableHead>
                                    <TableHead className="text-right">Total</TableHead>
                                    <TableHead></TableHead>
                                </TableRow>
                            </TableHeader>
                            <TableBody>
                                {items.map((item) => (
                                    <TableRow key={item.id}>
                                        <TableCell>
                                            <Select value={item.productId} onValueChange={(value) => handleItemChange(item.id, 'productId', value)}>
                                                <SelectTrigger className="w-[180px]">
                                                    <SelectValue placeholder="Sélectionner un produit" />
                                                </SelectTrigger>
                                                <SelectContent>
                                                    {products.map((p: Product) => <SelectItem key={p.id} value={p.id}>{p.name}</SelectItem>)}
                                                </SelectContent>
                                            </Select>
                                        </TableCell>
                                        <TableCell>
                                            <Input type="number" min="0" value={item.quantity} onChange={(e) => handleItemChange(item.id, 'quantity', parseInt(e.target.value) || 0)} className="w-20" />
                                        </TableCell>
                                        <TableCell>
                                            <Input type="number" min="0" value={item.freeQuantity} onChange={(e) => handleItemChange(item.id, 'freeQuantity', parseInt(e.target.value) || 0)} className="w-20" />
                                        </TableCell>
                                        <TableCell>
                                          <Input 
                                              type="number" 
                                              step="0.001"
                                              value={item.unitPrice} 
                                              onChange={(e) => handleItemChange(item.id, 'unitPrice', parseFloat(e.target.value) || 0)} 
                                              className="text-right w-24"
                                              placeholder="Prix"
                                          />
                                        </TableCell>
                                        <TableCell>
                                            <Input type="number" min="0" max="100" value={item.discount} onChange={(e) => handleItemChange(item.id, 'discount', parseInt(e.target.value) || 0)} className="w-16" />
                                        </TableCell>
                                        <TableCell className="text-right font-medium">
                                            {item.total.toFixed(3)} DT
                                        </TableCell>
                                        <TableCell>
                                            <Button variant="ghost" size="icon" onClick={() => handleRemoveItem(item.id)}>
                                                <Trash2 className="h-4 w-4" />
                                            </Button>
                                        </TableCell>
                                    </TableRow>
                                ))}
                            </TableBody>
                        </Table>
                    </div>
                    <Button variant="outline" className="mt-4" onClick={handleAddItem}>
                        <PlusCircle className="mr-2 h-4 w-4" />
                        Ajouter un article
                    </Button>
                </CardContent>
            </Card>
        </div>
        <div className="lg:col-span-1">
             <Card className="sticky top-20">
                <CardHeader>
                    <CardTitle>Résumé financier</CardTitle>
                </CardHeader>
                <CardContent className="space-y-4">
                    <div className="flex justify-between">
                        <span className="text-muted-foreground">Sous-total HT</span>
                        <span>{subtotal.toFixed(3)} DT</span>
                    </div>
                    {totalDiscount > 0 && (
                        <div className="flex justify-between text-destructive">
                            <span className="text-muted-foreground">Remise</span>
                            <span>-{totalDiscount.toFixed(3)} DT</span>
                        </div>
                    )}
                    <div className="flex justify-between">
                        <span className="text-muted-foreground">TOTAL TVA (19%)</span>
                        <span>{vat.toFixed(3)} DT</span>
                    </div>
                    {(docType === 'Facture' || docType === 'Avoir') && (
                        <div className="flex justify-between">
                            <span className="text-muted-foreground">Droit de timbre</span>
                            <span>{stampDuty.toFixed(3)} DT</span>
                        </div>
                    )}
                    <div className="flex justify-between font-bold text-lg border-t pt-4">
                        <span>Total TTC</span>
                        <span>{total.toFixed(3)} DT</span>
                    </div>
                </CardContent>
                <CardFooter className="flex-col gap-2">
                    <Button 
                      className="w-full" 
                      onClick={handleSaveInvoice} 
                      disabled={isSaving || !clientName || items.length === 0 || !invoiceDate}
                    >
                      {isSaving ? (
                        <>
                          <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                          Enregistrement...
                        </>
                      ) : (
                        `Enregistrer ${getDocName()}`
                      )}
                    </Button>
                    <Link href="/dashboard/facturation/list" className="w-full">
                        <Button variant="outline" className="w-full" disabled={isSaving}>Annuler</Button>
                    </Link>
                </CardFooter>
            </Card>
        </div>
      </div>
    </div>
  );
}

export default function CreerFacturePage() {
    return (
        <Suspense fallback={<div className="flex items-center justify-center h-full"><Loader2 className="h-8 w-8 animate-spin" /></div>}>
            <CreerFactureForm />
        </Suspense>
    );
}
