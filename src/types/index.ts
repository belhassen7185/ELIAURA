
export type UserRole = "admin" | "depot" | "delivery" | "pos";

export interface User {
  name: string;
  email: string;
  role: UserRole;
  avatar: string;
}

export interface ProductStockDetails {
  depotStock: number;
  posStock: number;
  deliveryStock: number;
  defectiveStock: number;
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
  unitPrice: number;
  totalPrice: number;
  date: string;
  soldBy: string;
}

export type DestinationType = 'Point de Vente' | 'Vente en ligne';
export type TransferStatus = 'En attente' | 'Livré' | 'Retourné' | 'Endommagé';

export interface Transfer {
  id: string;
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  destinationType: DestinationType;
  destinationName: string;
  date: string;
  status: TransferStatus;
}

export type DocType = 'Facture' | 'Devis' | 'Bon de livraison' | 'Avoir';
export type InvoiceStatus = 'En attente' | 'Payée' | 'En retard' | 'Accepté' | 'Refusé' | 'Annulé' | 'Livré';

export interface InvoiceItem {
  id: string;
  productId: string;
  productName: string;
  quantity: number;
  freeQuantity: number;
  unitPrice: number;
  discount: number;
  total: number;
}

export interface Invoice {
  id: string;
  invoiceNumber: string;
  docType: DocType;
  clientName: string;
  clientAddress?: string;
  clientTVA?: string;
  invoiceDate: string; // ISO string
  items: InvoiceItem[];
  subtotal: number;
  totalDiscount: number;
  vat: number;
  stampDuty?: number;
  total: number;
  status: InvoiceStatus;
}

export interface Transaction {
  id: string;
  description: string;
  amount: number;
  date: string;
  type: 'deposit' | 'expense';
}
