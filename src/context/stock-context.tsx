"use client";

import { createContext, useState, ReactNode } from "react";
import { Product, Sale } from "@/types";
import { initialProducts, initialSales } from "@/lib/data";

interface StockContextType {
  products: Product[];
  sales: Sale[];
  updateStock: (productId: string, newStock: number) => void;
  recordSale: (productId: string, quantity: number, soldBy: string) => boolean;
  setProducts: React.Dispatch<React.SetStateAction<Product[]>>;
  addProduct: (product: Omit<Product, "id" | "image" | "data-ai-hint">) => void;
  deleteProduct: (productId: string) => void;
}

export const StockContext = createContext<StockContextType | undefined>(
  undefined
);

export const StockProvider = ({ children }: { children: ReactNode }) => {
  const [products, setProducts] = useState<Product[]>(initialProducts);
  const [sales, setSales] = useState<Sale[]>(initialSales);

  const updateStock = (productId: string, newStock: number) => {
    setProducts((prevProducts) =>
      prevProducts.map((p) =>
        p.id === productId ? { ...p, stock: newStock } : p
      )
    );
  };

  const recordSale = (productId: string, quantity: number, soldBy: string) => {
    const product = products.find((p) => p.id === productId);
    if (!product || product.stock < quantity) {
      return false; // Sale failed
    }

    // Update stock
    updateStock(productId, product.stock - quantity);

    // Record sale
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
  
  const addProduct = (productData: Omit<Product, "id" | "image" | "data-ai-hint">) => {
    const newProduct: Product = {
      id: `prod_${Date.now()}`,
      ...productData,
      image: `https://placehold.co/100x100.png`,
      "data-ai-hint": productData.category.toLowerCase().split(' ')[0],
      stock: Number(productData.stock),
      price: Number(productData.price),
    };
    setProducts((prev) => [newProduct, ...prev]);
  };

  const deleteProduct = (productId: string) => {
    setProducts((prev) => prev.filter((p) => p.id !== productId));
  };

  return (
    <StockContext.Provider value={{ products, sales, updateStock, recordSale, setProducts, addProduct, deleteProduct }}>
      {children}
    </StockContext.Provider>
  );
};
