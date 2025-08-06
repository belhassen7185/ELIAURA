
"use client";

import { createContext, useState, ReactNode, useEffect } from "react";
import { User as FirebaseUser, onAuthStateChanged, signInWithEmailAndPassword, signOut, EmailAuthProvider, reauthenticateWithCredential, createUserWithEmailAndPassword } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { User } from "@/types";

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<void>;
  reauthenticate: (password: string) => Promise<boolean>;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

const mapFirebaseUserToAppUser = (firebaseUser: FirebaseUser): User => {
    const email = firebaseUser.email || "no-email@example.com";
    let role: User['role'] = "pos"; // default role
    let name = "Point de Vente";
    if (email.startsWith('admin')) {
        role = "admin";
        name = "Administrateur";
    } else if (email.startsWith('depot')) {
        role = "depot";
        name = "Personnel Dépôt";
    } else if (email.startsWith('livreur')) {
        role = "delivery";
        name = "Livreur";
    }

    return {
        name,
        email,
        role,
        avatar: firebaseUser.photoURL || `https://placehold.co/100x100.png?text=${name.charAt(0).toUpperCase()}`
    };
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (firebaseUser) => {
      if (firebaseUser) {
        setUser(mapFirebaseUserToAppUser(firebaseUser));
      } else {
        setUser(null);
      }
      setLoading(false);
    }, (error) => {
        console.error("Auth Error:", error);
        setLoading(false);
    });

    return () => unsubscribe();
  }, []);

  const login = async (email: string, password: string) => {
    setLoading(true);
    try {
      await signInWithEmailAndPassword(auth, email, password);
      return { success: true };
    } catch (error: any) {
        if (error.code === 'auth/user-not-found') {
            // If user does not exist, try to create a new one
            try {
                await createUserWithEmailAndPassword(auth, email, password);
                return { success: true };
            } catch (creationError: any) {
                setLoading(false);
                let errorMessage = "Erreur lors de la création du compte.";
                 switch (creationError.code) {
                    case 'auth/email-already-in-use':
                        errorMessage = "Cette adresse e-mail est déjà utilisée.";
                        break;
                    case 'auth/invalid-email':
                        errorMessage = "L'adresse e-mail n'est pas valide.";
                        break;
                    case 'auth/weak-password':
                        errorMessage = "Le mot de passe est trop faible. Il doit contenir au moins 6 caractères.";
                        break;
                    default:
                         console.error("Firebase Creation Error:", creationError);
                         errorMessage = "Une erreur technique est survenue lors de la création du compte.";
                         break;
                 }
                return { success: false, error: errorMessage };
            }
        }

       setLoading(false);
       let errorMessage = "Une erreur inconnue est survenue.";
       switch (error.code) {
         case 'auth/invalid-email':
         case 'auth/invalid-credential':
         case 'auth/wrong-password':
           errorMessage = "L'email ou le mot de passe est incorrect.";
           break;
         case 'auth/network-request-failed':
             errorMessage = "Erreur de réseau. Veuillez vérifier votre connexion.";
             break;
         case 'auth/invalid-api-key':
         case 'auth/missing-api-key':
         case 'auth/invalid-app-id':
             errorMessage = "Erreur de configuration Firebase. Avez-vous bien rempli vos clés dans src/lib/firebase.ts ?";
             break;
         default:
             console.error("Firebase Auth Error:", error);
             errorMessage = "Une erreur technique est survenue. Consultez la console pour plus de détails."
             break;
       }
       return { success: false, error: errorMessage };
    }
  };

  const logout = async () => {
    await signOut(auth);
    setUser(null);
  };
  
  const reauthenticate = async (password: string): Promise<boolean> => {
    const currentUser = auth.currentUser;
    if (!currentUser || !currentUser.email) return false;
    
    const credential = EmailAuthProvider.credential(currentUser.email, password);
    try {
      await reauthenticateWithCredential(currentUser, credential);
      return true;
    } catch (error) {
      console.error("Re-authentication failed:", error);
      return false;
    }
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, reauthenticate }}>
      {children}
    </AuthContext.Provider>
  );
};
