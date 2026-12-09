"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { NexoliteLogo } from "./NexoliteLogo";
import { useBrand } from "@/context/BrandContext";

export function Footer() {
  const pathname = usePathname();
  const { brand, categories } = useBrand();

  if (pathname.startsWith("/admin")) {
    return null;
  }

  return (
    <footer className="bg-white border-t border-black/[0.06] text-[#525866]">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 py-14">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
          <div className="md:col-span-4 space-y-4">
            <NexoliteLogo variant="light" size="md" />
            <p className="text-xs text-[#7C828E] max-w-xs leading-relaxed">
              Certified aeroplane &amp; aircraft parts storefront supplying
              airlines and Part-145 MRO facilities.
            </p>
          </div>

          <div className="md:col-span-2">
            <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#7C828E] mb-4">
              Store
            </h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/" className="hover:text-[#111317] transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/products"
                  className="hover:text-[#111317] transition-colors"
                >
                  Parts Catalog
                </Link>
              </li>
              <li>
                <Link
                  href="/about"
                  className="hover:text-[#111317] transition-colors"
                >
                  About
                </Link>
              </li>
              <li>
                <Link
                  href="/blogs"
                  className="hover:text-[#111317] transition-colors"
                >
                  Blogs
                </Link>
              </li>
              <li>
                <Link
                  href="/contact"
                  className="hover:text-[#111317] transition-colors"
                >
                  AOG &amp; RFQ
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#7C828E] mb-4">
              Systems
            </h3>
            <ul className="space-y-2.5 text-sm">
              {categories.map((cat) => (
                <li key={cat.id}>
                  <Link
                    href={`/products?category=${encodeURIComponent(cat.name)}`}
                    className="hover:text-[#111317] transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#7C828E] mb-4">
              Direct Desk
            </h3>
            <ul className="space-y-2.5 text-xs text-[#525866]">
              <li>
                <a
                  href={`tel:${brand.contactPhone}`}
                  className="font-semibold text-[#111317] hover:text-[#EA580C]"
                >
                  {brand.contactPhone}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${brand.contactEmail}`}
                  className="font-semibold text-[#111317] hover:text-[#EA580C]"
                >
                  {brand.contactEmail}
                </a>
              </li>
              <li className="text-[#7C828E] pt-1">
                Sonipat &amp; West Delhi, India
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-black/[0.06] flex flex-col sm:flex-row items-center justify-between gap-2 text-xs text-[#7C828E]">
          <p>
            &copy; {new Date().getFullYear()} {brand.companyName}
          </p>
          <p>FAA 8130-3 &middot; EASA Form 1 &middot; AS9120B</p>
        </div>
      </div>
    </footer>
  );
}
