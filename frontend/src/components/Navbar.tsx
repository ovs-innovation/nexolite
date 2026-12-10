"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  ClipboardList,
  Handshake,
  LogOut,
  Mail,
  Menu,
  Phone,
  Search,
  User,
  X,
} from "lucide-react";
import { NexoliteLogo } from "./NexoliteLogo";
import { useBrand } from "@/context/BrandContext";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/products", label: "Products" },
  { href: "/blogs", label: "Blogs" },
  { href: "/careers", label: "Careers" },
  { href: "/contact", label: "Contact Us" },
];

export function Navbar() {
  const pathname = usePathname();
  const router = useRouter();
  const { products, brand, user, logoutUser, quoteCount, setQuoteDrawerOpen } =
    useBrand();

  const [mobileOpen, setMobileOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);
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
    setMobileOpen(false);
    setSearchOpen(false);
  }, [pathname]);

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
    setMobileOpen(false);
    const trimmed = searchText.trim();
    router.push(
      trimmed ? `/products?q=${encodeURIComponent(trimmed)}` : "/products"
    );
  };

  return (
    <header
      className={`sticky top-0 z-50 transition-shadow duration-300 ${
        scrolled ? "shadow-md" : "shadow-[0_2px_15px_rgba(0,0,0,0.08)]"
      }`}
    >
      {/* Top bar — hidden on phone like Divyanshi */}
      <div className="hidden md:block bg-[#111317] text-white/85 text-[13px]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 h-10 flex items-center justify-between gap-4">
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
              className="inline-flex items-center gap-1.5 hover:text-[#EA580C] transition-colors whitespace-nowrap"
            >
              <Phone className="h-3.5 w-3.5 text-[#EA580C] shrink-0" />
              <span>{brand.contactPhone}</span>
            </a>
          </div>
          <div className="flex items-center gap-4 shrink-0">
            <Link
              href="/contact"
              className="font-semibold text-white hover:text-[#EA580C] transition-colors"
            >
              Request Quote
            </Link>
            <span className="h-3.5 w-px bg-white/20" />
            {user ? (
              <div className="inline-flex items-center gap-3">
                <Link
                  href="/login"
                  className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-[#EA580C] transition-colors"
                >
                  <User className="h-3.5 w-3.5 text-[#EA580C]" />
                  <span>{user.name.split(" ")[0]}</span>
                </Link>
                <button
                  type="button"
                  onClick={logoutUser}
                  className="inline-flex items-center gap-1 text-white/75 hover:text-[#EA580C] transition-colors cursor-pointer"
                >
                  <LogOut className="h-3 w-3" />
                  <span>Logout</span>
                </button>
              </div>
            ) : (
              <div className="inline-flex items-center gap-2.5">
                <Link
                  href="/login"
                  className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-[#EA580C] transition-colors"
                >
                  <User className="h-3.5 w-3.5 text-[#EA580C]" />
                  <span>Login</span>
                </Link>
                <span className="text-white/30">/</span>
                <Link
                  href="/register"
                  className="font-semibold text-white/85 hover:text-[#EA580C] transition-colors"
                >
                  Register
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Main white header — phone: logo | search + hamburger */}
      <div className="bg-white border-b border-black/[0.04]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="flex h-[70px] md:h-[88px] lg:h-[100px] items-center justify-between gap-3">
            <Link
              href="/"
              className="flex items-center shrink-0 focus:outline-none min-w-0"
            >
              <NexoliteLogo variant="light" size="md" />
            </Link>

            {/* Desktop search */}
            <div
              ref={searchBoxRef}
              className="relative hidden md:block flex-1 max-w-[340px] lg:max-w-[400px] xl:max-w-[340px] mx-2 lg:mx-4"
            >
              <form
                onSubmit={handleSearchSubmit}
                className="flex items-center rounded-full border border-black/[0.1] bg-[#F4F5F7] pl-4 pr-1.5 py-1.5 focus-within:bg-white focus-within:border-[#EA580C] transition-colors"
              >
                <input
                  type="text"
                  value={searchText}
                  onFocus={() => setSearchOpen(true)}
                  onChange={(e) => {
                    setSearchText(e.target.value);
                    setSearchOpen(true);
                  }}
                  placeholder="Search Products..."
                  className="flex-1 bg-transparent text-sm text-[#111317] placeholder:text-[#7C828E] focus:outline-none"
                  aria-label="Search Products"
                />
                <button
                  type="submit"
                  aria-label="Search"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-full bg-[#EA580C] hover:bg-[#C2410C] text-white transition-colors shrink-0 cursor-pointer"
                >
                  <Search className="h-4 w-4" />
                </button>
              </form>

              {searchOpen && searchText.trim().length > 0 && (
                <div className="absolute left-0 right-0 mt-2 rounded-xl bg-white border border-black/[0.08] shadow-xl overflow-hidden divide-y divide-black/[0.05] z-50">
                  {liveMatches.length === 0 ? (
                    <div className="px-4 py-3 text-xs text-[#7C828E] flex items-center justify-between gap-3">
                      <span>No matching SKU for &ldquo;{searchText}&rdquo;</span>
                      <Link
                        href="/contact"
                        onClick={() => setSearchOpen(false)}
                        className="font-semibold text-[#EA580C]"
                      >
                        Request RFQ →
                      </Link>
                    </div>
                  ) : (
                    liveMatches.map((item) => (
                      <Link
                        key={item.id}
                        href={`/products/${item.id}`}
                        onClick={() => setSearchOpen(false)}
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

            <div className="flex items-center gap-2 sm:gap-3 shrink-0">
              <nav
                className="hidden xl:flex items-center gap-4 mr-1"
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
                      className={`py-2 text-[14px] font-semibold transition-colors ${
                        active
                          ? "text-[#EA580C]"
                          : "text-[#4E535E] hover:text-[#111317]"
                      }`}
                    >
                      {link.label}
                    </Link>
                  );
                })}
              </nav>

              {/* Our Partner — desktop/tablet */}
              <Link
                href="/partners"
                className={`hidden sm:inline-flex items-center gap-1.5 rounded-md border px-2.5 py-2 text-xs font-semibold transition-colors whitespace-nowrap ${
                  pathname.startsWith("/partners")
                    ? "border-[#EA580C] bg-[#FFF6EC] text-[#EA580C]"
                    : "border-black/[0.08] bg-white text-[#111317] hover:border-[#EA580C] hover:text-[#EA580C]"
                }`}
                aria-label="Our Partner"
              >
                <Handshake className="h-4 w-4 text-[#EA580C]" />
                <span>Our Partner</span>
              </Link>

              {/* Quote — desktop/tablet only */}
              <button
                type="button"
                onClick={() => setQuoteDrawerOpen(true)}
                className="hidden sm:inline-flex items-center gap-1.5 rounded-md bg-[#F4F5F7] hover:bg-[#E7EAF0] px-2.5 py-2 text-xs font-semibold text-[#111317] transition-colors cursor-pointer"
                aria-label="Quote basket"
              >
                <ClipboardList className="h-4 w-4 text-[#EA580C]" />
                {quoteCount > 0 && (
                  <span className="min-w-5 h-5 inline-flex items-center justify-center rounded-full bg-[#EA580C] text-white text-[11px] font-bold px-1.5">
                    {quoteCount}
                  </span>
                )}
              </button>

              {/* Account / Login — desktop/tablet */}
              <Link
                href="/login"
                className="hidden sm:inline-flex items-center gap-1.5 rounded-md border border-black/[0.08] bg-white hover:border-[#EA580C] px-2.5 py-2 text-xs font-semibold text-[#111317] transition-colors"
                aria-label={user ? `Account (${user.name})` : "Buyer Login"}
              >
                <User className="h-4 w-4 text-[#EA580C]" />
                <span className="hidden lg:inline">
                  {user ? user.name.split(" ")[0] : "Login"}
                </span>
              </Link>

              {/* Phone: search icon (Divyanshi style) */}
              <button
                type="button"
                className="md:hidden inline-flex h-10 w-10 items-center justify-center text-[#222] hover:text-[#EA580C] cursor-pointer"
                aria-label="Open search"
                onClick={() => {
                  setSearchOpen((v) => !v);
                  setMobileOpen(false);
                }}
              >
                <Search className="h-5 w-5" strokeWidth={1.75} />
              </button>

              {/* Phone: bordered hamburger (Divyanshi style) */}
              <button
                type="button"
                onClick={() => {
                  setMobileOpen((prev) => !prev);
                  setSearchOpen(false);
                }}
                aria-label="Toggle navigation"
                className="xl:hidden inline-flex h-10 w-10 items-center justify-center rounded-[6px] border border-[#ced4da] text-[#222] hover:bg-[#F4F5F7] cursor-pointer"
              >
                {mobileOpen ? (
                  <X className="h-5 w-5" />
                ) : (
                  <Menu className="h-5 w-5" strokeWidth={2} />
                )}
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile search expand */}
      {searchOpen && (
        <div className="md:hidden border-b border-black/[0.06] bg-white px-4 py-3 shadow-sm">
          <form onSubmit={handleSearchSubmit} className="flex items-center gap-2">
            <input
              type="text"
              value={searchText}
              onChange={(e) => setSearchText(e.target.value)}
              placeholder="Search Products..."
              className="flex-1 rounded-full border border-black/[0.1] bg-[#F4F5F7] px-4 py-2.5 text-sm focus:border-[#EA580C] focus:outline-none"
              autoFocus
            />
            <button
              type="submit"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full bg-[#EA580C] text-white cursor-pointer"
            >
              <Search className="h-4 w-4" />
            </button>
          </form>
        </div>
      )}

      {/* Mobile nav panel */}
      {mobileOpen && (
        <div className="xl:hidden border-b border-black/[0.06] bg-white px-4 py-3 space-y-1 shadow-lg">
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
                className={`block rounded-lg px-3.5 py-3 text-[15px] font-semibold ${
                  active
                    ? "bg-[#FFF6EC] text-[#EA580C]"
                    : "text-[#111317] hover:bg-[#F4F5F7]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link
            href="/partners"
            onClick={() => setMobileOpen(false)}
            className={`flex items-center gap-2 rounded-lg px-3.5 py-3 text-[15px] font-semibold ${
              pathname.startsWith("/partners")
                ? "bg-[#FFF6EC] text-[#EA580C]"
                : "text-[#111317] hover:bg-[#F4F5F7]"
            }`}
          >
            <Handshake className="h-4 w-4 text-[#EA580C]" />
            <span>Our Partner</span>
          </Link>
          <button
            type="button"
            onClick={() => {
              setMobileOpen(false);
              setQuoteDrawerOpen(true);
            }}
            className="sm:hidden w-full text-left rounded-lg px-3.5 py-3 text-[15px] font-semibold text-[#111317] hover:bg-[#F4F5F7] cursor-pointer"
          >
            Quote Basket{quoteCount > 0 ? ` (${quoteCount})` : ""}
          </button>
          {user ? (
            <>
              <Link
                href="/login"
                onClick={() => setMobileOpen(false)}
                className="block rounded-lg px-3.5 py-3 text-[15px] font-semibold text-[#EA580C] bg-[#FFF6EC]"
              >
                Account: {user.name}
              </Link>
              <button
                type="button"
                onClick={() => {
                  logoutUser();
                  setMobileOpen(false);
                }}
                className="w-full text-left rounded-lg px-3.5 py-3 text-[15px] font-semibold text-red-600 hover:bg-red-50 cursor-pointer"
              >
                Sign Out
              </button>
            </>
          ) : (
            <div className="grid grid-cols-2 gap-2 pt-1">
              <Link
                href="/login"
                onClick={() => setMobileOpen(false)}
                className="text-center rounded-lg border border-black/[0.1] px-3.5 py-2.5 text-sm font-semibold text-[#111317] hover:bg-[#F4F5F7]"
              >
                Login
              </Link>
              <Link
                href="/register"
                onClick={() => setMobileOpen(false)}
                className="text-center rounded-lg bg-[#EA580C] px-3.5 py-2.5 text-sm font-semibold text-white hover:bg-[#C2410C]"
              >
                Register
              </Link>
            </div>
          )}
          <a
            href={`tel:${brand.contactPhone}`}
            className="block rounded-lg px-3.5 py-3 text-[15px] font-semibold text-[#111317] hover:bg-[#F4F5F7]"
          >
            Call {brand.contactPhone}
          </a>
        </div>
      )}
    </header>
  );
}
