
'use client';

import React, { forwardRef } from 'react';
import { Invoice, InvoiceItem } from '@/types';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import { numberToWordsFr } from '@/lib/number-to-words';

interface InvoicePDFProps {
  invoice: Invoice;
}

export const InvoicePDF = forwardRef<HTMLDivElement, InvoicePDFProps>(({ invoice }, ref) => {
  if (!invoice) return null;

  const showFreeQuantityColumn = invoice.items.some(item => item.freeQuantity && item.freeQuantity > 0);
  const showDiscountColumn = invoice.items.some(item => item.discount && item.discount > 0);

  return (
    <div ref={ref} className="p-10 bg-white text-black font-sans text-sm w-[210mm] min-h-[297mm] flex flex-col">
      <div className="pb-8 border-b">
        <div className="text-center">
          <h1 className="text-3xl font-bold text-gray-800">ALCHIMIE PHARMA</h1>
          <p className="text-xl text-gray-600 mt-1 uppercase">{invoice.docType}</p>
          <p className="text-gray-500">N° {invoice.invoiceNumber}</p>
        </div>
      </div>

      <div className="flex justify-between mt-8">
        <div>
          <p className="font-semibold text-gray-700">FACTURÉ À</p>
          <p className="font-bold">{invoice.clientName}</p>
          {invoice.clientAddress && <p className="text-gray-600">{invoice.clientAddress}</p>}
          {invoice.clientTVA && <p className="text-gray-600">N° TVA: {invoice.clientTVA}</p>}
        </div>
        <div className="text-right">
          <p>
            <span className="font-semibold text-gray-700">Date :</span>{' '}
            {format(new Date(invoice.invoiceDate), 'd MMMM yyyy', { locale: fr })}
          </p>
        </div>
      </div>

      <table className="w-full mt-10">
        <thead>
          <tr className="bg-gray-100 text-left text-gray-600 uppercase text-xs">
            <th className="p-3 text-center font-semibold">Qté</th>
            <th className="p-3 font-semibold">Description</th>
            {showFreeQuantityColumn && <th className="p-3 text-center font-semibold">Gratuit</th>}
            <th className="p-3 text-right font-semibold">Prix Unitaire</th>
            {showDiscountColumn && <th className="p-3 text-center font-semibold">Remise (%)</th>}
            <th className="p-3 text-right font-semibold">Total</th>
          </tr>
        </thead>
        <tbody>
          {invoice.items.map((item: InvoiceItem) => (
            <tr key={item.id} className="border-b border-gray-100">
              <td className="p-3 text-center">{item.quantity}</td>
              <td className="p-3">{item.productName}</td>
              {showFreeQuantityColumn && <td className="p-3 text-center">{item.freeQuantity || 0}</td>}
              <td className="p-3 text-right">{item.unitPrice.toFixed(3)} DT</td>
              {showDiscountColumn && <td className="p-3 text-center">{item.discount || 0}%</td>}
              <td className="p-3 text-right">{item.total.toFixed(3)} DT</td>
            </tr>
          ))}
        </tbody>
      </table>
        
      <>
        <div className="flex justify-end mt-8">
            <div className="w-2/5">
            <div className="flex justify-between text-gray-700">
                <p>Sous-total HT</p>
                <p>{invoice.subtotal.toFixed(3)} DT</p>
            </div>
             {invoice.totalDiscount > 0 && (
                <div className="flex justify-between text-gray-700 mt-2">
                    <p>Remise totale</p>
                    <p>-{invoice.totalDiscount.toFixed(3)} DT</p>
                </div>
             )}
            <div className="flex justify-between text-gray-700 mt-2">
                <p>TOTAL TVA (19%)</p>
                <p>{invoice.vat.toFixed(3)} DT</p>
            </div>
            {invoice.docType === 'Facture' && typeof invoice.stampDuty === 'number' && (
                <div className="flex justify-between text-gray-700 mt-2">
                    <p>Droit de timbre</p>
                    <p>{invoice.stampDuty.toFixed(3)} DT</p>
                </div>
            )}
            <div className="border-t border-gray-300 my-2"></div>
            <div className="flex justify-between font-bold text-lg">
                <p>Total TTC</p>
                <p>{invoice.total.toFixed(3)} DT</p>
            </div>
            </div>
        </div>

        <div className="mt-8">
            <p>Arrête la présente {invoice.docType.toLowerCase()} à la somme de :</p>
            <p className="font-semibold mt-1">{numberToWordsFr(invoice.total)}.</p>
        </div>
      </>

      <div className="mt-auto pt-16 text-xs">
        <div className="border-t border-gray-300 pt-4 text-gray-600">
            <p className="font-bold text-gray-700">ALCHIMIE PHARMA</p>
            <p>9 rue hassan hosni abdel waheb , Mornag , Ben Arous , 2090</p>
            <p>Matricule fiscal: 1900119 G/A/M 000</p>
            <p>eliaura.tn@gmail.com</p>
        </div>
        <div className="mt-8 text-center text-gray-500">
            <p>Merci pour votre confiance.</p>
        </div>
      </div>
    </div>
  );
});

InvoicePDF.displayName = 'InvoicePDF';
