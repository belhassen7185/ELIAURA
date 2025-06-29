
"use client";

import { createContext, useState, ReactNode } from "react";
import { Product, Sale, ProductStockDetails, Transfer, DestinationType, Invoice, Transaction, InvoiceStatus, DocType } from "@/types";
import { initialProducts, initialSales, initialTransfers, initialInvoices } from "@/lib/data";

interface StockContextType {
  products: Product[];
  sales: Sale[];
  transfers: Transfer[];
  invoices: Invoice[];
  transactions: Transaction[];
  addInvoice: (invoiceData: Omit<Invoice, 'id' | 'invoiceNumber' | 'status'>) => void;
  updateInvoiceStatus: (invoiceId: string, status: InvoiceStatus) => void;
  addTransaction: (description: string, amount: number, type: 'deposit' | 'expense') => void;
  updateStock: (productId: string, newStock: number) => void;
  recordSale: (productId: string, quantity: number, soldBy: string) => boolean;
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
  addProduct: (product: { name: string; type: string; stock: number; price: number; dateAdded: Date; image?: string; }) => void;
  deleteProduct: (productId: string) => void;
  getProductStockDetails: (productId: string) => ProductStockDetails;
  createTransfer: (data: { productId: string, quantity: number, destinationType: DestinationType, destinationName: string }) => boolean;
  completeTransfer: (transferId: string, quantity: number) => boolean;
  returnTransfer: (transferId: string, quantity: number, reason: 'Retourné' | 'Endommagé') => void;
  correctDepotStock: (productId: string, newQuantity: number) => void;
}

export const StockContext = createContext<StockContextType | undefined>(
  undefined
);

export const StockProvider = ({ children }: { children: ReactNode }) => {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [sales, setSales] = useState<Sale[]>(initialSales);
  const [transfers, setTransfers] = useState<Transfer[]>(initialTransfers);
  const [invoices, setInvoices] = useState<Invoice[]>(initialInvoices);
  const [transactions, setTransactions] = useState<Transaction[]>([]);

  const addTransaction = (description: string, amount: number, type: 'deposit' | 'expense') => {
    const newTransaction: Transaction = {
      id: `txn_${Date.now()}`,
      description,
      amount,
      date: new Date().toISOString(),
      type,
    };
    setTransactions(prev => [newTransaction, ...prev].sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime()));
  };
  
  const updateInvoiceStatus = (invoiceId: string, status: InvoiceStatus) => {
    let invoiceToUpdate: Invoice | undefined;
    const currentInvoice = invoices.find(inv => inv.id === invoiceId);

    setInvoices(prev => prev.map(inv => {
        if (inv.id === invoiceId) {
            const updatedInvoice = { ...inv, status };
            invoiceToUpdate = updatedInvoice;
            return updatedInvoice;
        }
        return inv;
    }));

    if (invoiceToUpdate?.docType === 'Facture' && status === 'Payée') {
        // Prevent adding revenue if it was already paid.
        if (currentInvoice?.status !== 'Payée') {
             addTransaction(`Paiement Facture #${invoiceToUpdate.invoiceNumber}`, invoiceToUpdate.total, 'deposit');
        }
    }
  };

  const addInvoice = (invoiceData: Omit<Invoice, 'id' | 'invoiceNumber' | 'status'>) => {
    let prefix = 'FVE';
    if (invoiceData.docType === 'Devis') {
      prefix = 'DEV';
    } else if (invoiceData.docType === 'Bon de livraison') {
      prefix = 'BL';
    }

    const newInvoice: Invoice = {
      ...invoiceData,
      id: `${prefix.toLowerCase()}_${Date.now()}`,
      invoiceNumber: `${prefix}-${String(Date.now()).slice(-6)}`,
      status: 'En attente',
    };
    setInvoices(prev => [newInvoice, ...prev]);
  };

  const updateStock = (productId: string, newStock: number) => {
    setProducts((prevProducts) =>
      prevProducts.map((p) => {
        if (p.id === productId) {
          const stockDiff = newStock - p.stock;
          return { 
            ...p, 
            stock: newStock,
            depotStock: p.depotStock + stockDiff
          };
        }
        return p;
      })
    );
  };

  const getProductStockDetails = (productId: string): ProductStockDetails => {
    const product = products.find(p => p.id === productId);

    const defectiveStock = transfers
      .filter(t => t.productId === productId && t.status === 'Endommagé')
      .reduce((sum, t) => sum + t.quantity, 0);

    if (product) {
      return {
        depotStock: product.depotStock,
        posStock: product.posStock,
        deliveryStock: product.deliveryStock,
        defectiveStock,
      };
    }
    return { depotStock: 0, posStock: 0, deliveryStock: 0, defectiveStock: 0 };
  }

  const recordSale = (productId: string, quantity: number, soldBy: string) => {
    const product = products.find((p) => p.id === productId);
    if (!product || product.stock < quantity) {
      return false; // Sale failed
    }

    setProducts((prevProducts) =>
      prevProducts.map((p) =>
        p.id === productId ? { ...p, stock: p.stock - quantity, depotStock: p.depotStock - quantity } : p
      )
    );

    const newSale: Sale = {
      id: `sale_${Date.now()}`,
      productName: product.name,
      quantity,
      totalPrice: product.price * quantity,
      date: new Date().toISOString(),
      soldBy,
    };
    setSales((prevSales) => [newSale, ...prevSales]);
    return true; // Sale successful
  };
  
  const addProduct = (productData: { name: string; type: string; stock: number; price: number; dateAdded: Date; image?: string; }) => {
    const newProduct: Product = {
      id: `prod_${Date.now()}`,
      name: productData.name,
      type: productData.type,
      stock: Number(productData.stock),
      price: Number(productData.price),
      dateAdded: productData.dateAdded.toISOString(),
      image: productData.image || `https://placehold.co/100x100.png`,
      "data-ai-hint": productData.name.toLowerCase().split(' ').slice(0,2).join(' '),
      depotStock: Number(productData.stock),
      posStock: 0,
      deliveryStock: 0,
    };
    setProducts((prev) => [newProduct, ...prev]);
  };

  const deleteProduct = (productId: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== productId));
  };

  const createTransfer = (data: { productId: string, quantity: number, destinationType: DestinationType, destinationName: string }) => {
    const product = products.find((p) => p.id === data.productId);
    if (!product || product.depotStock < data.quantity) {
      return false; // Not enough stock in depot
    }
    
    setProducts((prev) =>
      prev.map((p) =>
        p.id === data.productId
          ? {
              ...p,
              depotStock: p.depotStock - data.quantity,
              deliveryStock: p.deliveryStock + data.quantity,
            }
          : p
      )
    );

    const newTransfer: Transfer = {
      id: `transfer_${Date.now()}`,
      productId: data.productId,
      productName: product.name,
      quantity: data.quantity,
      destinationType: data.destinationType,
      destinationName: data.destinationName,
      date: new Date().toISOString(),
      status: 'En attente',
    };
    setTransfers((prev) => [newTransfer, ...prev].sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime()));
    return true;
  };

  const completeTransfer = (transferId: string, quantity: number) => {
    const transferIndex = transfers.findIndex((t) => t.id === transferId);
    if (transferIndex === -1) return false;

    const transfer = transfers[transferIndex];
    if (!transfer || transfer.status !== 'En attente' || quantity <= 0 || quantity > transfer.quantity) return false;

    const product = products.find((p) => p.id === transfer.productId);
    if (!product) return false;
    
    if (transfer.destinationType === 'Société de Livraison') {
      // It's a final sale, so update stock and record sale
      setProducts((prev) =>
        prev.map((p) => {
          if (p.id === transfer.productId) {
            return { 
              ...p,
              stock: p.stock - quantity,
              deliveryStock: p.deliveryStock - quantity
            };
          }
          return p;
        })
      );
      
      const newSale: Sale = {
        id: `sale_${Date.now()}`,
        productName: transfer.productName,
        quantity: quantity,
        totalPrice: product.price * quantity,
        date: new Date().toISOString(),
        soldBy: transfer.destinationName,
      };
      setSales((prevSales) => [newSale, ...prevSales]);
    } else if (transfer.destinationType === 'Point de Vente') {
        // It's an internal stock movement, no sale is recorded
        setProducts(prev => prev.map(p => {
            if (p.id === transfer.productId) {
                return {
                    ...p,
                    deliveryStock: p.deliveryStock - quantity,
                    posStock: p.posStock + quantity,
                };
            }
            return p;
        }));
    }
    
    // For all transfers, update the transfer list
    setTransfers(prev => {
      const remainingQuantity = transfer.quantity - quantity;
      const newTransfers = [...prev];

      const completedTransfer: Transfer = {
        ...transfer,
        id: `transfer_comp_${Date.now()}`,
        quantity,
        status: 'Livré',
        date: new Date().toISOString(),
      };
      
      if (remainingQuantity > 0) {
        newTransfers[transferIndex] = {...newTransfers[transferIndex], quantity: remainingQuantity};
      } else {
        newTransfers.splice(transferIndex, 1);
      }
      
      newTransfers.push(completedTransfer);

      return newTransfers.sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    });
    return true;
  };
  
  const returnTransfer = (transferId: string, quantity: number, reason: 'Retourné' | 'Endommagé') => {
    const transferIndex = transfers.findIndex((t) => t.id === transferId);
    if (transferIndex === -1) return;

    const transfer = transfers[transferIndex];
    if (!transfer || transfer.status !== 'En attente' || quantity <= 0 || quantity > transfer.quantity) return;
    
    setProducts((prev) =>
      prev.map((p) => {
        if (p.id === transfer.productId) {
           const newP = { ...p };
           newP.deliveryStock -= quantity; // Always remove from delivery stock

          if (reason === 'Retourné') {
             newP.depotStock += quantity;
          } else { // Endommagé
            newP.stock -= quantity;
          }
          return newP;
        }
        return p;
      })
    );

    setTransfers(prev => {
      const remainingQuantity = transfer.quantity - quantity;
      const newTransfers = [...prev];
      
      const returnedTransfer: Transfer = {
        ...transfer,
        id: `transfer_ret_${Date.now()}`,
        quantity,
        status: reason,
        date: new Date().toISOString(),
      };

      if (remainingQuantity > 0) {
        newTransfers[transferIndex] = {...newTransfers[transferIndex], quantity: remainingQuantity};
      } else {
        newTransfers.splice(transferIndex, 1);
      }
      
      newTransfers.push(returnedTransfer);

      return newTransfers.sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime());
    });
  };
  
  const correctDepotStock = (productId: string, newQuantity: number) => {
    setProducts(prev => prev.map(p => {
      if (p.id === productId) {
        const diff = newQuantity - p.depotStock;
        return {
          ...p,
          depotStock: newQuantity,
          stock: p.stock + diff
        };
      }
      return p;
    }));
  };

  return (
    <StockContext.Provider value={{ 
      products, 
      sales, 
      transfers,
      invoices,
      transactions,
      addInvoice,
      updateInvoiceStatus,
      addTransaction,
      updateStock, 
      recordSale,
      setProducts, 
      addProduct, 
      deleteProduct, 
      getProductStockDetails,
      createTransfer,
      completeTransfer,
      returnTransfer,
      correctDepotStock
    }}>
      {children}
    </StockContext.Provider>
  );
};
