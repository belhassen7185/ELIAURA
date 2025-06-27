
'use client';

import React, { forwardRef } from 'react';
import { Invoice, InvoiceItem } from '@/types';
import { format } from 'date-fns';
import { fr } from 'date-fns/locale';
import { Logo } from '@/components/logo';

interface InvoicePDFProps {
  invoice: Invoice;
}

export const InvoicePDF = forwardRef<HTMLDivElement, InvoicePDFProps>(({ invoice }, ref) => {
  if (!invoice) return null;

  return (
    <div ref={ref} className="p-10 bg-white text-black font-sans text-sm w-[210mm] min-h-[297mm]">
      <div className="flex justify-between items-start pb-8 border-b">
        <div>
          <Logo />
          <div className="text-gray-600 mt-2">
            <p>StockSync Inc.</p>
            <p>123 Rue de l'Inventaire, Tunis, Tunisie</p>
            <p>contact@stocksync.com</p>
          </div>
        </div>
        <div className="text-right">
          <h1 className="text-3xl font-bold uppercase text-gray-800">{invoice.docType}</h1>
          <p className="mt-1">
            <span className="font-semibold">N°:</span> {invoice.invoiceNumber}
          </p>
        </div>
      </div>

      <div className="flex justify-between mt-8">
        <div>
          <p className="font-semibold text-gray-700">FACTURÉ À</p>
          <p className="font-bold">{invoice.clientName}</p>
          <p>{invoice.clientAddress}</p>
        </div>
        <div className="text-right">
          <p>
            <span className="font-semibold text-gray-700">{invoice.docType === 'Facture' ? "Date de facturation" : "Date du devis"} :</span>{' '}
            {format(new Date(invoice.invoiceDate), 'd MMMM yyyy', { locale: fr })}
          </p>
          <p>
            <span className="font-semibold text-gray-700">Date d'échéance :</span>{' '}
            {format(new Date(invoice.dueDate), 'd MMMM yyyy', { locale: fr })}
          </p>
        </div>
      </div>

      <table className="w-full mt-10">
        <thead>
          <tr className="bg-gray-100 text-left text-gray-600 uppercase text-xs">
            <th className="p-3 font-semibold">Description</th>
            <th className="p-3 text-center font-semibold">Qté</th>
            <th className="p-3 text-right font-semibold">Prix Unitaire</th>
            <th className="p-3 text-right font-semibold">Total</th>
          </tr>
        </thead>
        <tbody>
          {invoice.items.map((item: InvoiceItem) => (
            <tr key={item.id} className="border-b border-gray-100">
              <td className="p-3">{item.productName}</td>
              <td className="p-3 text-center">{item.quantity}</td>
              <td className="p-3 text-right">{item.unitPrice.toFixed(2)} DT</td>
              <td className="p-3 text-right">{item.total.toFixed(2)} DT</td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="flex justify-end mt-8">
        <div className="w-2/5">
          <div className="flex justify-between text-gray-700">
            <p>Sous-total</p>
            <p>{invoice.subtotal.toFixed(2)} DT</p>
          </div>
          <div className="flex justify-between text-gray-700 mt-2">
            <p>TVA (19%)</p>
            <p>{invoice.vat.toFixed(2)} DT</p>
          </div>
          <div className="border-t border-gray-300 my-2"></div>
          <div className="flex justify-between font-bold text-lg">
            <p>Total</p>
            <p>{invoice.total.toFixed(2)} DT</p>
          </div>
        </div>
      </div>

      <div className="mt-16 text-xs text-gray-500 text-center">
        <p>Merci pour votre confiance.</p>
        <p>
          En cas de question concernant ce document, veuillez nous contacter à l'adresse support@stocksync.com.
        </p>
      </div>
    </div>
  );
});

InvoicePDF.displayName = 'InvoicePDF';
