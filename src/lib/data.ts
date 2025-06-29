
import { Product, Sale, User, UserRole, Transfer, Invoice } from "@/types";

// NOTE: Ces données sont utilisées uniquement pour initialiser la base de données la première fois.
// Après la première exécution, toutes les données proviennent de Firebase Firestore.

export const users: Record<UserRole, User> = {
  admin: { name: "Administrateur", email: "admin@eliaura.com", role: "admin", avatar: "https://placehold.co/100x100.png" },
  depot: { name: "Personnel de dépôt", email: "depot@eliaura.com", role: "depot", avatar: "https://placehold.co/100x100.png" },
  delivery: { name: "Livreur", email: "livreur@eliaura.com", role: "delivery", avatar: "https://placehold.co/100x100.png" },
  pos: { name: "Employé d'espace de vente", email: "pos@eliaura.com", role: "pos", avatar: "https://placehold.co/100x100.png" },
};

export const initialProducts: Product[] = [
  { id: "prod_1", name: "Organic Bananas", type: "Fruit", stock: 150, price: 1.250, image: "https://placehold.co/100x100.png", dateAdded: new Date("2023-10-01T00:00:00Z").toISOString(), "data-ai-hint": "organic bananas", depotStock: 100, posStock: 20, deliveryStock: 30, defectiveStock: 0 },
  { id: "prod_2", name: "Whole Milk (1 Gallon)", type: "Produits laitiers", stock: 80, price: 3.500, image: "https://placehold.co/100x100.png", dateAdded: new Date("2023-09-15T00:00:00Z").toISOString(), "data-ai-hint": "whole milk", depotStock: 65, posStock: 15, deliveryStock: 0, defectiveStock: 0 },
  { id: "prod_3", name: "Sourdough Bread", type: "Boulangerie", stock: 50, price: 4.990, image: "https://placehold.co/100x100.png", dateAdded: new Date("2023-10-10T00:00:00Z").toISOString(), "data-ai-hint": "sourdough bread", depotStock: 48, posStock: 0, deliveryStock: 2, defectiveStock: 0 },
  { id: "prod_4", name: "Free-Range Eggs (Dozen)", type: "Produits laitiers", stock: 120, price: 4.200, image: "https://placehold.co/100x100.png", dateAdded: new Date("2023-09-20T00:00:00Z").toISOString(), "data-ai-hint": "free-range eggs", depotStock: 96, posStock: 0, deliveryStock: 24, defectiveStock: 0 },
  { id: "prod_5", name: "Avocado Hass", type: "Fruit", stock: 200, price: 0.990, image: "https://placehold.co/100x100.png", dateAdded: new Date("2023-10-05T00:00:00Z").toISOString(), "data-ai-hint": "avocado hass", depotStock: 150, posStock: 50, deliveryStock: 0, defectiveStock: 0 },
  { id: "prod_6", name: "Chicken Breast (1 lb)", type: "Viande", stock: 60, price: 5.750, image: "https://placehold.co/100x100.png", dateAdded: new Date("2023-10-12T00:00:00Z").toISOString(), "data-ai-hint": "chicken breast", depotStock: 60, posStock: 0, deliveryStock: 0, defectiveStock: 0 },
  { id: "prod_7", name: "Spinach (Bag)", type: "Légume", stock: 90, price: 2.500, image: "https://placehold.co/100x100.png", dateAdded: new Date("2023-10-02T00:00:00Z").toISOString(), "data-ai-hint": "spinach bag", depotStock: 65, posStock: 0, deliveryStock: 25, defectiveStock: 0 },
  { id: "prod_8", name: "Ground Beef (1 lb)", type: "Viande", stock: 45, price: 6.500, image: "https://placehold.co/100x100.png", dateAdded: new Date("2023-10-11T00:00:00Z").toISOString(), "data-ai-hint": "ground beef", depotStock: 45, posStock: 0, deliveryStock: 0, defectiveStock: 0 },
];

export const initialSales: Sale[] = [];

export const initialTransfers: Transfer[] = [
  { id: 'transfer_1', productId: 'prod_1', productName: 'Organic Bananas', quantity: 30, destinationType: 'Société de Livraison', destinationName: 'RapidExpress', date: new Date(Date.now() - 2*86400000).toISOString(), status: 'En attente' },
  { id: 'transfer_2', productId: 'prod_7', productName: 'Spinach (Bag)', quantity: 25, destinationType: 'Point de Vente', destinationName: 'Magasin Central', date: new Date(Date.now() - 3*86400000).toISOString(), status: 'En attente' },
  { id: 'transfer_3', productId: 'prod_3', productName: 'Sourdough Bread', quantity: 2, destinationType: 'Point de Vente', destinationName: 'Magasin Central', date: new Date(Date.now() - 4*86400000).toISOString(), status: 'Retourné' },
  { id: 'transfer_4', productId: 'prod_2', productName: 'Whole Milk (1 Gallon)', quantity: 15, destinationType: 'Point de Vente', destinationName: 'Épicerie du Coin', date: new Date(Date.now() - 5*86400000).toISOString(), status: 'Livré' },
  { id: 'transfer_5', productId: 'prod_4', productName: 'Free-Range Eggs (Dozen)', quantity: 24, destinationType: 'Société de Livraison', destinationName: 'Chronopost', date: new Date(Date.now() - 6*86400000).toISOString(), status: 'Livré' },
];

export const initialInvoices: Invoice[] = [];
