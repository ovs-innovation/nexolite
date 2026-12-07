"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import {
  BrandSettings,
  CATEGORY_CARDS,
  CategoryInfo,
  DEFAULT_BRAND_SETTINGS,
  Enquiry,
  INITIAL_PRODUCTS,
  Product,
} from "@/data/nexoliteData";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

interface BrandContextValue {
  brand: BrandSettings;
  categories: CategoryInfo[];
  products: Product[];
  addEnquiry: (
    enquiry: Omit<Enquiry, "id" | "status" | "createdAt">
  ) => Promise<Enquiry>;
}

const BrandContext = createContext<BrandContextValue | undefined>(undefined);

export function BrandProvider({ children }: { children: React.ReactNode }) {
  const [brand, setBrand] = useState<BrandSettings>(DEFAULT_BRAND_SETTINGS);
  const [categories, setCategories] = useState<CategoryInfo[]>(CATEGORY_CARDS);
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);

  useEffect(() => {
    let active = true;
    async function loadPublicData() {
      try {
        const [brandRes, catRes, prodRes] = await Promise.all([
          fetch(`${API_URL}/api/brand`, { cache: "no-store" }),
          fetch(`${API_URL}/api/categories`, { cache: "no-store" }),
          fetch(`${API_URL}/api/products`, { cache: "no-store" }),
        ]);
        if (!active) return;
        if (brandRes.ok) setBrand(await brandRes.json());
        if (catRes.ok) setCategories(await catRes.json());
        if (prodRes.ok) setProducts(await prodRes.json());
      } catch {
        // Keep seeded fallback data when backend is offline
      }
    }
    loadPublicData();
    window.addEventListener("focus", loadPublicData);
    return () => {
      active = false;
      window.removeEventListener("focus", loadPublicData);
    };
  }, []);

  const addEnquiry = async (
    enquiry: Omit<Enquiry, "id" | "status" | "createdAt">
  ): Promise<Enquiry> => {
    try {
      const res = await fetch(`${API_URL}/api/enquiries`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(enquiry),
      });
      if (res.ok) {
        return (await res.json()) as Enquiry;
      }
    } catch {
      // Fallback if backend is offline
    }
    return {
      ...enquiry,
      id: `ENQ-${Math.floor(1050 + Math.random() * 8900)}`,
      status: "New",
      createdAt: new Date().toISOString().slice(0, 10),
    };
  };

  return (
    <BrandContext.Provider value={{ brand, categories, products, addEnquiry }}>
      {children}
    </BrandContext.Provider>
  );
}

export function useBrand() {
  const ctx = useContext(BrandContext);
  if (!ctx) {
    throw new Error("useBrand must be used within a BrandProvider");
  }
  return ctx;
}
