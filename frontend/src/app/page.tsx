"use client";

import React, { useMemo, useRef, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Mail,
  MessageCircle,
  Phone,
} from "lucide-react";
import { useBrand } from "@/context/BrandContext";
import { ProductCard } from "@/components/ProductCard";
import { HeroSection } from "@/components/HeroSection";
import { CategoryShowcase } from "@/components/CategoryShowcase";
import { DiscoverMoreSection } from "@/components/DiscoverMoreSection";
import { SpecialOfferBanner } from "@/components/SpecialOfferBanner";

const PLATFORMS = [
  "AIRBUS",
  "BOEING",
  "CFM56 / LEAP",
  "GE AEROSPACE",
  "PRATT & WHITNEY",
  "ROLLS-ROYCE",
];

export default function HomePage() {
  const { products, brand, addEnquiry } = useBrand();

  const [activeCategory, setActiveCategory] = useState<string>("All");
  const catalogSliderRef = useRef<HTMLDivElement | null>(null);

  const scrollCatalog = (direction: "left" | "right") => {
    const el = catalogSliderRef.current;
    if (!el) return;
    const offset = Math.max(el.clientWidth * 0.75, 320);
    el.scrollBy({
      left: direction === "right" ? offset : -offset,
      behavior: "smooth",
    });
  };

  // Direct RFQ Form
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  const filteredProducts = useMemo(() => {
    if (activeCategory === "All") return products;
    return products.filter((p) => p.category === activeCategory);
  }, [products, activeCategory]);

  const handleRfqSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const created = await addEnquiry({
      name,
      company,
      email,
      phone,
      productName: "Direct Aircraft Parts RFQ",
      quantity: "Per Part List",
      message,
    });
    setSubmittedId(created.id);
    setName("");
    setCompany("");
    setEmail("");
    setPhone("");
    setMessage("");
  };

  return (
    <div className="bg-white text-[#111317] overflow-x-clip">
      {/* 1. SCULPTED AIRBUS A350 HERO */}
      <HeroSection />

      {/* QUIET ARCHITECTURAL COMPATIBLE PLATFORMS HAIRLINE */}
      <section className="bg-white pt-2 sm:pt-6 pb-2">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="border-y border-black/[0.06] py-5 sm:py-7 flex flex-col lg:flex-row lg:items-center justify-between gap-4 lg:gap-6">
            <span className="font-mono text-[10px] sm:text-[10.5px] uppercase tracking-[0.22em] text-[#7C828E] shrink-0">
              Fleet Compatibility
            </span>
            <div className="flex items-center gap-x-6 sm:gap-x-8 gap-y-3 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden lg:flex-wrap lg:justify-between lg:overflow-visible lg:flex-1 lg:pl-12">
              {PLATFORMS.map((platform) => (
                <span
                  key={platform}
                  className="font-display text-xs sm:text-[15px] font-semibold tracking-[0.16em] text-[#111317]/35 hover:text-[#111317] transition-colors select-none whitespace-nowrap"
                >
                  {platform}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. EDITORIAL PASTEL CATEGORY SHOWCASE */}
      <CategoryShowcase onSelectCategory={setActiveCategory} />

      {/* 3. CLEAN STUDIO AIRCRAFT PARTS SHELF (EXACT REFERENCE-MATCHED ENQUIRY LISTING) */}
      <section id="catalog" className="scroll-mt-24 py-8 sm:py-10 lg:py-12 bg-white">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
          {/* Exact Single-Row Two-Tone Header + Left/Right Arrows */}
          <div className="flex items-start sm:items-center justify-between gap-3 sm:gap-4 mb-5 sm:mb-6">
            <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1 min-w-0">
              <h2 className="font-display text-lg sm:text-2xl font-semibold tracking-[-0.02em] leading-tight">
                <span className="text-[#111317]">New arrivals.</span>{" "}
                <span className="text-[#6B7280] font-medium">
                  Certified parts ready for enquiry
                </span>
              </h2>
              {activeCategory !== "All" && (
                <button
                  type="button"
                  onClick={() => setActiveCategory("All")}
                  className="ml-2 text-xs font-semibold text-[#EA580C] hover:underline cursor-pointer"
                >
                  ({activeCategory.split(" & ")[0]} &times; Reset)
                </button>
              )}
            </div>

            <div className="flex items-center gap-1.5 shrink-0">
              <button
                type="button"
                onClick={() => scrollCatalog("left")}
                aria-label="Scroll parts left"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#6B7280] hover:text-[#111317] transition-colors cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollCatalog("right")}
                aria-label="Scroll parts right"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 hover:border-[#111317] text-[#111317] transition-colors cursor-pointer"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>

          {/* Compact Normal-Sized Horizontal Scrollable Studio Product Strip */}
          <div
            ref={catalogSliderRef}
            className="flex gap-4 overflow-x-auto pb-3 pt-1 px-0.5 snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
          >
            {filteredProducts.map((product, idx) => (
              <div
                key={product.id}
                className="w-[168px] sm:w-[210px] lg:w-[235px] shrink-0 snap-start"
              >
                <ProductCard product={product} showBadge={idx % 2 === 0} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. DISCOVER MORE PASTEL PROMO CAROUSEL (REPLACES FEATURED COMPONENT) */}
      <DiscoverMoreSection />

      {/* 5. SPECIAL OFFER PROMO BANNER */}
      <SpecialOfferBanner />

      {/* 6. SIMPLE CONTACT / RFQ */}
      <section id="contact-section" className="py-10 sm:py-12 lg:py-16 bg-white">
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-12 items-start">
            {/* Left — minimal contact info */}
            <div className="lg:col-span-4">
              <h2 className="font-display text-2xl sm:text-[28px] font-semibold tracking-[-0.03em] text-[#111317]">
                Contact
              </h2>
              <p className="mt-2 text-sm text-[#6B7280] leading-6">
                Send your part numbers for a quick quote.
              </p>

              <div className="mt-5 sm:mt-6 flex flex-col sm:flex-row lg:flex-col gap-3 sm:gap-5 lg:gap-3">
                <a
                  href={`tel:${brand.contactPhone}`}
                  className="flex items-center gap-3 text-sm text-[#111317] hover:text-[#FB641B] transition-colors"
                >
                  <Phone className="h-4 w-4 text-[#FB641B] shrink-0" />
                  <span>{brand.contactPhone}</span>
                </a>
                <a
                  href={`mailto:${brand.contactEmail}`}
                  className="flex items-center gap-3 text-sm text-[#111317] hover:text-[#FB641B] transition-colors"
                >
                  <Mail className="h-4 w-4 text-[#FB641B] shrink-0" />
                  <span>{brand.contactEmail}</span>
                </a>
                <a
                  href={`https://wa.me/${brand.whatsapp.replace(/[^0-9]/g, "")}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 text-sm text-[#111317] hover:text-[#FB641B] transition-colors"
                >
                  <MessageCircle className="h-4 w-4 text-[#FB641B] shrink-0" />
                  <span>WhatsApp</span>
                </a>
              </div>
            </div>

            {/* Right — minimal form */}
            <div className="lg:col-span-8">
              {submittedId ? (
                <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5">
                  <div className="flex items-center gap-2 text-sm font-semibold text-emerald-900">
                    <CheckCircle2 className="h-4 w-4 text-emerald-600" />
                    <span>RFQ sent ({submittedId})</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSubmittedId(null)}
                    className="mt-3 text-xs font-semibold text-emerald-700 hover:underline cursor-pointer"
                  >
                    Send another
                  </button>
                </div>
              ) : (
                <form onSubmit={handleRfqSubmit} className="space-y-3">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name *"
                      className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-sm text-[#111317] placeholder:text-[#9CA3AF] focus:border-[#FB641B] focus:outline-none"
                    />
                    <input
                      type="text"
                      required
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Company *"
                      className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-sm text-[#111317] placeholder:text-[#9CA3AF] focus:border-[#FB641B] focus:outline-none"
                    />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Work email *"
                      className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-sm text-[#111317] placeholder:text-[#9CA3AF] focus:border-[#FB641B] focus:outline-none"
                    />
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Phone / WhatsApp"
                      className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-sm text-[#111317] placeholder:text-[#9CA3AF] focus:border-[#FB641B] focus:outline-none"
                    />
                  </div>

                  <textarea
                    rows={3}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Part numbers, qty, aircraft model *"
                    className="w-full rounded-xl border border-gray-200 bg-white px-3.5 py-2.5 text-sm text-[#111317] placeholder:text-[#9CA3AF] focus:border-[#FB641B] focus:outline-none resize-none"
                  />

                  <button
                    type="submit"
                    className="inline-flex items-center gap-2 rounded-full bg-[#FB641B] hover:bg-[#E55812] px-5 py-2.5 text-xs font-semibold text-white transition-colors cursor-pointer"
                  >
                    <span>Submit RFQ</span>
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
