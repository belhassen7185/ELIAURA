
"use client";

import { createContext, useState, ReactNode, useEffect, useCallback } from "react";
import { db } from "@/lib/firebase";
import {
  collection,
  onSnapshot,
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
import { EmailAuthProvider, reauthenticateWithCredential } from "firebase/auth";
import { auth } from "@/lib/firebase";

interface StockContextType {
  products: Product[];
  sales: Sale[];
  transfers: Transfer[];
  invoices: Invoice[];
  transactions: Transaction[];
  loading: boolean;
  addInvoice: (invoiceData: Omit<Invoice, 'id' | 'invoiceNumber' | 'status'>) => Promise<void>;
  updateInvoice: (invoiceId: string, invoiceData: Omit<Invoice, 'id' | 'invoiceNumber' | 'status'>) => Promise<void>;
  updateInvoiceStatus: (invoiceId: string, status: InvoiceStatus) => Promise<void>;
  deleteInvoice: (invoiceId: string) => Promise<void>;
  addTransaction: (description: string, amount: number, type: 'deposit' | 'expense') => Promise<void>;
  updateStock: (productId: string, newStock: number) => Promise<void>;
  recordSale: (productId: string, quantity: number, soldBy: string) => Promise<boolean>;
  addProduct: (product: { name: string; type: string; stock: number; price: number; dateAdded: Date; image?: string; }) => Promise<void>;
  updateProduct: (productId: string, productData: { name: string; type: string; stock: number; price: number; dateAdded: Date; image?: string; }) => Promise<void>;
  deleteProduct: (productId: string) => Promise<void>;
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
          batch.set(docRef, { ...product, dateAdded: Timestamp.fromDate(new Date(product.dateAdded)) });
        });

        initialInvoices.forEach(invoice => {
          const docRef = doc(db, "invoices", invoice.id);
          batch.set(docRef, { ...invoice, invoiceDate: Timestamp.fromDate(new Date(invoice.invoiceDate)) });
        });
        
        initialSales.forEach(sale => {
          const docRef = doc(collection(db, "sales"));
          batch.set(docRef, { ...sale, date: Timestamp.fromDate(new Date(sale.date)) });
        });

        initialTransfers.forEach(transfer => {
          const docRef = doc(db, "transfers", transfer.id);
          batch.set(docRef, { ...transfer, date: Timestamp.fromDate(new Date(transfer.date)) });
        });

        await batch.commit();
        // console.log("Database seeded successfully.");
      }
    } catch (error) {
      console.error("Error seeding database:", error);
    }
  }, []);

  useEffect(() => {
    const setupListeners = async () => {
        await seedDatabase();

        const collections: { [key: string]: (data: any[]) => void } = {
            products: setProducts,
            sales: setSales,
            transfers: setTransfers,
            invoices: setInvoices,
            transactions: setTransactions,
        };

        const unsubscribers = Object.entries(collections).map(([name, setter]) => {
            const q = query(collection(db, name));
            return onSnapshot(q, (querySnapshot) => {
                const items = querySnapshot.docs.map((d) => {
                    const data = d.data();
                    const item = { id: d.id, ...data };
                    // Convert Firestore Timestamps to ISO strings for consistency
                    for (const key in item) {
                        if (item[key] instanceof Timestamp) {
                            item[key] = (item[key] as Timestamp).toDate().toISOString();
                        }
                    }
                    return item;
                });

                if (items.length > 0) {
                  const dateKey = ['date', 'dateAdded', 'invoiceDate'].find(key => items[0][key]);
                  if (dateKey) {
                    items.sort((a, b) => new Date(b[dateKey]).getTime() - new Date(a[dateKey]).getTime());
                  }
                }
                setter(items);
            }, (error) => {
                console.error(`Error fetching ${name}:`, error);
                if (error.code === 'permission-denied' || error.code === 'unauthenticated') {
                  console.error("Firebase permission error. Ensure you are logged in and your Firestore security rules are correctly set up (e.g., allow read, write: if request.auth != null;).");
                }
            });
        });

        setLoading(false);
        return () => unsubscribers.forEach((unsub) => unsub());
    };

    setupListeners();
  }, [seedDatabase]);

  const addTransaction = async (description: string, amount: number, type: 'deposit' | 'expense') => {
    await addDoc(collection(db, 'transactions'), {
      description,
      amount,
      type,
      date: Timestamp.now(),
    });
  };
  
  const updateInvoiceStatus = async (invoiceId: string, status: InvoiceStatus) => {
    const invoiceRef = doc(db, "invoices", invoiceId);
    const invoiceDoc = invoices.find(inv => inv.id === invoiceId);

    if (invoiceDoc?.docType === 'Facture' && status === 'Payée' && invoiceDoc.status !== 'Payée') {
      const batch = writeBatch(db);
      batch.update(invoiceRef, { status });
      const transactionRef = doc(collection(db, 'transactions'));
      batch.set(transactionRef, {
        description: `Paiement Facture #${invoiceDoc.invoiceNumber}`,
        amount: invoiceDoc.total,
        type: 'deposit',
        date: Timestamp.now(),
      });
      await batch.commit();
    } else {
        await updateDoc(invoiceRef, { status });
    }
  };

  const addInvoice = async (invoiceData: Omit<Invoice, 'id' | 'invoiceNumber' | 'status'>) => {
    const { docType } = invoiceData;
    const invoicesCollection = collection(db, 'invoices');
    
    // Query for all documents of the same type
    const q = query(invoicesCollection, where('docType', '==', docType));
    const querySnapshot = await getDocs(q);

    let maxNum = 0;
    querySnapshot.forEach(doc => {
      const numStr = doc.data().invoiceNumber.split('-').pop();
      if (numStr) {
        const num = parseInt(numStr, 10);
        if (!isNaN(num) && num > maxNum) {
          maxNum = num;
        }
      }
    });
    
    const nextNumber = maxNum + 1;

    let prefix = 'FVE';
    if (docType === 'Devis') prefix = 'DEV';
    else if (docType === 'Bon de livraison') prefix = 'BL';
    
    const invoiceNumber = `${prefix}-${String(nextNumber).padStart(3, '0')}`;

    await addDoc(invoicesCollection, {
      ...invoiceData,
      invoiceDate: Timestamp.fromDate(new Date(invoiceData.invoiceDate)),
      invoiceNumber: invoiceNumber,
      status: 'En attente',
    });
  };

  const updateInvoice = async (invoiceId: string, invoiceData: Omit<Invoice, 'id' | 'invoiceNumber' | 'status'>) => {
    const invoiceRef = doc(db, "invoices", invoiceId);
    await updateDoc(invoiceRef, {
      ...invoiceData,
      invoiceDate: Timestamp.fromDate(new Date(invoiceData.invoiceDate)),
    });
  };

  const deleteInvoice = async (invoiceId: string) => {
    await deleteDoc(doc(db, 'invoices', invoiceId));
  }

  const updateStock = async (productId: string, newStock: number) => {
    const productRef = doc(db, "products", productId);
    const product = products.find(p => p.id === productId);
    if (product) {
      const stockDiff = newStock - product.stock;
      await updateDoc(productRef, { 
        stock: newStock,
        depotStock: product.depotStock + stockDiff 
      });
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
    
    const batch = writeBatch(db);
    const productRef = doc(db, "products", productId);
    batch.update(productRef, {
      stock: product.stock - quantity,
      depotStock: product.depotStock - quantity
    });
    const saleRef = doc(collection(db, 'sales'));
    batch.set(saleRef, {
      productName: product.name,
      quantity,
      totalPrice: product.price * quantity,
      date: Timestamp.now(),
      soldBy,
    });
    await batch.commit();
    return true;
  };
  
  const addProduct = async (productData: { name: string; type: string; stock: number; price: number; dateAdded: Date; image?: string; }) => {
    const { name, type, stock, price, dateAdded, image } = productData;
    await addDoc(collection(db, 'products'), {
      name,
      type,
      stock: Number(stock),
      price: Number(price),
      dateAdded: Timestamp.fromDate(dateAdded),
      image: image || `https://placehold.co/100x100.png`,
      "data-ai-hint": name?.toLowerCase().split(' ').slice(0, 2).join(' ') || "product",
      depotStock: Number(stock),
      posStock: 0,
      deliveryStock: 0,
      defectiveStock: 0,
    });
  };

  const updateProduct = async (productId: string, productData: { name: string; type: string; stock: number; price: number; dateAdded: Date; image?: string; }) => {
    const productRef = doc(db, "products", productId);
    const { name, type, stock, price, dateAdded, image } = productData;

    const currentProduct = products.find(p => p.id === productId);
    if (!currentProduct) return;
    
    const stockDiff = Number(stock) - currentProduct.stock;
    const depotStock = currentProduct.depotStock + stockDiff;

    await updateDoc(productRef, {
      name,
      type,
      stock: Number(stock),
      price: Number(price),
      dateAdded: Timestamp.fromDate(dateAdded),
      image: image || currentProduct.image,
      depotStock,
    });
  };

  const deleteProduct = async (productId: string) => {
    await deleteDoc(doc(db, "products", productId));
  };

  const updateProductField = async (productId: string, field: string, value: any) => {
    const productRef = doc(db, "products", productId);
    await updateDoc(productRef, { [field]: value });
  }

  const createTransfer = async (data: { productId: string, quantity: number, destinationType: DestinationType, destinationName: string, unitPrice: number }) => {
    const product = products.find((p) => p.id === data.productId);
    if (!product || product.depotStock < data.quantity) return false;
    
    const batch = writeBatch(db);
    const productRef = doc(db, "products", product.id);
    batch.update(productRef, {
      depotStock: product.depotStock - data.quantity,
      deliveryStock: product.deliveryStock + data.quantity,
    });
    const transferRef = doc(collection(db, 'transfers'));
    batch.set(transferRef, {
      productId: data.productId,
      productName: product.name,
      quantity: data.quantity,
      unitPrice: data.unitPrice,
      destinationType: data.destinationType,
      destinationName: data.destinationName,
      date: Timestamp.now(),
      status: 'En attente',
    });
    await batch.commit();
    return true;
  };

  const completeTransfer = async (transferId: string, quantity: number) => {
    const transfer = transfers.find((t) => t.id === transferId);
    if (!transfer || transfer.status !== 'En attente' || quantity <= 0 || quantity > transfer.quantity) return false;
    const product = products.find((p) => p.id === transfer.productId);
    if (!product) return false;
    
    const batch = writeBatch(db);
    const productRef = doc(db, "products", product.id);

    if (transfer.destinationType === 'Vente en ligne') {
        batch.update(productRef, {
            stock: product.stock - quantity,
            deliveryStock: product.deliveryStock - quantity
        });
        const saleRef = doc(collection(db, 'sales'));
        batch.set(saleRef, {
            productName: transfer.productName,
            quantity: quantity,
            unitPrice: transfer.unitPrice,
            totalPrice: transfer.unitPrice * quantity,
            date: Timestamp.now(),
            soldBy: transfer.destinationName,
        });
    } else {
        batch.update(productRef, {
            stock: product.stock - quantity,
            deliveryStock: product.deliveryStock - quantity,
            posStock: product.posStock + quantity,
        });
    }

    const remainingQuantity = transfer.quantity - quantity;
    const transferRef = doc(db, "transfers", transferId);
    if (remainingQuantity > 0) {
        batch.update(transferRef, { quantity: remainingQuantity });
    } else {
        batch.delete(transferRef);
    }
    
    const completedTransferRef = doc(collection(db, 'transfers'));
    batch.set(completedTransferRef, { ...transfer, id: completedTransferRef.id, quantity, status: 'Livré', date: Timestamp.now() });

    await batch.commit();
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
    if (reason === 'Retourné') {
        updateData.depotStock = product.depotStock + quantity;
    } else {
        updateData.stock = product.stock - quantity;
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
    batch.set(returnedTransferRef, { ...transfer, id: returnedTransferRef.id, quantity, status: reason, date: Timestamp.now() });
    await batch.commit();
  };
  
  const correctDepotStock = async (productId: string, newQuantity: number) => {
    const product = products.find(p => p.id === productId);
    if (!product || isNaN(newQuantity) || newQuantity < 0) return;
    const diff = newQuantity - product.depotStock;
    const productRef = doc(db, "products", productId);
    await updateDoc(productRef, {
      depotStock: newQuantity,
      stock: product.stock + diff
    });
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
      deleteProduct, 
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
