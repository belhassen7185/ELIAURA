
'use client';
import { useStock } from '@/hooks/use-stock';
import { columns } from './components/columns';
import { DataTable } from './components/data-table';
import { Button } from '@/components/ui/button';
import { FileDown } from 'lucide-react';
import { exportToCsv } from '@/lib/utils';
import { useToast } from '@/hooks/use-toast';

export default function StockPage() {
  const { products, setProducts } = useStock();
  const { toast } = useToast();

  const handleExport = () => {
    exportToCsv(products, 'stocksync_stock_export.csv');
    toast({
      title: 'Exportation réussie',
      description: 'Vos données de stock ont été exportées en fichier CSV.',
    });
  };

  return (
    <div className="h-full flex-1 flex-col space-y-8 p-2 md:p-8 md:flex">
      <div className="flex items-center justify-between space-y-2">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Gestion des stocks</h2>
          <p className="text-muted-foreground">
            Consultez et gérez votre inventaire de produits. Cliquez sur les valeurs de stock ou de prix pour les modifier.
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button onClick={handleExport}>
            <FileDown className="mr-2 h-4 w-4" />
            Exporter les données
          </Button>
        </div>
      </div>
      <DataTable data={products} columns={columns(setProducts)} />
    </div>
  );
}
