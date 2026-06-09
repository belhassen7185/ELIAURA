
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
  }
];
