
'use client';
import React, { useState, useRef, useEffect } from 'react';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';
import { useStock } from '@/hooks/use-stock';
import { columns } from './components/columns';
import { DataTable } from './components/data-table';
import { Button } from '@/components/ui/button';
import { FileText, Package, PackageX } from 'lucide-react';
import { useToast } from '@/hooks/use-toast';
import { AddProductDialog } from './components/add-product-dialog';
import { Skeleton } from '@/components/ui/skeleton';
import { Card, CardContent, CardFooter } from '@/components/ui/card';
import { StockPDF } from './components/stock-pdf';
import { Product } from '@/types';

export default function StockPage() {
  const { products, transfers, loading } = useStock();
  const { toast } = useToast();
  const [productsToPrint, setProductsToPrint] = useState<Product[] | null>(null);
  const pdfRef = useRef<HTMLDivElement>(null);

  const handleDownloadPdf = () => {
    setProductsToPrint(products);
  };

  useEffect(() => {
    if (productsToPrint && pdfRef.current) {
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
          heightLeft -= (pdfHeight - 20);
        }
        
        const filename = `rapport_stock_alchimie_pharma.pdf`;
        pdf.save(filename);
        toast({
          title: "Téléchargement PDF",
          description: `Le document ${filename} a été généré.`,
        });
        setProductsToPrint(null);
      });
    }
  }, [productsToPrint, toast]);


  const totalStockQuantity = products.reduce((sum, product) => sum + product.stock, 0);
  const totalStockValue = products.reduce((sum, product) => sum + (product.stock * product.price), 0);
  
  const damagedStockQuantity = transfers
    .filter(t => t.status === 'Endommagé')
    .reduce((sum, t) => sum + t.quantity, 0);
  
  const damagedStockValue = transfers
    .filter(t => t.status === 'Endommagé')
    .reduce((sum, t) => sum + t.quantity * t.unitPrice, 0);

  const estimatedRevenue = totalStockValue;


  if (loading) {
    return (
        <div className="h-full flex-1 flex-col space-y-8 p-4 md:flex md:p-8">
             <div className="flex items-center justify-between space-y-2">
                <div>
                    <Skeleton className="h-8 w-64" />
                    <Skeleton className="h-4 w-80 mt-2" />
                </div>
                <div className="flex items-center space-x-2">
                    <Skeleton className="h-10 w-40" />
                    <Skeleton className="h-10 w-48" />
                </div>
            </div>
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
                <Skeleton className="h-[124px]" />
                <Skeleton className="h-[124px]" />
                <Skeleton className="h-[124px]" />
            </div>
            <div className="space-y-4">
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-64 w-full" />
            </div>
        </div>
    );
  }

  return (
    <div className="h-full flex-1 flex-col space-y-8 p-4 md:flex md:p-8">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-2xl font-bold tracking-tight sm:text-3xl">Gestion des stocks</h2>
          <p className="text-muted-foreground">
            Consultez, modifiez et ajoutez des produits à votre inventaire.
          </p>
        </div>
        <div className="flex flex-col gap-2 sm:flex-row">
          <AddProductDialog />
          <Button onClick={handleDownloadPdf}>
            <FileText className="mr-2 h-4 w-4" />
            Exporter en PDF
          </Button>
        </div>
      </div>

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardContent className="p-4 sm:p-6">
            <div className="flex items-start gap-4">
              <div className="bg-primary/10 text-primary p-3 rounded-lg">
                <Package className="h-6 w-6" />
              </div>
              <div className="flex-1">
                <p className="text-lg font-bold sm:text-xl">{totalStockQuantity}</p>
                <p className="text-sm text-muted-foreground">Stock total</p>
              </div>
            </div>
          </CardContent>
          <CardFooter className="px-4 pb-4 pt-0 sm:px-6">
            <div className="flex justify-between items-center w-full text-xs text-muted-foreground bg-muted/50 p-2 rounded-md">
              <span>Valeur du stock</span>
              <span className="font-semibold text-foreground">
                {totalStockValue.toLocaleString('fr-FR', { minimumFractionDigits: 3, maximumFractionDigits: 3 })} DT
              </span>
            </div>
          </CardFooter>
        </Card>
        
        <Card>
          <CardContent className="p-4 sm:p-6">
            <div className="flex items-start gap-4">
              <div className="bg-destructive/10 text-destructive p-3 rounded-lg">
                <PackageX className="h-6 w-6" />
              </div>
              <div className="flex-1">
                <p className="text-lg font-bold sm:text-xl">{damagedStockQuantity}</p>
                <p className="text-sm text-muted-foreground">Stock endommagé</p>
              </div>
            </div>
          </CardContent>
          <CardFooter className="px-4 pb-4 pt-0 sm:px-6">
            <div className="flex justify-between items-center w-full text-xs text-muted-foreground bg-muted/50 p-2 rounded-md">
              <span>Valeur du stock endommagé</span>
              <span className="font-semibold text-foreground">
                {damagedStockValue.toLocaleString('fr-FR', { minimumFractionDigits: 3, maximumFractionDigits: 3 })} DT
              </span>
            </div>
          </CardFooter>
        </Card>

        <Card className="bg-sidebar-gradient text-primary-foreground">
            <CardContent className="p-6 flex flex-col justify-center items-center h-full text-center">
                <p className="text-sm text-primary-foreground/80">Revenu estimé</p>
                <p className="text-lg font-bold sm:text-xl mt-1">
                    {estimatedRevenue.toLocaleString('fr-FR', { minimumFractionDigits: 3, maximumFractionDigits: 3 })} DT
                </p>
            </CardContent>
        </Card>
      </div>

      <DataTable data={products} columns={columns} />

      {productsToPrint && (
        <div style={{ position: 'absolute', left: '-9999px', top: 'auto' }}>
            <StockPDF ref={pdfRef} products={productsToPrint} companyName="ALCHIMIE PHARMA" />
        </div>
      )}
    </div>
  );
}
