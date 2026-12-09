"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import {
  BlogPost,
  BrandSettings,
  CATEGORY_CARDS,
  CategoryInfo,
  DEFAULT_BLOGS,
  DEFAULT_BRAND_SETTINGS,
  DEFAULT_HERO_SLIDES,
  Enquiry,
  HeroSlide,
  INITIAL_PRODUCTS,
  Product,
} from "@/data/nexoliteData";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";
const QUOTE_STORAGE_KEY = "nexolite_quote_cart_v1";

export interface QuoteItem {
  product: Product;
  quantity: number;
}

interface BrandContextValue {
  brand: BrandSettings;
  categories: CategoryInfo[];
  heroSlides: HeroSlide[];
  blogs: BlogPost[];
  products: Product[];
  quoteItems: QuoteItem[];
  quoteCount: number;
  isQuoteDrawerOpen: boolean;
  setQuoteDrawerOpen: (open: boolean) => void;
  addToQuote: (product: Product, quantity?: number) => void;
  openQuickEnquiry: (product: Product, quantity?: number) => void;
  updateQuoteQuantity: (productId: string, quantity: number) => void;
  removeFromQuote: (productId: string) => void;
  clearQuote: () => void;
  addEnquiry: (
    enquiry: Omit<Enquiry, "id" | "status" | "createdAt">
  ) => Promise<Enquiry>;
}

const BrandContext = createContext<BrandContextValue | undefined>(undefined);

export function BrandProvider({ children }: { children: React.ReactNode }) {
  const [brand, setBrand] = useState<BrandSettings>(DEFAULT_BRAND_SETTINGS);
  const [categories, setCategories] = useState<CategoryInfo[]>(CATEGORY_CARDS);
  const [heroSlides, setHeroSlides] = useState<HeroSlide[]>(DEFAULT_HERO_SLIDES);
  const [blogs, setBlogs] = useState<BlogPost[]>(DEFAULT_BLOGS);
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [quoteItems, setQuoteItems] = useState<QuoteItem[]>([]);
  const [isQuoteDrawerOpen, setQuoteDrawerOpen] = useState(false);

  // Hydrate persisted quote cart from localStorage
  useEffect(() => {
    try {
      const saved = window.localStorage.getItem(QUOTE_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved) as QuoteItem[];
        if (Array.isArray(parsed)) {
          setQuoteItems(parsed);
        }
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  useEffect(() => {
    try {
      window.localStorage.setItem(
        QUOTE_STORAGE_KEY,
        JSON.stringify(quoteItems)
      );
    } catch {
      // ignore storage errors
    }
  }, [quoteItems]);

  useEffect(() => {
    let active = true;
    async function loadPublicData() {
      try {
        const [brandRes, catRes, prodRes, slidesRes, blogsRes] =
          await Promise.all([
            fetch(`${API_URL}/api/brand`, { cache: "no-store" }),
            fetch(`${API_URL}/api/categories`, { cache: "no-store" }),
            fetch(`${API_URL}/api/products`, { cache: "no-store" }),
            fetch(`${API_URL}/api/hero-slides`, { cache: "no-store" }),
            fetch(`${API_URL}/api/blogs`, { cache: "no-store" }),
          ]);
        if (!active) return;
        if (brandRes.ok) setBrand(await brandRes.json());
        if (catRes.ok) setCategories(await catRes.json());
        if (prodRes.ok) setProducts(await prodRes.json());
        if (slidesRes.ok) {
          const data = (await slidesRes.json()) as HeroSlide[];
          if (Array.isArray(data) && data.length > 0) setHeroSlides(data);
        }
        if (blogsRes.ok) {
          const data = (await blogsRes.json()) as BlogPost[];
          if (Array.isArray(data)) setBlogs(data);
        }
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

  const addToQuote = (product: Product, quantity = 1) => {
    setQuoteItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });
  };

  const openQuickEnquiry = (product: Product, quantity = 1) => {
    setQuoteItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) return prev;
      return [...prev, { product, quantity }];
    });
    setQuoteDrawerOpen(true);
  };

  const updateQuoteQuantity = (productId: string, quantity: number) => {
    if (quantity <= 0) {
      setQuoteItems((prev) =>
        prev.filter((item) => item.product.id !== productId)
      );
      return;
    }
    setQuoteItems((prev) =>
      prev.map((item) =>
        item.product.id === productId ? { ...item, quantity } : item
      )
    );
  };

  const removeFromQuote = (productId: string) => {
    setQuoteItems((prev) =>
      prev.filter((item) => item.product.id !== productId)
    );
  };

  const clearQuote = () => setQuoteItems([]);

  const quoteCount = quoteItems.reduce((sum, item) => sum + item.quantity, 0);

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
    <BrandContext.Provider
      value={{
        brand,
        categories,
        heroSlides,
        blogs,
        products,
        quoteItems,
        quoteCount,
        isQuoteDrawerOpen,
        setQuoteDrawerOpen,
        addToQuote,
        openQuickEnquiry,
        updateQuoteQuantity,
        removeFromQuote,
        clearQuote,
        addEnquiry,
      }}
    >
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
