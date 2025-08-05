
import { Product, Sale, User, UserRole, Transfer, Invoice } from "@/types";

// NOTE: Ces données sont utilisées uniquement pour initialiser la base de données la première fois.
// Après la première exécution, toutes les données proviennent de Firebase Firestore.

export const users: Record<UserRole, User> = {
  admin: { name: "Administrateur", email: "belhassenbouhajja@gmail.com", role: "admin", avatar: "https://placehold.co/100x100.png" },
  depot: { name: "Personnel de dépôt", email: "depot@eliaura.com", role: "depot", avatar: "https://placehold.co/100x100.png" },
  delivery: { name: "Livreur", email: "livreur@eliaura.com", role: "delivery", avatar: "https://placehold.co/100x100.png" },
  pos: { name: "Employé d'espace de vente", email: "pos@eliaura.com", role: "pos", avatar: "https://placehold.co/100x100.png" },
};

export const initialProducts: Product[] = [];

export const initialSales: Sale[] = [];

export const initialTransfers: Transfer[] = [];

export const initialInvoices: Invoice[] = [];
