
'use client';

import React, { forwardRef } from 'react';
import { Product } from '@/types';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';

interface StockPDFProps {
  products: Product[];
  companyName: string;
}

export const StockPDF = forwardRef<HTMLDivElement, StockPDFProps>(({ products, companyName }, ref) => {
  if (!products) return null;

  return (
    <div ref={ref} className="p-10 bg-white text-black font-sans text-sm w-[210mm] min-h-[297mm] flex flex-col">
      <div className="pb-8 border-b">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-800">{companyName}</h1>
          <p className="text-xl text-gray-600 mt-1 uppercase">Rapport de Stock</p>
          <p className="text-gray-500">Généré le: {format(new Date(), 'd MMMM yyyy, HH:mm', { locale: fr })}</p>
        </div>
      </div>

      <table className="w-full mt-10">
        <thead>
          <tr className="bg-gray-100 text-left text-gray-600 uppercase text-xs">
            <th className="p-3 font-semibold">Produit</th>
            <th className="p-3 text-center font-semibold">Type</th>
            <th className="p-3 text-right font-semibold">Stock</th>
            <th className="p-3 text-right font-semibold">Prix Unitaire</th>
            <th className="p-3 text-right font-semibold">Valeur Totale</th>
          </tr>
        </thead>
        <tbody>
          {products.map((item: Product) => (
            <tr key={item.id} className="border-b border-gray-100">
              <td className="p-3">{item.name}</td>
              <td className="p-3 text-center">{item.type}</td>
              <td className="p-3 text-right">{item.stock}</td>
              <td className="p-3 text-right">{item.price.toFixed(3)} DT</td>
              <td className="p-3 text-right">{(item.stock * item.price).toFixed(3)} DT</td>
            </tr>
          ))}
        </tbody>
      </table>
        
      <div className="mt-auto pt-16 text-xs">
        <div className="border-t border-gray-300 pt-4 text-gray-600">
            <p className="font-bold text-gray-700">{companyName}</p>
            <p>9 rue hassan hosni abdel waheb , Mornag , Ben Arous , 2090</p>
            <p>Matricule fiscal: 1900119 G/A/M 000</p>
            <p>eliaura.tn@gmail.com</p>
        </div>
      </div>
    </div>
  );
});

StockPDF.displayName = 'StockPDF';
