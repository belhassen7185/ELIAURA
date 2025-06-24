export type UserRole = "admin" | "depot" | "delivery" | "pos";

export interface User {
  name: string;
  role: UserRole;
  avatar: string;
}

export interface ProductStockDetails {
  depotStock: number;
  posStock: number;
  deliveryStock: number;
}

export interface Product extends ProductStockDetails {
  id: string;
  name: string;
  type: string;
  stock: number;
  price: number;
  image: string;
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
