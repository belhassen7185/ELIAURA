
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
      title: 'Export Successful',
      description: 'Your stock data has been exported as a CSV file.',
    });
  };

  return (
    <div className="h-full flex-1 flex-col space-y-8 p-2 md:p-8 md:flex">
      <div className="flex items-center justify-between space-y-2">
        <div>
          <h2 className="text-2xl font-bold tracking-tight">Stock Management</h2>
          <p className="text-muted-foreground">
            View and manage your product inventory. Click on stock or price values to edit.
          </p>
        </div>
        <div className="flex items-center space-x-2">
          <Button onClick={handleExport}>
            <FileDown className="mr-2 h-4 w-4" />
            Export Data
          </Button>
        </div>
      </div>
      <DataTable data={products} columns={columns(setProducts)} />
    </div>
  );
}
