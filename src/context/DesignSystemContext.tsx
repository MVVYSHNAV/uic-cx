"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

type DesignMode = "brutalist" | "luxury";

interface DesignSystemContextType {
  design: DesignMode;
  setDesign: (mode: DesignMode) => void;
  toggleDesign: () => void;
}

const DesignSystemContext = createContext<DesignSystemContextType | undefined>(undefined);

export function DesignSystemProvider({ children }: { children: React.ReactNode }) {
  const [design, setDesignState] = useState<DesignMode>("luxury");
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    // Read from localStorage
    const saved = localStorage.getItem("uic-design-mode") as DesignMode;
    if (saved === "brutalist" || saved === "luxury") {
      setDesignState(saved);
      document.documentElement.classList.add(saved === "luxury" ? "luxury-mode" : "brutalist-mode");
      document.documentElement.classList.remove(saved === "luxury" ? "brutalist-mode" : "luxury-mode");
    } else {
      document.documentElement.classList.add("luxury-mode");
      document.documentElement.classList.remove("brutalist-mode");
    }
    setMounted(true);
  }, []);

  const setDesign = (mode: DesignMode) => {
    setDesignState(mode);
    localStorage.setItem("uic-design-mode", mode);
    if (mode === "luxury") {
      document.documentElement.classList.add("luxury-mode");
      document.documentElement.classList.remove("brutalist-mode");
    } else {
      document.documentElement.classList.add("brutalist-mode");
      document.documentElement.classList.remove("luxury-mode");
    }
  };

  const toggleDesign = () => {
    setDesign(design === "brutalist" ? "luxury" : "brutalist");
  };

  return (
    <DesignSystemContext.Provider value={{ design, setDesign, toggleDesign }}>
      {children}
    </DesignSystemContext.Provider>
  );
}

export function useDesignSystem() {
  const context = useContext(DesignSystemContext);
  if (!context) {
    throw new Error("useDesignSystem must be used within a DesignSystemProvider");
  }
  return context;
}
