
'use client';

import { ColumnDef } from '@tanstack/react-table';
import { Product } from '@/types';
import { ArrowUpDown, MoreHorizontal, Trash2 } from 'lucide-react';
import { Button, buttonVariants } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import React from 'react';
import Image from 'next/image';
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
  AlertDialogTrigger,
} from '@/components/ui/alert-dialog';
import { useStock } from '@/hooks/use-stock';
import { useToast } from '@/hooks/use-toast';

const EditableCell = ({
  getValue,
  row,
  column: { id },
  table,
}: {
  getValue: any;
  row: any;
  column: { id: string };
  table: any;
}) => {
  const initialValue = getValue();
  const [value, setValue] = React.useState(initialValue);

  const onBlur = () => {
    if (value !== initialValue) {
      table.options.meta?.updateProductField(row.original.id, id, value);
    }
  };
  
  React.useEffect(() => {
    setValue(initialValue);
  }, [initialValue]);

  return (
    <Input
      value={value as string}
      onChange={(e) => setValue(e.target.value)}
      onBlur={onBlur}
      className="w-full border-none shadow-none focus-visible:ring-1 focus-visible:ring-ring"
      type={id === 'price' || id === 'stock' ? 'number' : 'text'}
    />
  );
};

const ActionsCell = ({ row }: { row: { original: Product } }) => {
    const product = row.original;
    const { deleteProduct } = useStock();
    const { toast } = useToast();

    const handleDelete = async () => {
      await deleteProduct(product.id);
      toast({
        title: "Produit supprimé",
        description: `Le produit "${product.name}" a été supprimé avec succès.`,
      });
    };

    return (
        <AlertDialog>
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <Button variant="ghost" className="h-8 w-8 p-0">
                <span className="sr-only">Ouvrir le menu</span>
                <MoreHorizontal className="h-4 w-4" />
              </Button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end">
              <DropdownMenuLabel>Actions</DropdownMenuLabel>
              <DropdownMenuItem
                onClick={() => navigator.clipboard.writeText(product.id)}
              >
                Copier l'ID du produit
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <AlertDialogTrigger asChild>
                <DropdownMenuItem className="text-destructive focus:text-destructive focus:bg-destructive/10">
                  <Trash2 className="mr-2 h-4 w-4" />
                  Supprimer
                </DropdownMenuItem>
              </AlertDialogTrigger>
            </DropdownMenuContent>
          </DropdownMenu>
          <AlertDialogContent>
            <AlertDialogHeader>
              <AlertDialogTitle>Êtes-vous sûr(e) ?</AlertDialogTitle>
              <AlertDialogDescription>
                Cette action est irréversible. Le produit "{product.name}" sera définitivement supprimé.
              </AlertDialogDescription>
            </AlertDialogHeader>
            <AlertDialogFooter>
              <AlertDialogCancel>Annuler</AlertDialogCancel>
              <AlertDialogAction
                onClick={handleDelete}
                className={buttonVariants({ variant: "destructive" })}
              >
                Supprimer
              </AlertDialogAction>
            </AlertDialogFooter>
          </AlertDialogContent>
        </AlertDialog>
    );
}

export const columns: ColumnDef<Product>[] = [
  {
    accessorKey: 'image',
    header: 'Image',
    cell: ({ row }) => {
      const product = row.original;
      return (
        <div className="w-12 h-12 relative rounded-md overflow-hidden">
          <Image
            src={product.image}
            alt={product.name}
            fill
            className="object-cover"
            sizes="48px"
          />
        </div>
      );
    },
    enableSorting: false,
  },
  {
    accessorKey: 'name',
    header: 'Nom du produit',
    cell: EditableCell,
  },
   {
    accessorKey: 'type',
    header: 'Type',
    cell: EditableCell,
  },
  {
    accessorKey: 'stock',
    header: ({ column }) => (
       <div className="text-right">
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
        >
          Stock
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      </div>
    ),
    cell: EditableCell,
    meta: {
      type: 'number',
    },
  },
  {
    accessorKey: 'price',
    header: () => <div className="text-right">Prix</div>,
    cell: ({ row }) => {
      const price = parseFloat(row.getValue('price'));
      const formatted = `${price.toLocaleString('fr-FR', { minimumFractionDigits: 3, maximumFractionDigits: 3 })} DT`;
 
      return <div className="text-right font-medium">{formatted}</div>;
    },
  },
  {
    accessorKey: 'dateAdded',
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
        >
          Date d'ajout
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
    cell: ({ row }) => {
        const date = new Date(row.getValue('dateAdded'))
        const formatted = new Intl.DateTimeFormat('fr-FR').format(date)
        return <div className="font-medium">{formatted}</div>
    }
  },
  {
    id: 'actions',
    cell: ({ row }) => <div className="flex justify-end"><ActionsCell row={row} /></div>
  },
];
