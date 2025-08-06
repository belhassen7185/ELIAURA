
"use client";

import { createContext, useState, ReactNode, useEffect } from "react";
import { User } from "@/types";

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<{ success: boolean; error?: string }>;
  logout: () => Promise<void>;
  reauthenticate: (password: string) => Promise<boolean>;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

const defaultAdminUser: User = {
    name: "Administrateur",
    email: "admin@eliaura.pro",
    role: "admin",
    avatar: `https://placehold.co/100x100.png?text=A`
};

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading and then set a default user
    const timer = setTimeout(() => {
      setUser(defaultAdminUser);
      setLoading(false);
    }, 500); 

    return () => clearTimeout(timer);
  }, []);

  const login = async (email: string, password: string): Promise<{ success: boolean; error?: string }> => {
    console.log("Login function is disabled.");
    return { success: true };
  };

  const logout = async () => {
    console.log("Logout function is disabled.");
  };
  
  const reauthenticate = async (password: string): Promise<boolean> => {
    console.log("Reauthenticate function is disabled.");
    return true; // Always return true when auth is disabled
  }

  return (
    <AuthContext.Provider value={{ user, loading, login, logout, reauthenticate }}>
      {children}
    </AuthContext.Provider>
  );
};
