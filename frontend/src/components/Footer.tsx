"use client";

import React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Mail, MapPin, Phone } from "lucide-react";
import { NexoliteLogo } from "./NexoliteLogo";
import { useBrand } from "@/context/BrandContext";

export function Footer() {
  const pathname = usePathname();
  const { brand } = useBrand();

  if (pathname.startsWith("/admin")) {
    return null;
  }

  return (
    <footer className="bg-[#1F2937] text-white border-t border-[#111827]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10">
          <div className="md:col-span-1 space-y-4">
            <NexoliteLogo variant="dark" size="md" showTagline />
            <p className="text-sm text-[#E5E7EB] leading-relaxed">
              Industrial lighting, power distribution, safety gear, and MRO
              equipment built for reliability across demanding B2B operations.
            </p>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Company
            </h3>
            <ul className="space-y-2.5 text-sm text-[#E5E7EB]">
              <li>
                <Link href="/" className="hover:text-white transition-colors">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/products" className="hover:text-white transition-colors">
                  Products Catalog
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact & Quotes
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Categories
            </h3>
            <ul className="space-y-2.5 text-sm text-[#E5E7EB]">
              <li>
                <Link href="/products?category=Industrial+Lighting" className="hover:text-white transition-colors">
                  Industrial Lighting
                </Link>
              </li>
              <li>
                <Link href="/products?category=Electrical+%26+Power" className="hover:text-white transition-colors">
                  Electrical &amp; Power
                </Link>
              </li>
              <li>
                <Link href="/products?category=Safety+%26+PPE" className="hover:text-white transition-colors">
                  Safety &amp; PPE
                </Link>
              </li>
              <li>
                <Link href="/products?category=Tools+%26+Hardware" className="hover:text-white transition-colors">
                  Tools &amp; Hardware
                </Link>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="text-sm font-semibold uppercase tracking-wider text-white mb-4">
              Contact
            </h3>
            <ul className="space-y-3 text-sm text-[#E5E7EB]">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#E50914] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold text-white">Business Address</p>
                  <p>{brand.address}</p>
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-[#E50914] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold text-white">Registered Address</p>
                  <p>{brand.registeredAddress}</p>
                </div>
              </li>
              <li className="flex items-center gap-2.5">
                <Phone className="h-4 w-4 text-[#E50914] shrink-0" />
                <span>{brand.contactPhone} (Phone / WhatsApp)</span>
              </li>
              <li className="flex items-center gap-2.5">
                <Mail className="h-4 w-4 text-[#E50914] shrink-0" />
                <span>{brand.contactEmail}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#E5E7EB]">
          <p>
            &copy; {new Date().getFullYear()} {brand.companyName} (NEXOLITE). All
            rights reserved.
          </p>
          <div className="flex items-center gap-6">
            <span>Aviation &amp; Automotive Consumables</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
