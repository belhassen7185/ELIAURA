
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

export const initialSales: Sale[] = [
  { id: "sale_1", productName: "Organic Bananas", quantity: 5, totalPrice: 6.250, date: "2023-10-26T10:00:00Z", soldBy: "Employé d'espace de vente" },
  { id: "sale_2", productName: "Sourdough Bread", quantity: 2, totalPrice: 9.980, date: "2023-10-26T10:05:00Z", soldBy: "Employé d'espace de vente" },
  { id: "sale_3", productName: "Whole Milk (1 Gallon)", quantity: 1, totalPrice: 3.500, date: "2023-10-26T10:15:00Z", soldBy: "Employé d'espace de vente" },
  { id: "sale_4", productName: "Free-Range Eggs (Dozen)", quantity: 3, totalPrice: 12.600, date: "2023-10-25T14:30:00Z", soldBy: "Employé d'espace de vente" },
  { id: "sale_5", productName: "Avocado Hass", quantity: 10, totalPrice: 9.900, date: "2023-10-25T15:00:00Z", soldBy: "Employé d'espace de vente" },
];

export const initialTransfers: Transfer[] = [
  { id: 'transfer_1', productId: 'prod_1', productName: 'Organic Bananas', quantity: 30, destinationType: 'Société de Livraison', destinationName: 'RapidExpress', date: new Date(Date.now() - 2*86400000).toISOString(), status: 'En attente' },
  { id: 'transfer_2', productId: 'prod_7', productName: 'Spinach (Bag)', quantity: 25, destinationType: 'Point de Vente', destinationName: 'Magasin Central', date: new Date(Date.now() - 3*86400000).toISOString(), status: 'En attente' },
  { id: 'transfer_3', productId: 'prod_3', productName: 'Sourdough Bread', quantity: 2, destinationType: 'Point de Vente', destinationName: 'Magasin Central', date: new Date(Date.now() - 4*86400000).toISOString(), status: 'Retourné' },
  { id: 'transfer_4', productId: 'prod_2', productName: 'Whole Milk (1 Gallon)', quantity: 15, destinationType: 'Point de Vente', destinationName: 'Épicerie du Coin', date: new Date(Date.now() - 5*86400000).toISOString(), status: 'Livré' },
  { id: 'transfer_5', productId: 'prod_4', productName: 'Free-Range Eggs (Dozen)', quantity: 24, destinationType: 'Société de Livraison', destinationName: 'Chronopost', date: new Date(Date.now() - 6*86400000).toISOString(), status: 'Livré' },
];

export const initialInvoices: Invoice[] = [
  {
    id: "fve_1",
    invoiceNumber: "FVE-001",
    docType: 'Facture',
    clientName: "RapidExpress",
    invoiceDate: new Date("2023-11-15").toISOString(),
    items: [
      { id: 'item_1_1', productId: 'prod_1', productName: 'Organic Bananas', quantity: 80, unitPrice: 1.250, total: 100.000, discount: 0, freeQuantity: 0 },
      { id: 'item_1_2', productId: 'prod_3', productName: 'Sourdough Bread', quantity: 22, unitPrice: 4.990, total: 109.780, discount: 0, freeQuantity: 0 }
    ],
    subtotal: 209.780,
    totalDiscount: 0,
    vat: 39.858,
    stampDuty: 1.000,
    total: 250.638,
    status: "Payée",
  },
  {
    id: "fve_2",
    invoiceNumber: "FVE-002",
    docType: 'Facture',
    clientName: "Chronopost",
    invoiceDate: new Date("2023-11-20").toISOString(),
    items: [
      { id: 'item_2_1', productId: 'prod_4', productName: 'Free-Range Eggs (Dozen)', quantity: 30, unitPrice: 4.200, total: 126.000, discount: 0, freeQuantity: 0 }
    ],
    subtotal: 126.000,
    totalDiscount: 0,
    vat: 23.940,
    stampDuty: 1.000,
    total: 150.940,
    status: "En attente",
  },
  {
    id: "fve_3",
    invoiceNumber: "FVE-003",
    docType: 'Facture',
    clientName: "Client Particulier A",
    invoiceDate: new Date("2023-11-22").toISOString(),
    items: [
      { id: 'item_3_1', productId: 'prod_6', productName: 'Chicken Breast (1 lb)', quantity: 20, unitPrice: 5.750, total: 115.000, discount: 0, freeQuantity: 0 },
      { id: 'item_3_2', productId: 'prod_8', productName: 'Ground Beef (1 lb)', quantity: 30, unitPrice: 6.500, total: 195.000, discount: 0, freeQuantity: 0 }
    ],
    subtotal: 310.000,
    totalDiscount: 0,
    vat: 58.900,
    stampDuty: 1.000,
    total: 369.900,
    status: "En retard",
  },
  {
    id: "fve_4",
    invoiceNumber: "FVE-004",
    docType: 'Facture',
    clientName: "Client Particulier B",
    invoiceDate: new Date("2023-11-25").toISOString(),
    items: [
      { id: 'item_4_1', productId: 'prod_5', productName: 'Avocado Hass', quantity: 100, unitPrice: 0.990, total: 99.000, discount: 0, freeQuantity: 0 },
      { id: 'item_4_2', productId: 'prod_7', productName: 'Spinach (Bag)', quantity: 50, unitPrice: 2.500, total: 125.000, discount: 0, freeQuantity: 0 },
      { id: 'item_4_3', productId: 'prod_2', productName: 'Whole Milk (1 Gallon)', quantity: 40, unitPrice: 3.500, total: 140.000, discount: 0, freeQuantity: 0 }
    ],
    subtotal: 364.000,
    totalDiscount: 0,
    vat: 69.160,
    stampDuty: 1.000,
    total: 434.160,
    status: "Payée",
  },
  {
    id: "dev_1",
    invoiceNumber: "DEV-001",
    docType: 'Devis',
    clientName: "Futur Client Inc.",
    invoiceDate: new Date("2023-11-28").toISOString(),
    items: [
      { id: 'item_5_1', productId: 'prod_6', productName: 'Chicken Breast (1 lb)', quantity: 50, unitPrice: 5.750, total: 287.500, discount: 0, freeQuantity: 0 },
      { id: 'item_5_2', productId: 'prod_8', productName: 'Ground Beef (1 lb)', quantity: 50, unitPrice: 6.500, total: 325.000, discount: 0, freeQuantity: 0 }
    ],
    subtotal: 612.500,
    totalDiscount: 0,
    vat: 116.375,
    total: 728.875,
    status: "Accepté",
  },
];
