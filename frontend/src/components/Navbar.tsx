"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ClipboardList,
  Mail,
  Menu,
  Phone,
  Search,
  X,
} from "lucide-react";
import { NexoliteLogo } from "./NexoliteLogo";
import { useBrand } from "@/context/BrandContext";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/products", label: "Products" },
  { href: "/blogs", label: "Blogs" },
  { href: "/contact", label: "Contact Us" },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { products, brand, quoteCount, setQuoteDrawerOpen } = useBrand();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchFocused, setSearchFocused] = useState(false);
  const [searchText, setSearchText] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const searchBoxRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 10);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        searchBoxRef.current &&
        !searchBoxRef.current.contains(e.target as Node)
      ) {
        setSearchFocused(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const liveMatches = useMemo(() => {
    const q = searchText.trim().toLowerCase();
    if (!q) return [];
    return products
      .filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.sku.toLowerCase().includes(q) ||
          p.category.toLowerCase().includes(q)
      )
      .slice(0, 5);
  }, [products, searchText]);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSearchFocused(false);
    setMobileOpen(false);
    const trimmed = searchText.trim();
    router.push(
      trimmed ? `/products?q=${encodeURIComponent(trimmed)}` : "/products"
    );
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-shadow duration-300 ${
        scrolled ? "shadow-md" : ""
      }`}
    >
      {/* Top Dark Contact Strip */}
      <div className="bg-[#111317] text-white/85 text-[11.5px]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 h-9 flex items-center justify-between gap-4">
          <div className="flex items-center gap-4 sm:gap-6 min-w-0">
            <a
              href={`mailto:${brand.contactEmail}`}
              className="inline-flex items-center gap-1.5 hover:text-[#EA580C] transition-colors truncate"
            >
              <Mail className="h-3.5 w-3.5 text-[#EA580C] shrink-0" />
              <span className="truncate">{brand.contactEmail}</span>
            </a>
            <a
              href={`tel:${brand.contactPhone}`}
              className="hidden sm:inline-flex items-center gap-1.5 hover:text-[#EA580C] transition-colors whitespace-nowrap"
            >
              <Phone className="h-3.5 w-3.5 text-[#EA580C] shrink-0" />
              <span>{brand.contactPhone}</span>
            </a>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <span className="hidden md:inline-flex items-center gap-1.5 text-white/70">
              <span className="h-1.5 w-1.5 rounded-full bg-[#EA580C]" />
              24/7 AOG &amp; B2B Supply
            </span>
            <Link
              href="/contact"
              className="font-medium text-white hover:text-[#EA580C] transition-colors"
            >
              Request Quote
            </Link>
          </div>
        </div>
      </div>

      {/* Main White Navbar */}
      <div className="bg-white/95 backdrop-blur-md border-b border-black/[0.06]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex h-[68px] sm:h-[76px] items-center justify-between gap-4 lg:gap-8">
            {/* LEFT: NEXOLITE Logo */}
            <Link
              href="/"
              className="flex items-center shrink-0 focus:outline-none"
            >
              <NexoliteLogo variant="light" size="md" />
            </Link>

            {/* CENTER: Wide Pill Search Bar */}
            <div
              ref={searchBoxRef}
              className="relative hidden md:block flex-1 max-w-md lg:max-w-lg"
            >
              <form
                onSubmit={handleSearchSubmit}
                className="flex items-center rounded-full border border-black/[0.1] bg-[#F4F5F7] pl-4 pr-1 py-1 focus-within:bg-white focus-within:border-[#EA580C] transition-all"
              >
                <input
                  type="text"
                  value={searchText}
                  onFocus={() => setSearchFocused(true)}
                  onChange={(e) => {
                    setSearchText(e.target.value);
                    setSearchFocused(true);
                  }}
                  placeholder="Search Products, Part Numbers..."
                  className="flex-1 bg-transparent text-xs sm:text-sm text-[#111317] placeholder:text-[#7C828E] focus:outline-none"
                />
                <button
                  type="submit"
                  aria-label="Search products"
                  className="inline-flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full bg-[#EA580C] hover:bg-[#C2410C] text-white transition-colors shrink-0 cursor-pointer"
                >
                  <Search className="h-4 w-4" />
                </button>
              </form>

              {searchFocused && searchText.trim().length > 0 && (
                <div className="absolute left-0 right-0 mt-2 rounded-2xl bg-white border border-black/[0.08] shadow-xl overflow-hidden divide-y divide-black/[0.05] z-50">
                  {liveMatches.length === 0 ? (
                    <div className="px-4 py-3 text-xs text-[#7C828E] flex items-center justify-between">
                      <span>No matching SKU for &ldquo;{searchText}&rdquo;</span>
                      <Link
                        href="/contact"
                        onClick={() => setSearchFocused(false)}
                        className="font-semibold text-[#EA580C]"
                      >
                        Request RFQ &rarr;
                      </Link>
                    </div>
                  ) : (
                    liveMatches.map((item) => (
                      <Link
                        key={item.id}
                        href={`/products/${item.id}`}
                        onClick={() => setSearchFocused(false)}
                        className="flex items-center gap-3 px-4 py-2.5 hover:bg-[#F4F5F7] transition-colors"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-9 w-9 rounded-lg object-cover bg-[#ECEEF2] shrink-0"
                        />
                        <div className="min-w-0 flex-1">
                          <p className="text-xs font-semibold text-[#111317] truncate">
                            {item.name}
                          </p>
                          <p className="font-mono text-[11px] text-[#EA580C]">
                            {item.sku}
                          </p>
                        </div>
                      </Link>
                    ))
                  )}
                </div>
              )}
            </div>

            {/* RIGHT: Nav Links + Quote Basket + Mobile Toggle */}
            <div className="flex items-center gap-3 lg:gap-6 shrink-0">
              <nav
                className="hidden lg:flex items-center gap-6"
                aria-label="Main navigation"
              >
                {NAV_LINKS.map((link) => {
                  const active =
                    link.href === "/"
                      ? pathname === "/"
                      : pathname.startsWith(link.href);
                  return (
                    <Link
                      key={link.href}
                      href={link.href}
                      className={`relative py-2 text-[13px] font-semibold transition-colors ${
                        active
                          ? "text-[#EA580C]"
                          : "text-[#4E535E] hover:text-[#111317]"
                      }`}
                    >
                      {link.label}
                      {active && (
                        <span className="absolute inset-x-0 bottom-0 h-0.5 rounded-full bg-[#EA580C]" />
                      )}
                    </Link>
                  );
                })}
              </nav>

              <button
                type="button"
                onClick={() => setQuoteDrawerOpen(true)}
                className="inline-flex items-center gap-2 rounded-full bg-[#F4F5F7] hover:bg-[#E7EAF0] pl-3 sm:pl-3.5 pr-1.5 py-1.5 text-xs font-semibold text-[#111317] transition-colors cursor-pointer"
              >
                <span className="hidden sm:inline">Quote</span>
                <span className="inline-flex h-7 w-7 sm:h-8 sm:min-w-8 sm:px-2 items-center justify-center gap-1 rounded-full bg-gradient-to-br from-[#FF8A1E] to-[#EA580C] text-white shadow-xs">
                  <ClipboardList className="h-3.5 w-3.5" />
                  {quoteCount > 0 && (
                    <span className="text-[11px] font-bold">{quoteCount}</span>
                  )}
                </span>
              </button>

              <button
                type="button"
                onClick={() => setMobileOpen((prev) => !prev)}
                aria-label="Toggle menu"
                className="lg:hidden inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#F4F5F7] text-[#111317]"
              >
                {mobileOpen ? (
                  <X className="h-4 w-4" />
                ) : (
                  <Menu className="h-4 w-4" />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile Nav Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-b border-black/[0.06] bg-white px-4 py-4 space-y-3 shadow-lg">
          <form
            onSubmit={handleSearchSubmit}
            className="md:hidden flex items-center rounded-full border border-black/[0.1] bg-[#F4F5F7] pl-4 pr-1 py-1"
          >
            <input
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Search Products or P/N..."
              className="flex-1 bg-transparent text-sm text-[#111317] placeholder:text-[#7C828E] focus:outline-none"
            />
            <button
              type="submit"
              aria-label="Search"
              className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[#EA580C] text-white shrink-0"
            >
              <Search className="h-4 w-4" />
            </button>
          </form>

          <div className="space-y-1">
            {NAV_LINKS.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className={`block rounded-xl px-3.5 py-2.5 text-sm font-semibold ${
                    active
                      ? "bg-[#FFF6EC] text-[#EA580C]"
                      : "text-[#111317] hover:bg-[#F4F5F7]"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
