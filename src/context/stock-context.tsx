
"use client";

import { createContext, useState, ReactNode, useEffect, useCallback } from "react";
import { db } from "@/lib/firebase";
import {
  collection,
  doc,
  updateDoc,
  addDoc,
  deleteDoc,
  writeBatch,
  query,
  limit,
  getDocs,
  Timestamp,
  getDoc,
  collectionGroup,
  where,
  orderBy,
} from "firebase/firestore";
import { Product, Sale, ProductStockDetails, Transfer, DestinationType, Invoice, Transaction, InvoiceStatus, DocType, User } from "@/types";
import { initialProducts, initialSales, initialTransfers, initialInvoices } from "@/lib/data";
import { useAuth } from "@/hooks/use-auth";

interface StockContextType {
  products: Product[];
  sales: Sale[];
  transfers: Transfer[];
  invoices: Invoice[];
  transactions: Transaction[];
  loading: boolean;
  addInvoice: (invoiceData: Omit<Invoice, 'id' | 'invoiceNumber' | 'status'>) => Promise<void>;
  updateInvoice: (invoiceId: string, invoiceData: Omit<Invoice, 'id'>) => Promise<void>;
  updateInvoiceStatus: (invoiceId: string, status: InvoiceStatus) => Promise<void>;
  deleteInvoice: (invoiceId: string) => Promise<void>;
  addTransaction: (description: string, amount: number, type: 'deposit' | 'expense') => Promise<void>;
  updateStock: (productId: string, newStock: number) => Promise<void>;
  recordSale: (productId: string, quantity: number, soldBy: string) => Promise<boolean>;
  addProduct: (product: { name: string; type: string; stock: number; price: number; dateAdded: Date; image?: string; }) => Promise<void>;
  updateProduct: (productId: string, productData: { name: string; type: string; stock: number; price: number; dateAdded: Date; image?: string; }) => Promise<void>;
  deleteInvoice: (invoiceId: string) => Promise<void>;
  updateProductField: (productId: string, field: string, value: any) => Promise<void>;
  getProductStockDetails: (productId: string) => ProductStockDetails;
  createTransfer: (data: { productId: string, quantity: number, destinationType: DestinationType, destinationName: string, unitPrice: number }) => Promise<boolean>;
  completeTransfer: (transferId: string, quantity: number) => Promise<boolean>;
  returnTransfer: (transferId: string, quantity: number, reason: 'Retourné' | 'Endommagé') => Promise<void>;
  correctDepotStock: (productId: string, newQuantity: number) => Promise<void>;
  resetAllData: () => Promise<boolean>;
}

export const StockContext = createContext<StockContextType | undefined>(
  undefined
);

export const StockProvider = ({ children }: { children: ReactNode }) => {
  const { user, loading: authLoading } = useAuth();
  const [products, setProducts] = useState<Product[]>([]);
  const [sales, setSales] = useState<Sale[]>([]);
  const [transfers, setTransfers] = useState<Transfer[]>([]);
  const [invoices, setInvoices] = useState<Invoice[]>([]);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [loading, setLoading] = useState(true);

  const seedDatabase = useCallback(async (force = false) => {
    try {
      const productsQuery = query(collection(db, "products"), limit(1));
      const productsSnapshot = await getDocs(productsQuery);
      
      if (productsSnapshot.empty || force) {
        if (force) {
          // console.log("Forcing database seed...");
        } else {
          // console.log("Database is empty. Seeding with initial data...");
        }
        const batch = writeBatch(db);

        initialProducts.forEach(product => {
          const docRef = doc(db, "products", product.id);
          batch.set(docRef, { ...product, dateAdded: new Date(product.dateAdded) });
        });

        initialInvoices.forEach(invoice => {
          const docRef = doc(db, "invoices", invoice.id);
          batch.set(docRef, { ...invoice, invoiceDate: new Date(invoice.invoiceDate) });
        });
        
        initialSales.forEach(sale => {
          const docRef = doc(collection(db, "sales"));
          batch.set(docRef, { ...sale, date: new Date(sale.date) });
        });

        initialTransfers.forEach(transfer => {
          const docRef = doc(db, "transfers", transfer.id);
          batch.set(docRef, { ...transfer, date: new Date(transfer.date) });
        });

        await batch.commit();
        // console.log("Database seeded successfully.");
      }
    } catch (error) {
      console.error("Error seeding database:", error);
    }
  }, []);

  const fetchData = useCallback(async () => {
    setLoading(true);
    try {
        await seedDatabase();

        const collectionsToFetch = {
            products: setProducts,
            sales: setSales,
            transfers: setTransfers,
            invoices: setInvoices,
            transactions: setTransactions,
        };

        for (const [name, setter] of Object.entries(collectionsToFetch)) {
            const q = query(collection(db, name));
            const querySnapshot = await getDocs(q);
            const items = querySnapshot.docs.map((d) => {
                const data = d.data();
                const item = { id: d.id, ...data };
                for (const key in item) {
                    if (item[key] instanceof Timestamp) {
                        item[key] = (item[key] as Timestamp).toDate().toISOString();
                    }
                }
                return item;
            });

            const dateKey = ['date', 'dateAdded', 'invoiceDate'].find(key => items[0]?.[key]);
            if (dateKey) {
                items.sort((a, b) => new Date(b[dateKey]).getTime() - new Date(a[dateKey]).getTime());
            }
            setter(items as any);
        }
    } catch (error) {
        console.error("Error fetching initial data:", error);
         if ((error as any).code === 'permission-denied' || (error as any).code === 'unauthenticated') {
            console.error("Firebase permission error. Ensure you are logged in and your Firestore security rules are correctly set up (e.g., allow read, write: if request.auth != null;).");
         }
    } finally {
        setLoading(false);
    }
  }, [seedDatabase]);

  useEffect(() => {
    // This is a simplified auth check. In a real app, you'd have a proper auth flow.
    if (!authLoading) {
      if (user) {
        fetchData();
      } else {
        // Clear data if user logs out
        setProducts([]);
        setSales([]);
        setTransfers([]);
        setInvoices([]);
        setTransactions([]);
        setLoading(false);
      }
    }
  }, [user, authLoading, fetchData]);

  const addTransaction = async (description: string, amount: number, type: 'deposit' | 'expense') => {
    const newTransaction = {
      description,
      amount,
      type,
      date: new Date().toISOString(),
    };
    const docRef = await addDoc(collection(db, 'transactions'), {
        ...newTransaction,
        date: new Date(newTransaction.date)
    });
    setTransactions(prev => [{ ...newTransaction, id: docRef.id }, ...prev].sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime()));
  };
  
  const updateInvoiceStatus = async (invoiceId: string, status: InvoiceStatus) => {
    const invoiceRef = doc(db, "invoices", invoiceId);
    const invoiceDoc = invoices.find(inv => inv.id === invoiceId);
    
    await updateDoc(invoiceRef, { status });

    if (invoiceDoc?.docType === 'Facture' && status === 'Payée' && invoiceDoc.status !== 'Payée') {
      await addTransaction(`Paiement Facture #${invoiceDoc.invoiceNumber}`, invoiceDoc.total, 'deposit');
    }
    
    setInvoices(prev => prev.map(inv => inv.id === invoiceId ? { ...inv, status } : inv));
  };

  const addInvoice = async (invoiceData: Omit<Invoice, 'id' | 'invoiceNumber' | 'status'>) => {
    const { docType } = invoiceData;
    
    // Use a temporary query to the collection to calculate the next invoice number
    // to avoid race conditions with local state.
    const q = query(collection(db, "invoices"), where("docType", "==", docType), orderBy("invoiceNumber", "desc"), limit(1));
    const querySnapshot = await getDocs(q);
    
    let maxNum = 0;
    if (!querySnapshot.empty) {
        const lastInvoice = querySnapshot.docs[0].data();
        const numStr = lastInvoice.invoiceNumber.split('-').pop();
        if (numStr) {
            const num = parseInt(numStr, 10);
            if (!isNaN(num)) {
                maxNum = num;
            }
        }
    }
    
    const nextNumber = maxNum + 1;

    let prefix = 'FVE';
    if (docType === 'Devis') prefix = 'DEV';
    else if (docType === 'Bon de livraison') prefix = 'BL';
    
    const invoiceNumber = `${prefix}-${String(nextNumber).padStart(3, '0')}`;

    const newInvoice: Omit<Invoice, 'id'> = {
        ...invoiceData,
        invoiceNumber,
        status: 'En attente',
    };

    const docRef = await addDoc(collection(db, 'invoices'), {
      ...newInvoice,
      invoiceDate: new Date(newInvoice.invoiceDate),
    });

    const finalInvoice: Invoice = {
      ...newInvoice,
      id: docRef.id,
    };

    setInvoices(prev => [finalInvoice, ...prev].sort((a, b) => new Date(b.invoiceDate).getTime() - new Date(a.invoiceDate).getTime()));
  };

  const updateInvoice = async (invoiceId: string, invoiceData: Omit<Invoice, 'id'>) => {
    const invoiceRef = doc(db, "invoices", invoiceId);
    
    const updatedDataForDb = {
        ...invoiceData,
        invoiceDate: new Date(invoiceData.invoiceDate),
    };
    
    await updateDoc(invoiceRef, updatedDataForDb);
    
    setInvoices(prev => prev.map(inv => 
      inv.id === invoiceId 
        ? { ...invoiceData, id: invoiceId } 
        : inv
    ));
  };

  const deleteInvoice = async (invoiceId: string) => {
    await deleteDoc(doc(db, 'invoices', invoiceId));
    setInvoices(prev => prev.filter(inv => inv.id !== invoiceId));
  }

  const updateStock = async (productId: string, newStock: number) => {
    const productRef = doc(db, "products", productId);
    const product = products.find(p => p.id === productId);
    if (product) {
      const stockDiff = newStock - product.stock;
      const newDepotStock = product.depotStock + stockDiff;
      await updateDoc(productRef, { 
        stock: newStock,
        depotStock: newDepotStock
      });
      setProducts(prev => prev.map(p => p.id === productId ? {...p, stock: newStock, depotStock: newDepotStock} : p));
    }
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

  const recordSale = async (productId: string, quantity: number, soldBy: string) => {
    const product = products.find((p) => p.id === productId);
    if (!product || product.stock < quantity) return false;
    
    const newStock = product.stock - quantity;
    const newDepotStock = product.depotStock - quantity;

    const newSale = {
      productName: product.name,
      quantity,
      unitPrice: product.price,
      totalPrice: product.price * quantity,
      date: new Date().toISOString(),
      soldBy,
    };
    
    const batch = writeBatch(db);
    const productRef = doc(db, "products", productId);
    batch.update(productRef, {
      stock: newStock,
      depotStock: newDepotStock
    });
    const saleRef = doc(collection(db, 'sales'));
    batch.set(saleRef, { ...newSale, date: new Date(newSale.date) });
    await batch.commit();

    setProducts(prev => prev.map(p => p.id === productId ? {...p, stock: newStock, depotStock: newDepotStock} : p));
    setSales(prev => [{ ...newSale, id: saleRef.id }, ...prev]);
    return true;
  };
  
  const addProduct = async (productData: { name: string; type: string; stock: number; price: number; dateAdded: Date; image?: string; }) => {
    const { name, type, stock, price, dateAdded, image } = productData;
    const newProduct = {
      name,
      type,
      stock: Number(stock),
      price: Number(price),
      dateAdded: dateAdded.toISOString(),
      image: image || `https://placehold.co/100x100.png`,
      "data-ai-hint": name?.toLowerCase().split(' ').slice(0, 2).join(' ') || "product",
      depotStock: Number(stock),
      posStock: 0,
      deliveryStock: 0,
      defectiveStock: 0,
    };
    const docRef = await addDoc(collection(db, 'products'), {
      ...newProduct,
      dateAdded: new Date(newProduct.dateAdded),
    });
    setProducts(prev => [{ ...newProduct, id: docRef.id }, ...prev] as Product[]);
  };

  const updateProduct = async (productId: string, productData: { name: string; type: string; stock: number; price: number; dateAdded: Date; image?: string; }) => {
    const productRef = doc(db, "products", productId);
    const { name, type, stock, price, dateAdded, image } = productData;

    const currentProduct = products.find(p => p.id === productId);
    if (!currentProduct) return;
    
    const stockDiff = Number(stock) - currentProduct.stock;
    const depotStock = currentProduct.depotStock + stockDiff;

    const updatedData = {
      name,
      type,
      stock: Number(stock),
      price: Number(price),
      dateAdded: dateAdded.toISOString(),
      image: image || currentProduct.image,
      "data-ai-hint": name?.toLowerCase().split(' ').slice(0, 2).join(' ') || "product",
      depotStock,
    };

    await updateDoc(productRef, {
        ...updatedData,
        dateAdded: new Date(updatedData.dateAdded)
    });
    setProducts(prev => prev.map(p => p.id === productId ? { ...p, ...updatedData } : p));
  };

  const deleteProduct = async (productId: string) => {
    await deleteDoc(doc(db, "products", productId));
    setProducts(prev => prev.filter(p => p.id !== productId));
  };

  const updateProductField = async (productId: string, field: string, value: any) => {
    const productRef = doc(db, "products", productId);
    await updateDoc(productRef, { [field]: value });
    setProducts(prev => prev.map(p => p.id === productId ? {...p, [field]: value} : p));
  }

  const createTransfer = async (data: { productId: string, quantity: number, destinationType: DestinationType, destinationName: string, unitPrice: number }) => {
    const product = products.find((p) => p.id === data.productId);
    if (!product || product.depotStock < data.quantity) return false;

    const newDepotStock = product.depotStock - data.quantity;
    const newDeliveryStock = product.deliveryStock + data.quantity;
    
    const newTransfer = {
      productId: data.productId,
      productName: product.name,
      quantity: data.quantity,
      unitPrice: data.unitPrice,
      destinationType: data.destinationType,
      destinationName: data.destinationName,
      date: new Date().toISOString(),
      status: 'En attente' as TransferStatus,
    };

    const batch = writeBatch(db);
    const productRef = doc(db, "products", product.id);
    batch.update(productRef, {
      depotStock: newDepotStock,
      deliveryStock: newDeliveryStock,
    });
    const transferRef = doc(collection(db, 'transfers'));
    batch.set(transferRef, { ...newTransfer, date: new Date(newTransfer.date) });
    await batch.commit();

    setProducts(prev => prev.map(p => p.id === product.id ? {...p, depotStock: newDepotStock, deliveryStock: newDeliveryStock } : p));
    setTransfers(prev => [{...newTransfer, id: transferRef.id}, ...prev]);

    return true;
  };

  const completeTransfer = async (transferId: string, quantity: number) => {
    const transfer = transfers.find((t) => t.id === transferId);
    if (!transfer || transfer.status !== 'En attente' || quantity <= 0 || quantity > transfer.quantity) return false;
    const product = products.find((p) => p.id === transfer.productId);
    if (!product) return false;
    
    const batch = writeBatch(db);
    const productRef = doc(db, "products", product.id);
    
    let updatedProductState = {...product};
    let newSalesState = [...sales];

    if (transfer.destinationType === 'Vente en ligne') {
        const newStock = product.stock - quantity;
        const newDeliveryStock = product.deliveryStock - quantity;
        batch.update(productRef, {
            stock: newStock,
            deliveryStock: newDeliveryStock
        });
        updatedProductState = {...updatedProductState, stock: newStock, deliveryStock: newDeliveryStock};

        const saleRef = doc(collection(db, 'sales'));
        const newSale = {
            productName: transfer.productName,
            quantity: quantity,
            unitPrice: transfer.unitPrice,
            totalPrice: transfer.unitPrice * quantity,
            date: new Date(),
            soldBy: transfer.destinationName,
        };
        batch.set(saleRef, newSale);
        newSalesState = [{...newSale, id: saleRef.id, date: newSale.date.toISOString()}, ...sales];

    } else {
        const newStock = product.stock - quantity;
        const newDeliveryStock = product.deliveryStock - quantity;
        const newPosStock = product.posStock + quantity;
        batch.update(productRef, {
            stock: newStock,
            deliveryStock: newDeliveryStock,
            posStock: newPosStock,
        });
        updatedProductState = {...updatedProductState, stock: newStock, deliveryStock: newDeliveryStock, posStock: newPosStock};
    }
    setProducts(prev => prev.map(p => p.id === product.id ? updatedProductState : p));
    if (newSalesState.length > sales.length) {
      setSales(newSalesState);
    }
    
    const remainingQuantity = transfer.quantity - quantity;
    const transferRef = doc(db, "transfers", transferId);
    if (remainingQuantity > 0) {
        batch.update(transferRef, { quantity: remainingQuantity });
    } else {
        batch.delete(transferRef);
    }
    
    const completedTransferRef = doc(collection(db, 'transfers'));
    const completedTransfer = { ...transfer, id: completedTransferRef.id, quantity, status: 'Livré' as TransferStatus, date: new Date() };
    batch.set(completedTransferRef, completedTransfer);
    await batch.commit();

    setTransfers(prev => [
      ...prev.filter(t => t.id !== transferId), 
      {...completedTransfer, date: completedTransfer.date.toISOString()}
    ].sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime()));


    return true;
  };
  
  const returnTransfer = async (transferId: string, quantity: number, reason: 'Retourné' | 'Endommagé') => {
    const transfer = transfers.find((t) => t.id === transferId);
    if (!transfer || transfer.status !== 'En attente' || quantity <= 0 || quantity > transfer.quantity) return;
    const product = products.find((p) => p.id === transfer.productId);
    if(!product) return;

    const batch = writeBatch(db);
    const productRef = doc(db, "products", product.id);

    const updateData: any = { deliveryStock: product.deliveryStock - quantity };
    let updatedProductState = {...product, deliveryStock: product.deliveryStock - quantity};

    if (reason === 'Retourné') {
        updateData.depotStock = product.depotStock + quantity;
        updatedProductState.depotStock += quantity;
    } else {
        updateData.stock = product.stock - quantity;
        updatedProductState.stock -= quantity;
    }
    batch.update(productRef, updateData);
    
    const remainingQuantity = transfer.quantity - quantity;
    const transferRef = doc(db, "transfers", transferId);
    if (remainingQuantity > 0) {
        batch.update(transferRef, { quantity: remainingQuantity });
    } else {
        batch.delete(transferRef);
    }
    
    const returnedTransferRef = doc(collection(db, 'transfers'));
    const returnedTransfer = { ...transfer, id: returnedTransferRef.id, quantity, status: reason, date: new Date() };
    batch.set(returnedTransferRef, returnedTransfer);
    await batch.commit();

    setProducts(prev => prev.map(p => p.id === product.id ? updatedProductState : p));
    setTransfers(prev => [
      ...prev.filter(t => t.id !== transferId), 
      {...returnedTransfer, date: returnedTransfer.date.toISOString()}
    ].sort((a,b) => new Date(b.date).getTime() - new Date(a.date).getTime()));
  };
  
  const correctDepotStock = async (productId: string, newQuantity: number) => {
    const product = products.find(p => p.id === productId);
    if (!product || isNaN(newQuantity) || newQuantity < 0) return;
    const diff = newQuantity - product.depotStock;
    const newTotalStock = product.stock + diff;
    const productRef = doc(db, "products", productId);
    await updateDoc(productRef, {
      depotStock: newQuantity,
      stock: newTotalStock
    });
    setProducts(prev => prev.map(p => p.id === productId ? {...p, depotStock: newQuantity, stock: newTotalStock} : p));
  };

  const resetAllData = async (): Promise<boolean> => {
    setLoading(true);
    try {
        const collectionsToDelete = ['products', 'sales', 'transfers', 'invoices', 'transactions'];
        
        for (const collectionName of collectionsToDelete) {
            const collectionRef = collection(db, collectionName);
            const snapshot = await getDocs(collectionRef);
            if (!snapshot.empty) {
                const batch = writeBatch(db);
                snapshot.docs.forEach(doc => {
                    batch.delete(doc.ref);
                });
                await batch.commit();
            }
        }
        await seedDatabase(true);
        await fetchData();
        return true;
    } catch (error) {
        console.error("Error resetting data:", error);
        return false;
    } finally {
        setLoading(false);
    }
  };

  return (
    <StockContext.Provider value={{ 
      products, 
      sales, 
      transfers,
      invoices,
      transactions,
      loading,
      addInvoice,
      updateInvoice,
      updateInvoiceStatus,
      deleteInvoice,
      addTransaction,
      updateStock, 
      recordSale,
      addProduct, 
      updateProduct,
      deleteInvoice: deleteInvoice, 
      updateProductField,
      getProductStockDetails,
      createTransfer,
      completeTransfer,
      returnTransfer,
      correctDepotStock,
      resetAllData
    }}>
      {children}
    </StockContext.Provider>
  );
};
