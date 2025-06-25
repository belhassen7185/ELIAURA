"use client";

import { createContext, useState, ReactNode, useEffect } from "react";
import { User } from "@/types";
import { users } from "@/lib/data";

interface AuthContextType {
  user: User | null;
  login: (username: string, password: string) => boolean;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    try {
      const storedUser = localStorage.getItem("stocksync_user");
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } catch (error) {
      console.error("Failed to parse user from localStorage", error);
      localStorage.removeItem("stocksync_user");
    }
  }, []);

  const login = (username: string, password: string): boolean => {
    if (username === 'admin' && password === 'admin123') {
      const userToLogin = users["admin"];
      if (userToLogin) {
        localStorage.setItem("stocksync_user", JSON.stringify(userToLogin));
        setUser(userToLogin);
        return true;
      }
    }
    return false;
  };

  const logout = () => {
    localStorage.removeItem("stocksync_user");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};
