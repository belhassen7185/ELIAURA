import { Product, Sale, User, UserRole, Transfer, Invoice } from "@/types";

export const users: Record<UserRole, User> = {
  admin: { name: "Administrateur", role: "admin", avatar: "https://placehold.co/100x100.png" },
  depot: { name: "Personnel de dépôt", role: "depot", avatar: "https://placehold.co/100x100.png" },
  delivery: { name: "Livreur", role: "delivery", avatar: "https://placehold.co/100x100.png" },
  pos: { name: "Employé d'espace de vente", role: "pos", avatar: "https://placehold.co/100x100.png" },
};

export const initialProducts: Product[] = [
  { id: "prod_1", name: "Organic Bananas", type: "Fruit", stock: 150, price: 1.25, image: "https://placehold.co/100x100.png", dateAdded: new Date("2023-10-01T00:00:00Z").toISOString(), "data-ai-hint": "organic bananas", depotStock: 100, posStock: 20, deliveryStock: 30 },
  { id: "prod_2", name: "Whole Milk (1 Gallon)", type: "Produits laitiers", stock: 80, price: 3.50, image: "https://placehold.co/100x100.png", dateAdded: new Date("2023-09-15T00:00:00Z").toISOString(), "data-ai-hint": "whole milk", depotStock: 65, posStock: 15, deliveryStock: 0 },
  { id: "prod_3", name: "Sourdough Bread", type: "Boulangerie", stock: 50, price: 4.99, image: "https://placehold.co/100x100.png", dateAdded: new Date("2023-10-10T00:00:00Z").toISOString(), "data-ai-hint": "sourdough bread", depotStock: 48, posStock: 0, deliveryStock: 2 },
  { id: "prod_4", name: "Free-Range Eggs (Dozen)", type: "Produits laitiers", stock: 120, price: 4.20, image: "https://placehold.co/100x100.png", dateAdded: new Date("2023-09-20T00:00:00Z").toISOString(), "data-ai-hint": "free-range eggs", depotStock: 96, posStock: 0, deliveryStock: 24 },
  { id: "prod_5", name: "Avocado Hass", type: "Fruit", stock: 200, price: 0.99, image: "https://placehold.co/100x100.png", dateAdded: new Date("2023-10-05T00:00:00Z").toISOString(), "data-ai-hint": "avocado hass", depotStock: 150, posStock: 50, deliveryStock: 0 },
  { id: "prod_6", name: "Chicken Breast (1 lb)", type: "Viande", stock: 60, price: 5.75, image: "https://placehold.co/100x100.png", dateAdded: new Date("2023-10-12T00:00:00Z").toISOString(), "data-ai-hint": "chicken breast", depotStock: 60, posStock: 0, deliveryStock: 0 },
  { id: "prod_7", name: "Spinach (Bag)", type: "Légume", stock: 90, price: 2.50, image: "https://placehold.co/100x100.png", dateAdded: new Date("2023-10-02T00:00:00Z").toISOString(), "data-ai-hint": "spinach bag", depotStock: 65, posStock: 0, deliveryStock: 25 },
  { id: "prod_8", name: "Ground Beef (1 lb)", type: "Viande", stock: 45, price: 6.50, image: "https://placehold.co/100x100.png", dateAdded: new Date("2023-10-11T00:00:00Z").toISOString(), "data-ai-hint": "ground beef", depotStock: 45, posStock: 0, deliveryStock: 0 },
];

export const initialSales: Sale[] = [
  { id: "sale_1", productName: "Organic Bananas", quantity: 5, totalPrice: 6.25, date: "2023-10-26T10:00:00Z", soldBy: "Employé d'espace de vente" },
  { id: "sale_2", productName: "Sourdough Bread", quantity: 2, totalPrice: 9.98, date: "2023-10-26T10:05:00Z", soldBy: "Employé d'espace de vente" },
  { id: "sale_3", productName: "Whole Milk (1 Gallon)", quantity: 1, totalPrice: 3.50, date: "2023-10-26T10:15:00Z", soldBy: "Employé d'espace de vente" },
  { id: "sale_4", productName: "Free-Range Eggs (Dozen)", quantity: 3, totalPrice: 12.60, date: "2023-10-25T14:30:00Z", soldBy: "Employé d'espace de vente" },
  { id: "sale_5", productName: "Avocado Hass", quantity: 10, totalPrice: 9.90, date: "2023-10-25T15:00:00Z", soldBy: "Employé d'espace de vente" },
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
    clientAddress: "123 Rue de la Logistique, Tunis",
    invoiceDate: new Date("2023-11-15").toISOString(),
    dueDate: new Date("2023-12-15").toISOString(),
    items: [
      { id: 'item_1_1', productId: 'prod_1', productName: 'Organic Bananas', quantity: 80, unitPrice: 1.25, total: 100.00 },
      { id: 'item_1_2', productId: 'prod_3', productName: 'Sourdough Bread', quantity: 22, unitPrice: 4.99, total: 109.78 }
    ],
    subtotal: 209.78,
    vat: 39.86,
    total: 249.64,
    status: "Payée",
  },
  {
    id: "fve_2",
    invoiceNumber: "FVE-002",
    docType: 'Facture',
    clientName: "Chronopost",
    clientAddress: "456 Avenue du Transport, Sousse",
    invoiceDate: new Date("2023-11-20").toISOString(),
    dueDate: new Date("2023-12-20").toISOString(),
    items: [
      { id: 'item_2_1', productId: 'prod_4', productName: 'Free-Range Eggs (Dozen)', quantity: 30, unitPrice: 4.20, total: 126.00 }
    ],
    subtotal: 126.00,
    vat: 23.94,
    total: 149.94,
    status: "En attente",
  },
  {
    id: "fve_3",
    invoiceNumber: "FVE-003",
    docType: 'Facture',
    clientName: "Client Particulier A",
    clientAddress: "789 Boulevard du Commerce, Sfax",
    invoiceDate: new Date("2023-11-22").toISOString(),
    dueDate: new Date("2023-12-01").toISOString(),
    items: [
      { id: 'item_3_1', productId: 'prod_6', productName: 'Chicken Breast (1 lb)', quantity: 20, unitPrice: 5.75, total: 115.00 },
      { id: 'item_3_2', productId: 'prod_8', productName: 'Ground Beef (1 lb)', quantity: 30, unitPrice: 6.50, total: 195.00 }
    ],
    subtotal: 310.00,
    vat: 58.90,
    total: 368.90,
    status: "En retard",
  },
  {
    id: "fve_4",
    invoiceNumber: "FVE-004",
    docType: 'Facture',
    clientName: "Client Particulier B",
    clientAddress: "101 Rue de la Consommation, Tunis",
    invoiceDate: new Date("2023-11-25").toISOString(),
    dueDate: new Date("2023-12-25").toISOString(),
    items: [
      { id: 'item_4_1', productId: 'prod_5', productName: 'Avocado Hass', quantity: 100, unitPrice: 0.99, total: 99.00 },
      { id: 'item_4_2', productId: 'prod_7', productName: 'Spinach (Bag)', quantity: 50, unitPrice: 2.50, total: 125.00 },
      { id: 'item_4_3', productId: 'prod_2', productName: 'Whole Milk (1 Gallon)', quantity: 40, unitPrice: 3.50, total: 140.00 }
    ],
    subtotal: 364.00,
    vat: 69.16,
    total: 433.16,
    status: "Payée",
  },
  {
    id: "dev_1",
    invoiceNumber: "DEV-001",
    docType: 'Devis',
    clientName: "Futur Client Inc.",
    clientAddress: "789 Avenue de l'Avenir, Nabeul",
    invoiceDate: new Date("2023-11-28").toISOString(),
    dueDate: new Date("2023-12-28").toISOString(),
    items: [
      { id: 'item_5_1', productId: 'prod_6', productName: 'Chicken Breast (1 lb)', quantity: 50, unitPrice: 5.75, total: 287.50 },
      { id: 'item_5_2', productId: 'prod_8', productName: 'Ground Beef (1 lb)', quantity: 50, unitPrice: 6.50, total: 325.00 }
    ],
    subtotal: 612.50,
    vat: 116.38,
    total: 728.88,
    status: "Accepté",
  },
];
