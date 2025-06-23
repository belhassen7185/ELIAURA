"use client";

import { createContext, useState, ReactNode, useEffect } from "react";
import { User, UserRole } from "@/types";
import { users } from "@/lib/data";

interface AuthContextType {
  user: User | null;
  login: (role: UserRole) => void;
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

  const login = (role: UserRole) => {
    const userToLogin = users[role];
    if (userToLogin) {
      localStorage.setItem("stocksync_user", JSON.stringify(userToLogin));
      setUser(userToLogin);
    }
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
