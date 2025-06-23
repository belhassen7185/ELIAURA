import { Product, Sale, User, UserRole } from "@/types";

export const users: Record<UserRole, User> = {
  admin: { name: "Administrateur", role: "admin", avatar: "/avatars/01.png" },
  depot: { name: "Personnel de dépôt", role: "depot", avatar: "/avatars/02.png" },
  delivery: { name: "Livreur", role: "delivery", avatar: "/avatars/03.png" },
  pos: { name: "Employé de point de vente", role: "pos", avatar: "/avatars/04.png" },
};

export const initialProducts: Product[] = [
  { id: "prod_1", name: "Organic Bananas", sku: "FRT-BAN-01", category: "Fruits", stock: 150, price: 1.25, image: "https://placehold.co/100x100.png", location: "Dépôt A", "data-ai-hint": "fruit banana" },
  { id: "prod_2", name: "Whole Milk (1 Gallon)", sku: "DRY-MLK-01", category: "Dairy", stock: 80, price: 3.50, image: "https://placehold.co/100x100.png", location: "Dépôt B", "data-ai-hint": "milk gallon" },
  { id: "prod_3", name: "Sourdough Bread", sku: "BKY-BRD-01", category: "Bakery", stock: 50, price: 4.99, image: "https://placehold.co/100x100.png", location: "Dépôt A", "data-ai-hint": "sourdough bread" },
  { id: "prod_4", name: "Free-Range Eggs (Dozen)", sku: "DRY-EGG-01", category: "Dairy", stock: 120, price: 4.20, image: "https://placehold.co/100x100.png", location: "Dépôt B", "data-ai-hint": "egg carton" },
  { id: "prod_5", name: "Avocado Hass", sku: "FRT-AVO-01", category: "Fruits", stock: 200, price: 0.99, image: "https://placehold.co/100x100.png", location: "Dépôt A", "data-ai-hint": "avocado fruit" },
  { id: "prod_6", name: "Chicken Breast (1 lb)", sku: "MET-CHK-01", category: "Meat", stock: 60, price: 5.75, image: "https://placehold.co/100x100.png", location: "En livraison", "data-ai-hint": "chicken breast" },
  { id: "prod_7", name: "Spinach (Bag)", sku: "VGT-SPN-01", category: "Vegetables", stock: 90, price: 2.50, image: "https://placehold.co/100x100.png", location: "Dépôt A", "data-ai-hint": "spinach bag" },
  { id: "prod_8", name: "Ground Beef (1 lb)", sku: "MET-GBF-01", category: "Meat", stock: 45, price: 6.50, image: "https://placehold.co/100x100.png", location: "En livraison", "data-ai-hint": "ground beef" },
];

export const initialSales: Sale[] = [
  { id: "sale_1", productName: "Organic Bananas", quantity: 5, totalPrice: 6.25, date: "2023-10-26T10:00:00Z", soldBy: "Employé de point de vente" },
  { id: "sale_2", productName: "Sourdough Bread", quantity: 2, totalPrice: 9.98, date: "2023-10-26T10:05:00Z", soldBy: "Employé de point de vente" },
  { id: "sale_3", productName: "Whole Milk (1 Gallon)", quantity: 1, totalPrice: 3.50, date: "2023-10-26T10:15:00Z", soldBy: "Employé de point de vente" },
  { id: "sale_4", productName: "Free-Range Eggs (Dozen)", quantity: 3, totalPrice: 12.60, date: "2023-10-25T14:30:00Z", soldBy: "Employé de point de vente" },
  { id: "sale_5", productName: "Avocado Hass", quantity: 10, totalPrice: 9.90, date: "2023-10-25T15:00:00Z", soldBy: "Employé de point de vente" },
];
