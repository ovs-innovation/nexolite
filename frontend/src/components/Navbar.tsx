"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { ClipboardList, Home, Menu, Phone, Search, X } from "lucide-react";
import { NexoliteLogo } from "./NexoliteLogo";
import { useBrand } from "@/context/BrandContext";

const NAV_LINKS = [
  { href: "/products", label: "Parts" },
  { href: "/#systems", label: "Systems" },
  { href: "/about", label: "About" },
  { href: "/contact", label: "Contact" },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { products, brand, quoteCount, setQuoteDrawerOpen } = useBrand();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchText, setSearchText] = useState("");
  const searchBoxRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        searchBoxRef.current &&
        !searchBoxRef.current.contains(e.target as Node)
      ) {
        setSearchOpen(false);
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
    setSearchOpen(false);
    const trimmed = searchText.trim();
    router.push(
      trimmed ? `/products?q=${encodeURIComponent(trimmed)}` : "/products"
    );
  };

  return (
    <header className="sticky top-0 z-50 bg-white/92 backdrop-blur-md border-b border-black/[0.04]">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="relative flex h-[72px] sm:h-[80px] lg:h-[86px] items-center justify-between gap-3 sm:gap-4">
          {/* LEFT: Search Circle + Minimal Links (Hero-matched geometry) */}
          <div className="flex items-center gap-4 sm:gap-6 lg:gap-8">
            <button
              type="button"
              onClick={() => setSearchOpen((prev) => !prev)}
              aria-label="Search aircraft parts"
              className="inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-[#F2F4F7] hover:bg-[#EA580C] text-[#111317] hover:text-white transition-colors shrink-0 cursor-pointer"
            >
              {searchOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Search className="h-4 w-4" />
              )}
            </button>

            <Link
              href="/"
              aria-label="Home"
              className={`inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full transition-colors shrink-0 ${
                pathname === "/"
                  ? "bg-[#EA580C] text-white"
                  : "bg-[#F2F4F7] hover:bg-[#EA580C] text-[#111317] hover:text-white"
              }`}
            >
              <Home className="h-4 w-4" />
            </Link>

            <nav
              className="hidden lg:flex items-center gap-7"
              aria-label="Main navigation"
            >
              {NAV_LINKS.map((link) => {
                const active =
                  !link.href.includes("#") && pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`text-[13px] font-medium transition-colors ${
                      active
                        ? "text-[#EA580C]"
                        : "text-[#525866] hover:text-[#111317]"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>
          </div>

          {/* CENTER: Centered NEXOLITE Mark */}
          <Link
            href="/"
            className="absolute left-1/2 -translate-x-1/2 flex items-center focus:outline-none"
          >
            <NexoliteLogo variant="light" size="md" />
          </Link>

          {/* RIGHT: Clean Sculpted White & Platinum Pill Actions */}
          <div className="flex items-center gap-2.5">
            <a
              href={`tel:${brand.contactPhone}`}
              aria-label="Call NEXOLITE 24/7 AOG Desk"
              className="hidden md:inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#F2F4F7] hover:bg-[#EA580C] text-[#111317] hover:text-white transition-colors"
            >
              <Phone className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={() => setQuoteDrawerOpen(true)}
              className="inline-flex items-center gap-2 rounded-full bg-[#F2F4F7] hover:bg-[#E7EAF0] pl-3 sm:pl-4 pr-1.5 py-1.5 text-xs font-semibold text-[#111317] transition-colors cursor-pointer"
            >
              <span className="hidden sm:inline">Quote</span>
              <span className="inline-flex h-7 w-7 sm:h-8 sm:min-w-8 sm:px-2 items-center justify-center gap-1 rounded-full bg-gradient-to-br from-[#FF8A1E] to-[#EA430A] text-white shadow-xs">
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
              className="lg:hidden inline-flex h-9 w-9 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-[#F2F4F7] text-[#111317]"
            >
              {mobileOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>

        {/* Inline Floating Search Drawer */}
        {searchOpen && (
          <div ref={searchBoxRef} className="pb-4">
            <form
              onSubmit={handleSearchSubmit}
              className="flex items-center gap-3 rounded-full bg-[#F2F4F7] px-5 py-2.5 border border-black/[0.04] focus-within:bg-white focus-within:border-[#EA580C]/40 focus-within:shadow-sm transition-all"
            >
              <Search className="h-4 w-4 text-[#7C828E]" />
              <input
                type="text"
                autoFocus
                value={searchText}
                onChange={(e) => setSearchText(e.target.value)}
                placeholder="Search part number (e.g. NX-ENG-780T), turbine, carbon brake, actuator..."
                className="flex-1 bg-transparent text-sm text-[#111317] placeholder:text-[#7C828E] focus:outline-none"
              />
              <button
                type="submit"
                className="rounded-full bg-gradient-to-r from-[#FF8A1E] to-[#EA430A] px-4 py-1.5 text-xs font-semibold text-white cursor-pointer"
              >
                Search
              </button>
            </form>

            {searchText.trim().length > 0 && (
              <div className="mt-2 rounded-[22px] bg-white border border-black/[0.06] shadow-xl overflow-hidden divide-y divide-black/[0.04]">
                {liveMatches.length === 0 ? (
                  <div className="px-5 py-4 text-xs text-[#7C828E] flex items-center justify-between">
                    <span>No listed SKU matches &ldquo;{searchText}&rdquo;.</span>
                    <Link
                      href="/contact"
                      onClick={() => setSearchOpen(false)}
                      className="font-semibold text-[#EA580C]"
                    >
                      Custom P/N RFQ &rarr;
                    </Link>
                  </div>
                ) : (
                  liveMatches.map((item) => (
                    <Link
                      key={item.id}
                      href={`/products/${item.id}`}
                      onClick={() => setSearchOpen(false)}
                      className="flex items-center gap-3.5 px-5 py-3 hover:bg-[#F7F8FA] transition-colors"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-10 w-10 rounded-xl object-cover bg-[#ECEEF2] shrink-0"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="text-xs font-semibold text-[#111317] truncate">
                          {item.name}
                        </p>
                        <p className="font-mono text-[11px] text-[#EA580C]">
                          {item.sku}
                        </p>
                      </div>
                      <span className="text-xs font-semibold text-[#111317]">
                        {item.priceRange}
                      </span>
                    </Link>
                  ))
                )}
              </div>
            )}
          </div>
        )}
      </div>

      {/* Mobile Nav Drawer */}
      {mobileOpen && (
        <div className="lg:hidden border-t border-black/[0.05] bg-white px-5 py-4 space-y-1.5 shadow-lg">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block rounded-2xl px-4 py-2.5 text-sm font-medium text-[#111317] hover:bg-[#F2F4F7]"
            >
              {link.label}
            </Link>
          ))}
        </div>
      )}
    </header>
  );
}
