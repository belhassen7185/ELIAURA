'use client';

import { ColumnDef } from '@tanstack/react-table';
import { Product } from '@/types';
import { ArrowUpDown } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import React from 'react';

const EditableCell = ({
  getValue,
  row: { index },
  column: { id },
  table,
}: {
  getValue: any;
  row: { index: number };
  column: { id: string };
  table: any;
}) => {
  const initialValue = getValue();
  const [value, setValue] = React.useState(initialValue);

  const onBlur = () => {
    table.options.meta?.updateData(index, id, value);
  };
  
  React.useEffect(() => {
    setValue(initialValue);
  }, [initialValue]);

  return (
    <Input
      value={value as string}
      onChange={(e) => setValue(e.target.value)}
      onBlur={onBlur}
      className="w-24 border-none shadow-none focus-visible:ring-1 focus-visible:ring-ring"
      type={id === 'price' ? 'number' : 'text'}
    />
  );
};


export const columns = (setProducts: React.Dispatch<React.SetStateAction<Product[]>>): ColumnDef<Product>[] => [
  {
    accessorKey: 'name',
    header: 'Nom du produit',
  },
  {
    accessorKey: 'sku',
    header: 'SKU',
  },
  {
    accessorKey: 'category',
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === 'asc')}
        >
          Catégorie
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      );
    },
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
    cell: EditableCell,
    meta: {
      type: 'number',
    },
  },
  {
    accessorKey: 'location',
    header: 'Emplacement',
  },
];
