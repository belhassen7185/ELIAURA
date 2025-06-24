export type UserRole = "admin" | "depot" | "delivery" | "pos";

export interface User {
  name: string;
  role: UserRole;
  avatar: string;
}

export interface Product {
  id: string;
  name: string;
  category: string;
  stock: number;
  price: number;
  image: string;
  location: 'Dépôt A' | 'Dépôt B' | 'En livraison';
  dateAdded: string;
  "data-ai-hint"?: string;
}

export interface Sale {
  id: string;
  productName: string;
  quantity: number;
  totalPrice: number;
  date: string;
  soldBy: string;
}
