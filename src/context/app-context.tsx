"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

type Role = "public" | "private" | "dispatcher" | "consumer" | "qr-generator" | "cartera-clientes";

interface AppContextType {
  role: Role;
  internalRole: string;
  nickname: string;
  setRole: (role: Role) => void;
  folio: string;
  isLoggedIn: boolean;
  login: (role: Role, internalRole: string, nickname: string) => void;
  logout: () => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: React.ReactNode }) {
  const [role, setRole] = useState<Role>("public");
  const [internalRole, setInternalRole] = useState<string>("");
  const [nickname, setNickname] = useState<string>("");
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [folio, setFolio] = useState<string>("");

  useEffect(() => {
    setFolio("F-" + Math.random().toString(36).substr(2, 9).toUpperCase());
  }, []);

  const login = (newRole: Role, intRole: string, nick: string) => {
    setRole(newRole);
    setInternalRole(intRole);
    setNickname(nick);
    setIsLoggedIn(true);
  };

  const logout = () => {
    setIsLoggedIn(false);
    setInternalRole("");
    setNickname("");
  };

  return (
    <AppContext.Provider value={{ role, internalRole, nickname, setRole, folio, isLoggedIn, login, logout }}>
      {children}
    </AppContext.Provider>
  );
}

export function useAppContext() {
  const context = useContext(AppContext);
  if (!context) throw new Error("useAppContext must be used within AppProvider");
  return context;
}
