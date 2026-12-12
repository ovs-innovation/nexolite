"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { NexoliteLogo } from "./NexoliteLogo";
import { useBrand } from "@/context/BrandContext";

export function Footer() {
  const pathname = usePathname();
  const { brand, categories } = useBrand();

  if (pathname.startsWith("/admin")) {
    return null;
  }

  return (
    <footer id="footer" className="bg-[#111317] text-[#9CA3AF]">
      <div className="footer-top py-12 sm:py-14 border-b border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            <div>
              <div className="mb-4">
                <NexoliteLogo variant="dark" size="md" />
              </div>
              <h4 className="text-white text-base font-bold mb-4 pb-2 relative after:absolute after:left-0 after:bottom-0 after:h-0.5 after:w-10 after:bg-[#EA580C]">
                Head Office
              </h4>
              <p className="text-sm leading-relaxed mb-3">
                {brand.registeredAddress}
              </p>
              <p className="text-sm leading-relaxed">
                <strong className="text-white/90">Phone:</strong>{" "}
                {brand.contactPhone}
                <br />
                <strong className="text-white/90">Email:</strong>{" "}
                <a
                  href={`mailto:${brand.contactEmail}`}
                  className="hover:text-[#EA580C] transition-colors"
                >
                  {brand.contactEmail}
                </a>
              </p>
            </div>

            <div>
              <h4 className="text-white text-base font-bold mb-4 pb-2 relative after:absolute after:left-0 after:bottom-0 after:h-0.5 after:w-10 after:bg-[#EA580C]">
                Useful Links
              </h4>
              <ul className="space-y-2.5 text-sm">
                {[
                  { href: "/", label: "Home" },
                  { href: "/about", label: "About us" },
                  { href: "/products", label: "Products" },
                  { href: "/blogs", label: "Blogs" },
                  { href: "/partners", label: "Our Partner" },
                  { href: "/careers", label: "Careers" },
                  { href: "/contact", label: "Contact Us" },
                  { href: "/login", label: "Buyer Login / Register" },
                ].map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      className="inline-flex items-center gap-1 hover:text-[#EA580C] transition-colors"
                    >
                      <ChevronRight className="h-3.5 w-3.5 text-[#EA580C]" />
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-white text-base font-bold mb-4 pb-2 relative after:absolute after:left-0 after:bottom-0 after:h-0.5 after:w-10 after:bg-[#EA580C]">
                Our Products
              </h4>
              <ul className="space-y-2.5 text-sm">
                {categories.slice(0, 6).map((cat) => (
                  <li key={cat.id}>
                    <Link
                      href={`/products?category=${encodeURIComponent(cat.name)}`}
                      className="inline-flex items-center gap-1 hover:text-[#EA580C] transition-colors"
                    >
                      <ChevronRight className="h-3.5 w-3.5 text-[#EA580C]" />
                      {cat.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            <div>
              <h4 className="text-white text-base font-bold mb-4 pb-2 relative after:absolute after:left-0 after:bottom-0 after:h-0.5 after:w-10 after:bg-[#EA580C]">
                Operations
              </h4>
              <p className="text-sm leading-relaxed mb-3">{brand.address}</p>
              <p className="text-sm leading-relaxed">
                <strong className="text-white/90">Contact:</strong>{" "}
                {brand.contactPerson || "Rajeev Kumar"}
                <br />
                <strong className="text-white/90">WhatsApp:</strong>{" "}
                {brand.whatsapp}
                <br />
                <span className="text-[#7C828E]">24/7 AOG Dispatch Desk</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="border-b border-white/10 py-3.5 bg-[#0D0F13]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 flex flex-wrap items-center justify-center gap-x-3 gap-y-1.5 text-xs sm:text-sm text-center">
          <span className="text-[#D1D5DB] font-medium">
            Apply for Partnership:
          </span>
          <Link
            href="/partners?type=Distributorship#apply-partnership"
            className="font-semibold text-[#EA580C] hover:underline"
          >
            Distributor
          </Link>
          <span className="text-white/25">|</span>
          <Link
            href="/partners?type=Dealership#apply-partnership"
            className="font-semibold text-[#EA580C] hover:underline"
          >
            Dealer
          </Link>
        </div>
      </div>

      <div className="py-5">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 grid grid-cols-1 sm:grid-cols-3 items-center gap-2 text-xs text-[#7C828E] text-center">
          <p className="sm:text-left">
            &copy;{" "}
            <span suppressHydrationWarning>{new Date().getFullYear()}</span>{" "}
            <strong className="text-white/80">{brand.companyName}</strong>. All
            Rights Reserved.
          </p>
          <p>
            Developed by{" "}
            <a
              href="https://vastoratech.com"
              target="_blank"
              rel="noopener noreferrer"
              className="font-medium text-white/80 hover:text-[#EA580C] transition-colors"
            >
              vastoratech.com
            </a>
          </p>
          <p className="sm:text-right">
            24X7 Support:{" "}
            <a
              href="tel:+919667964666"
              className="hover:text-[#EA580C] transition-colors"
            >
              +91-9667964666
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
