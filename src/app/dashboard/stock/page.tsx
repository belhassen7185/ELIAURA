
'use client';
import { useStock } from '@/hooks/use-stock';
import { columns } from './components/columns';
import { DataTable } from './components/data-table';
import { Button } from '@/components/ui/button';
import { FileDown } from 'lucide-react';
import { exportToCsv } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';
import { AddProductDialog } from './components/add-product-dialog';
import { Skeleton } from '@/components/ui/skeleton';

export default function StockPage() {
  const { products, loading, updateProductField } = useStock();
  const { toast } = useToast();

  const handleExport = () => {
    exportToCsv(products, 'eliaura_stock_export.csv');
    toast({
      title: 'Exportation réussie',
      description: 'Vos données de stock ont été exportées en fichier CSV.',
    });
  };

  if (loading) {
    return (
        <div className="h-full flex-1 flex-col space-y-8 p-8 md:flex">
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
            <div className="space-y-4">
                <Skeleton className="h-12 w-full" />
                <Skeleton className="h-64 w-full" />
            </div>
        </div>
    );
  }

  return (
    <div className="h-full flex-1 flex-col space-y-8 md:flex">
      <div className="flex items-center justify-between space-y-2">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Gestion des stocks</h2>
          <p className="text-muted-foreground">
            Consultez, modifiez et ajoutez des produits à votre inventaire.
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <AddProductDialog />
          <Button onClick={handleExport}>
            <FileDown className="mr-2 h-4 w-4" />
            Exporter les données
          </Button>
        </div>
      </div>
      <DataTable data={products} columns={columns} updateProductField={updateProductField} />
    </div>
  );
}
