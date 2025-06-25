# Cahier des Charges - Application StockSync

## 1. Introduction et Objectif du Projet

**StockSync** est une application web conçue pour la gestion centralisée des stocks, des ventes, des transferts logistiques et de la facturation pour une entreprise de distribution. L'objectif principal est de fournir une interface unifiée et intuitive pour suivre les mouvements de produits depuis le dépôt central jusqu'aux points de vente ou aux clients finaux, tout en gérant les aspects financiers associés.

L'application s'adresse principalement aux administrateurs et aux gestionnaires pour leur offrir une vision claire et en temps réel de l'ensemble des opérations.

---

## 2. Périmètre Fonctionnel

### 2.1. Gestion des Utilisateurs et Authentification
- **Connexion sécurisée :** L'accès à l'application est protégé par un système de connexion.
- **Rôle unique (actuellement) :** Un seul rôle "Administrateur" est implémenté avec des identifiants fixes (`login: admin`, `mot de passe: admin123`).
- **Menu de navigation adaptatif :** Le menu latéral affiche les sections accessibles en fonction du rôle de l'utilisateur.

### 2.2. Tableau de Bord Principal (`/dashboard`)
- **Vue d'ensemble :** Affiche des indicateurs de performance clés (KPIs) sous forme de cartes :
    - Stock total
    - Revenu total
    - Nombre total d'articles vendus
- **Statistiques par produit :** Un sélecteur permet de choisir un produit pour afficher ses stocks détaillés (dépôt, espace de vente, en livraison, défectueux).
- **Graphique des niveaux de stock :** Un graphique à barres visualise la quantité en stock pour chaque produit.
- **Ventes récentes :** Une liste des 5 dernières transactions de vente est affichée.

### 2.3. Gestion de l'Inventaire (`/dashboard/stock`)
- **Liste des produits :** Affiche tous les produits dans un tableau de données.
- **Fonctionnalités du tableau :**
    - Tri par colonnes (stock, date d'ajout).
    - Filtre par nom de produit.
- **Modification en ligne :** Possibilité de modifier directement le nom, le type et le stock d'un produit dans le tableau.
- **Ajout de produit :** Un formulaire dans une boîte de dialogue permet d'ajouter un nouveau produit avec son nom, type, quantité initiale, prix et date d'ajout.
- **Suppression de produit :** Chaque produit peut être supprimé via un menu d'actions.
- **Export CSV :** Une fonctionnalité permet d'exporter la liste complète des produits au format CSV.

### 2.4. Gestion des Transferts (`/dashboard/pos` et `/dashboard/delivery`)
- **Dispatch de stock (`/dashboard/pos`) :**
    - Permet de transférer une quantité de produits depuis le stock du dépôt vers :
        - Un **Point de Vente** (transfert interne).
        - Une **Société de Livraison** (vente externe).
    - Un formulaire de transfert s'ouvre pour chaque produit.
- **Manifeste de livraison (`/dashboard/delivery`) :**
    - Affiche tous les transferts en statut "En attente".
    - **Actions différenciées :**
        - Pour un Point de Vente : Bouton **"Envoyer"**. Le stock passe de "en livraison" à "en espace de vente".
        - Pour une Société de Livraison : Bouton **"Livrer"**. Le stock est déduit et une vente est enregistrée, impactant la caisse.
    - **Gestion des retours :** Un article en transit peut être marqué comme "Retourné" (réintégré au stock dépôt) ou "Endommagé" (déduit du stock total).
    - **Historique :** Affiche des listes séparées pour les articles retournés/endommagés et les transferts effectués.

### 2.5. Gestion de la Facturation (`/dashboard/facturation`)
- **Liste des factures :** Affiche toutes les factures avec leur numéro, client, montant, date et statut.
- **Création de facture :** Une page dédiée permet de :
    - Saisir les informations du client.
    - Définir les dates de facturation et d'échéance.
    - Ajouter des articles de la facture à partir de la liste des produits.
    - Calcul automatique du sous-total, de la TVA (19%) et du total.
- **Gestion des statuts :**
    - Le statut d'une facture peut être modifié ("En attente", "Payée", "En retard") via un menu d'actions.
    - Lorsqu'une facture est marquée comme **"Payée"**, son montant total est automatiquement ajouté comme revenu dans la Caisse.
- **Téléchargement unitaire :** Chaque facture peut être téléchargée individuellement au format CSV.

### 2.6. Gestion de la Caisse (`/dashboard/caisse`)
- **Synthèse financière :** Affiche des cartes avec :
    - Revenus des Ventes (incluant les factures payées).
    - Autres Entrées (dépôts manuels).
    - Dépenses.
    - Solde final en caisse.
- **Journal des transactions :**
    - Liste toutes les opérations financières (dépôts, dépenses, paiements de factures).
    - Possibilité d'ajouter manuellement des dépenses ou des fonds en caisse.

---

## 3. Exigences Non-Fonctionnelles

- **Stack Technique :**
    - **Frontend :** Next.js, React, TypeScript
    - **Style :** Tailwind CSS, composants ShadCN UI
    - **Gestion d'état :** React Context API
- **Interface Utilisateur (UI) :**
    - L'interface doit être claire, moderne et responsive (adaptée aux ordinateurs et appareils mobiles).
    - Le design doit être cohérent sur l'ensemble de l'application.
- **Performance :** L'application doit être rapide et réactive, sans latence perceptible lors de la navigation ou des interactions.
- **Compatibilité :** L'application doit fonctionner sur les dernières versions des navigateurs web modernes (Chrome, Firefox, Safari, Edge).

---

## 4. Évolutions Possibles

- **Intégration d'une base de données :** Remplacer les données statiques par une véritable base de données (ex: Firebase Firestore, PostgreSQL) pour la persistance des données.
- **Génération de PDF :** Implémenter la génération de factures au format PDF.
- **Gestion des rôles étendue :** Développer les fonctionnalités pour les rôles "depot", "delivery", et "pos" avec des permissions spécifiques.
- **Notifications :** Ajouter un système de notifications pour les stocks bas ou les factures en retard.
- **Thème sombre/clair :** Activer le changement de thème dans les paramètres.
