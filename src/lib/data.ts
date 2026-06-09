
import { Product, Sale, User, UserRole, Transfer, Invoice } from "@/types";

// NOTE: Ces données sont utilisées uniquement pour initialiser la base de données la première fois.
// Après la première exécution, toutes les données proviennent de Firebase Firestore.

export const users: Record<UserRole, User> = {
  admin: { name: "Administrateur", email: "admin@eliaura.pro", role: "admin", avatar: "https://placehold.co/100x100.png?text=A" },
  depot: { name: "Personnel de dépôt", email: "depot@eliaura.pro", role: "depot", avatar: "https://placehold.co/100x100.png?text=D" },
  delivery: { name: "Livreur", email: "livreur@eliaura.pro", role: "delivery", avatar: "https://placehold.co/100x100.png?text=L" },
  pos: { name: "Employé d'espace de vente", email: "pos@eliaura.pro", role: "pos", avatar: "https://placehold.co/100x100.png?text=P" },
};

export const initialProducts: Product[] = [
  {
    id: "prod_1",
    name: "Gel Nettoyant Purifiant 200ml",
    type: "Cosmétique",
    stock: 150,
    price: 24.500,
    image: "https://picsum.photos/seed/gel1/200/200",
    "data-ai-hint": "cleansing gel",
    dateAdded: "2024-01-10T10:00:00.000Z",
    depotStock: 120,
    posStock: 20,
    deliveryStock: 10,
    defectiveStock: 0
  },
  {
    id: "prod_2",
    name: "Crème Hydratante Apaisante",
    type: "Cosmétique",
    stock: 85,
    price: 32.000,
    image: "https://picsum.photos/seed/cream1/200/200",
    "data-ai-hint": "moisturizing cream",
    dateAdded: "2024-01-12T11:30:00.000Z",
    depotStock: 60,
    posStock: 15,
    deliveryStock: 10,
    defectiveStock: 0
  },
  {
    id: "prod_3",
    name: "Sérum Vitamine C 30ml",
    type: "Sérum",
    stock: 45,
    price: 48.900,
    image: "https://picsum.photos/seed/serum1/200/200",
    "data-ai-hint": "vitamin serum",
    dateAdded: "2024-01-15T09:15:00.000Z",
    depotStock: 30,
    posStock: 10,
    deliveryStock: 5,
    defectiveStock: 0
  },
  {
    id: "prod_4",
    name: "Eau Micellaire Démaquillante",
    type: "Cosmétique",
    stock: 200,
    price: 18.500,
    image: "https://picsum.photos/seed/water1/200/200",
    "data-ai-hint": "micellar water",
    dateAdded: "2024-01-20T14:45:00.000Z",
    depotStock: 150,
    posStock: 30,
    deliveryStock: 20,
    defectiveStock: 0
  },
  {
    id: "prod_5",
    name: "Lait Corporel Nourrissant",
    type: "Cosmétique",
    stock: 120,
    price: 28.000,
    image: "https://picsum.photos/seed/body1/200/200",
    "data-ai-hint": "body milk",
    dateAdded: "2024-01-25T10:00:00.000Z",
    depotStock: 100,
    posStock: 10,
    deliveryStock: 10,
    defectiveStock: 0
  },
  {
    id: "prod_6",
    name: "Huile de Massage Relaxante",
    type: "Cosmétique",
    stock: 60,
    price: 35.500,
    image: "https://picsum.photos/seed/oil1/200/200",
    "data-ai-hint": "massage oil",
    dateAdded: "2024-01-28T16:30:00.000Z",
    depotStock: 50,
    posStock: 5,
    deliveryStock: 5,
    defectiveStock: 0
  }
];

export const initialSales: Sale[] = [
  {
    id: "sale_1",
    productName: "Gel Nettoyant Purifiant 200ml",
    quantity: 2,
    unitPrice: 24.500,
    totalPrice: 49.000,
    date: "2024-02-01T10:30:00.000Z",
    soldBy: "Point de Vente Tunis"
  },
  {
    id: "sale_2",
    productName: "Crème Hydratante Apaisante",
    quantity: 1,
    unitPrice: 32.000,
    totalPrice: 32.000,
    date: "2024-02-02T15:20:00.000Z",
    soldBy: "Vente en ligne"
  },
  {
    id: "sale_3",
    productName: "Eau Micellaire Démaquillante",
    quantity: 3,
    unitPrice: 18.500,
    totalPrice: 55.500,
    date: "2024-02-05T09:15:00.000Z",
    soldBy: "Point de Vente Tunis"
  }
];

export const initialTransfers: Transfer[] = [
  {
    id: "trans_1",
    productId: "prod_1",
    productName: "Gel Nettoyant Purifiant 200ml",
    quantity: 10,
    unitPrice: 24.500,
    destinationType: "Point de Vente",
    destinationName: "Tunis City",
    date: "2024-02-10T09:00:00.000Z",
    status: "Livré"
  },
  {
    id: "trans_2",
    productId: "prod_2",
    productName: "Crème Hydratante Apaisante",
    quantity: 5,
    unitPrice: 32.000,
    destinationType: "Vente en ligne",
    destinationName: "Client Mohamed",
    date: "2024-02-12T14:00:00.000Z",
    status: "En attente"
  },
  {
    id: "trans_3",
    productId: "prod_4",
    productName: "Eau Micellaire Démaquillante",
    quantity: 20,
    unitPrice: 18.500,
    destinationType: "Point de Vente",
    destinationName: "Sousse Mall",
    date: "2024-02-14T10:30:00.000Z",
    status: "Livré"
  }
];

export const initialInvoices: Invoice[] = [
  {
    id: "inv_1",
    invoiceNumber: "FVE-001",
    docType: "Facture",
    clientName: "Pharmacie de la Paix",
    clientAddress: "Avenue Habib Bourguiba, Tunis",
    clientTVA: "1234567/A/B/C/000",
    invoiceDate: "2024-02-15T10:00:00.000Z",
    items: [
      {
        id: "item_1",
        productId: "prod_1",
        productName: "Gel Nettoyant Purifiant 200ml",
        quantity: 10,
        freeQuantity: 1,
        unitPrice: 24.500,
        discount: 5,
        total: 232.750
      }
    ],
    subtotal: 245.000,
    totalDiscount: 12.250,
    vat: 44.222,
    stampDuty: 1.000,
    total: 277.972,
    status: "Payée"
  },
  {
    id: "inv_2",
    invoiceNumber: "BL-001",
    docType: "Bon de livraison",
    clientName: "Parapharmacie Elite",
    clientAddress: "Route de la Marsa, Tunis",
    invoiceDate: "2024-02-18T11:00:00.000Z",
    items: [
      {
        id: "item_2",
        productId: "prod_2",
        productName: "Crème Hydratante Apaisante",
        quantity: 20,
        freeQuantity: 2,
        unitPrice: 32.000,
        discount: 0,
        total: 640.000
      }
    ],
    subtotal: 640.000,
    totalDiscount: 0,
    vat: 121.600,
    total: 761.600,
    status: "En attente"
  },
  {
    id: "inv_3",
    invoiceNumber: "DEV-001",
    docType: "Devis",
    clientName: "Clinique El Amen",
    clientAddress: "Cité Ennasr, Tunis",
    invoiceDate: "2024-02-20T14:00:00.000Z",
    items: [
      {
        id: "item_3",
        productId: "prod_3",
        productName: "Sérum Vitamine C 30ml",
        quantity: 50,
        freeQuantity: 5,
        unitPrice: 48.900,
        discount: 10,
        total: 2200.500
      }
    ],
    subtotal: 2445.000,
    totalDiscount: 244.500,
    vat: 418.095,
    total: 2618.595,
    status: "Accepté"
  }
];
