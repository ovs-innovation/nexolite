"use client";

import React, { createContext, useContext, useEffect, useState } from "react";
import {
  AboutPageSettings,
  BlogPost,
  BrandSettings,
  CareerPageSettings,
  CATEGORY_CARDS,
  CategoryInfo,
  ContactPageSettings,
  DEFAULT_ABOUT_PAGE,
  DEFAULT_BLOGS,
  DEFAULT_BRAND_SETTINGS,
  DEFAULT_CAREER_PAGE,
  DEFAULT_CAREERS,
  DEFAULT_CONTACT_PAGE,
  DEFAULT_DISTRIBUTORS,
  DEFAULT_HERO_SLIDES,
  DEFAULT_HOME_SECTIONS,
  DistributorSettings,
  Enquiry,
  HeroSlide,
  HomeSectionsSettings,
  INITIAL_PRODUCTS,
  JobOpening,
  Product,
} from "@/data/nexoliteData";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";
const QUOTE_STORAGE_KEY = "nexolite_quote_cart_v1";
const USER_TOKEN_KEY = "nexolite_user_jwt";
const USER_PROFILE_KEY = "nexolite_user_profile_v1";

export interface PublicUser {
  id: string;
  name: string;
  company: string;
  email: string;
  phone: string;
  createdAt: string;
}

export interface QuoteItem {
  product: Product;
  quantity: number;
}

interface BrandContextValue {
  brand: BrandSettings;
  categories: CategoryInfo[];
  heroSlides: HeroSlide[];
  blogs: BlogPost[];
  careers: JobOpening[];
  careerPage: CareerPageSettings;
  aboutPage: AboutPageSettings;
  contactPage: ContactPageSettings;
  distributors: DistributorSettings;
  homeSections: HomeSectionsSettings;
  products: Product[];
  user: PublicUser | null;
  authReady: boolean;
  requestUserOtp: (payload: {
    email: string;
    purpose: "login" | "register";
  }) => Promise<{ message: string }>;
  verifyUserOtp: (payload: {
    email: string;
    otp: string;
    purpose: "login" | "register";
    name?: string;
    company?: string;
    phone?: string;
  }) => Promise<PublicUser>;
  logoutUser: () => void;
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
  const [careers, setCareers] = useState<JobOpening[]>(DEFAULT_CAREERS);
  const [careerPage, setCareerPage] =
    useState<CareerPageSettings>(DEFAULT_CAREER_PAGE);
  const [aboutPage, setAboutPage] =
    useState<AboutPageSettings>(DEFAULT_ABOUT_PAGE);
  const [contactPage, setContactPage] =
    useState<ContactPageSettings>(DEFAULT_CONTACT_PAGE);
  const [distributors, setDistributors] =
    useState<DistributorSettings>(DEFAULT_DISTRIBUTORS);
  const [homeSections, setHomeSections] =
    useState<HomeSectionsSettings>(DEFAULT_HOME_SECTIONS);
  const [products, setProducts] = useState<Product[]>(INITIAL_PRODUCTS);
  const [user, setUser] = useState<PublicUser | null>(null);
  const [authReady, setAuthReady] = useState(false);
  const [quoteItems, setQuoteItems] = useState<QuoteItem[]>([]);
  const [isQuoteDrawerOpen, setQuoteDrawerOpen] = useState(false);

  // Hydrate persisted user session
  useEffect(() => {
    let active = true;
    async function hydrateUser() {
      try {
        const savedToken = window.localStorage.getItem(USER_TOKEN_KEY);
        const savedUser = window.localStorage.getItem(USER_PROFILE_KEY);
        if (savedUser) {
          setUser(JSON.parse(savedUser) as PublicUser);
        }
        if (!savedToken) {
          if (active) setAuthReady(true);
          return;
        }
        const res = await fetch(`${API_URL}/api/users/me`, {
          headers: { Authorization: `Bearer ${savedToken}` },
          cache: "no-store",
        });
        if (!active) return;
        if (res.ok) {
          const data = (await res.json()) as { user: PublicUser };
          setUser(data.user);
          window.localStorage.setItem(
            USER_PROFILE_KEY,
            JSON.stringify(data.user)
          );
        } else if (res.status === 401 || res.status === 403) {
          window.localStorage.removeItem(USER_TOKEN_KEY);
          window.localStorage.removeItem(USER_PROFILE_KEY);
          setUser(null);
        }
      } catch {
        // Ignore network errors while backend is offline
      } finally {
        if (active) setAuthReady(true);
      }
    }
    hydrateUser();
    return () => {
      active = false;
    };
  }, []);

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
        const [
          brandRes,
          catRes,
          prodRes,
          slidesRes,
          blogsRes,
          careersRes,
          careerPageRes,
          aboutPageRes,
          contactPageRes,
          distRes,
          homeSectionsRes,
        ] = await Promise.all([
          fetch(`${API_URL}/api/brand`, { cache: "no-store" }),
          fetch(`${API_URL}/api/categories`, { cache: "no-store" }),
          fetch(`${API_URL}/api/products`, { cache: "no-store" }),
          fetch(`${API_URL}/api/hero-slides`, { cache: "no-store" }),
          fetch(`${API_URL}/api/blogs`, { cache: "no-store" }),
          fetch(`${API_URL}/api/careers`, { cache: "no-store" }),
          fetch(`${API_URL}/api/career-page`, { cache: "no-store" }),
          fetch(`${API_URL}/api/about-page`, { cache: "no-store" }),
          fetch(`${API_URL}/api/contact-page`, { cache: "no-store" }),
          fetch(`${API_URL}/api/distributors`, { cache: "no-store" }),
          fetch(`${API_URL}/api/home-sections`, { cache: "no-store" }),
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
        if (careersRes.ok) {
          const data = (await careersRes.json()) as JobOpening[];
          if (Array.isArray(data)) setCareers(data);
        }
        if (careerPageRes.ok) {
          const data = (await careerPageRes.json()) as CareerPageSettings;
          if (data && data.title) setCareerPage(data);
        }
        if (aboutPageRes.ok) {
          const data = (await aboutPageRes.json()) as AboutPageSettings;
          if (data && data.heroTitle) setAboutPage(data);
        }
        if (contactPageRes.ok) {
          const data = (await contactPageRes.json()) as ContactPageSettings;
          if (data && data.heroTitle) setContactPage(data);
        }
        if (distRes.ok) {
          const data = (await distRes.json()) as DistributorSettings;
          if (data && Array.isArray(data.items)) setDistributors(data);
        }
        if (homeSectionsRes.ok) {
          const data = (await homeSectionsRes.json()) as HomeSectionsSettings;
          if (data && Array.isArray(data.achievements)) setHomeSections(data);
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

  const requestUserOtp = async (payload: {
    email: string;
    purpose: "login" | "register";
  }): Promise<{ message: string }> => {
    const res = await fetch(`${API_URL}/api/users/request-otp`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(data.error || "Unable to send OTP");
    }
    return {
      message:
        typeof data.message === "string"
          ? data.message
          : "Verification code sent to your email.",
    };
  };

  const verifyUserOtp = async (payload: {
    email: string;
    otp: string;
    purpose: "login" | "register";
    name?: string;
    company?: string;
    phone?: string;
  }): Promise<PublicUser> => {
    const res = await fetch(`${API_URL}/api/users/verify-otp`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
      throw new Error(data.error || "OTP verification failed");
    }
    window.localStorage.setItem(USER_TOKEN_KEY, data.token);
    window.localStorage.setItem(USER_PROFILE_KEY, JSON.stringify(data.user));
    setUser(data.user as PublicUser);
    return data.user as PublicUser;
  };

  const logoutUser = () => {
    window.localStorage.removeItem(USER_TOKEN_KEY);
    window.localStorage.removeItem(USER_PROFILE_KEY);
    setUser(null);
  };

  const addEnquiry = async (
    enquiry: Omit<Enquiry, "id" | "status" | "createdAt">
  ): Promise<Enquiry> => {
    const token = window.localStorage.getItem(USER_TOKEN_KEY);
    if (!token) {
      const nextUrl = encodeURIComponent(
        `${window.location.pathname}${window.location.search}`,
      );
      window.location.assign(`/login?next=${nextUrl}&reason=enquiry`);
      throw new Error("Please sign in or register before sending an enquiry.");
    }

    const res = await fetch(`${API_URL}/api/enquiries`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${token}`,
      },
      body: JSON.stringify(enquiry),
    });
    if (res.status === 401 || res.status === 403) {
      logoutUser();
      const nextUrl = encodeURIComponent(
        `${window.location.pathname}${window.location.search}`,
      );
      window.location.assign(`/login?next=${nextUrl}&reason=enquiry`);
      throw new Error("Please sign in again to send your enquiry.");
    }
    const data = (await res.json().catch(() => ({}))) as
      | Enquiry
      | { error?: string };
    if (!res.ok) {
      throw new Error(
        "error" in data && data.error
          ? data.error
          : "Could not send your enquiry. Please try again.",
      );
    }
    return data as Enquiry;
  };

  return (
    <BrandContext.Provider
      value={{
        brand,
        categories,
        heroSlides,
        blogs,
        careers,
        careerPage,
        aboutPage,
        contactPage,
        distributors,
        homeSections,
        products,
        user,
        authReady,
        requestUserOtp,
        verifyUserOtp,
        logoutUser,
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
