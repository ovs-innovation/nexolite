"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  CheckCircle2,
  Clock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Plane,
  Quote,
  Send,
  ShieldCheck,
  Star,
  Truck,
} from "lucide-react";
import { useBrand } from "@/context/BrandContext";
import { HeroSection } from "@/components/HeroSection";
import { PartnerLogosSlider } from "@/components/PartnerLogosSlider";
import { ProductCard } from "@/components/ProductCard";
import { Reveal } from "@/components/Reveal";

const TESTIMONIALS = [
  {
    name: "Rajesh Kulkarni",
    role: "Head of Procurement, SkyLine MRO Services",
    quote:
      "NEXOLITE has streamlined our AOG consumables and rotable sourcing. Their FAA 8130-3 paperwork verification saves our receiving team hours every week.",
    rating: 5,
  },
  {
    name: "Ananya Deshmukh",
    role: "Fleet Maintenance Director, AeroFleet India",
    quote:
      "Consistent stock availability from their Sonipat hub and transparent lead times. Whenever we escalate an urgent requirement, their team responds immediately.",
    rating: 5,
  },
  {
    name: "Vikramaditya Nair",
    role: "Quality Assurance Lead, Horizon Aviation",
    quote:
      "Dependable partner for aerospace sealants, brake assemblies, and hydraulic spares. Every batch arrives well-packed with complete trace documentation.",
    rating: 5,
  },
];

function AnimatedCounter({
  target,
  suffix = "",
  decimals = 0,
}: {
  target: number;
  suffix?: string;
  decimals?: number;
}) {
  const ref = useRef<HTMLSpanElement | null>(null);
  const [display, setDisplay] = useState("0");
  const startedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const start = () => {
      if (startedRef.current) return;
      startedRef.current = true;

      if (prefersReduced) {
        setDisplay(
          decimals > 0
            ? target.toFixed(decimals)
            : target.toLocaleString("en-US")
        );
        return;
      }

      const duration = 1200;
      const startTime = performance.now();
      const tick = (now: number) => {
        const t = Math.min((now - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - t, 3);
        const current = target * eased;
        setDisplay(
          decimals > 0
            ? current.toFixed(decimals)
            : Math.round(current).toLocaleString("en-US")
        );
        if (t < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          start();
          observer.disconnect();
        }
      },
      { threshold: 0.25 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [target, decimals]);

  return (
    <span ref={ref}>
      {display}
      {suffix}
    </span>
  );
}

export default function HomePage() {
  const { products, categories, brand, addEnquiry } = useBrand();
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  // Direct Contact / RFQ Form
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  const visibleProducts = useMemo(() => {
    const list =
      selectedCategory === "All"
        ? products
        : products.filter((p) => p.category === selectedCategory);
    return list.slice(0, 8);
  }, [products, selectedCategory]);

  const handleRfqSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const created = await addEnquiry({
        name,
        company,
        email,
        phone,
        productName: "Homepage Contact / RFQ",
        quantity: "Per Enquiry",
        message,
      });
      setSubmittedId(created.id);
      setName("");
      setCompany("");
      setEmail("");
      setPhone("");
      setMessage("");
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappDigits = brand.whatsapp.replace(/[^0-9]/g, "");

  return (
    <div className="bg-white text-[#111317] overflow-x-clip">
      {/* 1. ADMIN-MANAGED FULL-WIDTH HERO SLIDER */}
      <HeroSection />

      {/* 2. AUTHORIZED / TRUSTED FLEET & PARTNER LOGO SLIDER */}
      <PartnerLogosSlider />

      {/* 3. PRODUCTS & CATEGORIES SECTION (MANAGED FROM ADMIN) */}
      <section
        id="products-section"
        className="py-12 sm:py-16 lg:py-20 bg-[#F4F5F7]/60 border-b border-black/[0.06]"
      >
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 space-y-12">
          {/* Categories Visual Grid (Inspired by Reference Screenshot 2) */}
          <div>
            <Reveal className="text-center max-w-2xl mx-auto mb-8 sm:mb-10">
              <p className="font-tech text-[11px] uppercase tracking-[0.2em] text-[#EA580C]">
                Product Divisions
              </p>
              <h2 className="mt-1.5 font-display text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-[-0.02em] text-[#111317]">
                Our <span className="text-[#EA580C]">Products</span>
              </h2>
            </Reveal>

            <div className="grid grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
              {categories.map((cat, idx) => {
                const isSelected = selectedCategory === cat.name;
                return (
                  <Reveal key={cat.id} delayMs={idx * 70}>
                    <button
                      type="button"
                      onClick={() => {
                        setSelectedCategory(
                          isSelected ? "All" : cat.name
                        );
                        document
                          .getElementById("catalog-grid")
                          ?.scrollIntoView({ behavior: "smooth", block: "nearest" });
                      }}
                      className={`group relative aspect-[16/10] w-full overflow-hidden rounded-xl border text-left transition-all duration-300 hover:-translate-y-1 hover:shadow-lg cursor-pointer ${
                        isSelected
                          ? "border-[#EA580C] ring-2 ring-[#EA580C]/30"
                          : "border-black/[0.08]"
                      }`}
                    >
                      <img
                        src={cat.image}
                        alt={cat.name}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-[#111317]/55 group-hover:bg-[#111317]/45 transition-colors flex flex-col items-center justify-center p-3 text-center">
                        <span className="font-display text-xs sm:text-sm lg:text-base font-semibold uppercase tracking-wide text-white drop-shadow-sm">
                          {cat.name}
                        </span>
                        <span className="mt-1 text-[10px] sm:text-xs font-medium text-white/80">
                          {isSelected ? "Showing Category" : "Filter Parts →"}
                        </span>
                      </div>
                    </button>
                  </Reveal>
                );
              })}
            </div>
          </div>

          {/* Admin-Managed Product Cards */}
          <div id="catalog-grid" className="scroll-mt-24">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
              <div className="flex flex-wrap items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedCategory("All")}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                    selectedCategory === "All"
                      ? "bg-[#EA580C] text-white"
                      : "bg-white border border-black/[0.08] text-[#4E535E] hover:text-[#111317]"
                  }`}
                >
                  All Products
                </button>
                {categories.map((cat) => (
                  <button
                    key={cat.id}
                    type="button"
                    onClick={() => setSelectedCategory(cat.name)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                      selectedCategory === cat.name
                        ? "bg-[#EA580C] text-white"
                        : "bg-white border border-black/[0.08] text-[#4E535E] hover:text-[#111317]"
                    }`}
                  >
                    {cat.name}
                  </button>
                ))}
              </div>

              <Link
                href="/products"
                className="group inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#111317] hover:text-[#EA580C] transition-colors shrink-0"
              >
                <span>View Full Catalog</span>
                <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
              </Link>
            </div>

            {visibleProducts.length === 0 ? (
              <div className="rounded-2xl border border-black/[0.08] bg-white p-10 text-center">
                <p className="text-sm font-semibold text-[#111317]">
                  No products found in {selectedCategory}
                </p>
                <button
                  type="button"
                  onClick={() => setSelectedCategory("All")}
                  className="mt-3 text-xs font-semibold text-[#EA580C] hover:underline cursor-pointer"
                >
                  Show all products
                </button>
              </div>
            ) : (
              <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3.5 sm:gap-5">
                {visibleProducts.map((product, idx) => (
                  <Reveal key={product.id} delayMs={idx * 50}>
                    <ProductCard product={product} />
                  </Reveal>
                ))}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 4. ACHIEVEMENTS SECTION */}
      <section className="py-12 sm:py-16 bg-[#111317] text-white">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
          <Reveal className="text-center max-w-2xl mx-auto mb-10">
            <p className="font-tech text-[11px] uppercase tracking-[0.2em] text-[#EA580C]">
              Our Achievements
            </p>
            <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-white">
              Proven Scale &amp; Dispatch Reliability
            </h2>
          </Reveal>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {[
              {
                icon: Plane,
                target: 12500,
                suffix: "+",
                decimals: 0,
                label: "Certified Parts & Consumables",
              },
              {
                icon: Truck,
                target: 99.4,
                suffix: "%",
                decimals: 1,
                label: "On-Time Dispatch Accuracy",
              },
              {
                icon: Award,
                target: 150,
                suffix: "+",
                decimals: 0,
                label: "Active Airlines & Fleet Clients",
              },
              {
                icon: ShieldCheck,
                target: 24,
                suffix: "/7",
                decimals: 0,
                label: "Dedicated AOG & B2B Desk",
              },
            ].map((item, idx) => (
              <Reveal key={item.label} delayMs={idx * 80}>
                <div className="rounded-2xl border border-white/10 bg-white/[0.04] p-5 sm:p-6 hover:border-[#EA580C]/50 transition-colors">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#EA580C]/15 text-[#EA580C] mb-4">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <p className="font-display text-2xl sm:text-4xl font-semibold text-white">
                    <AnimatedCounter
                      target={item.target}
                      suffix={item.suffix}
                      decimals={item.decimals}
                    />
                  </p>
                  <p className="mt-1.5 text-xs sm:text-sm text-white/70">
                    {item.label}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. COMPANY IMAGE & STORY SECTION */}
      <section className="py-14 sm:py-20 bg-white border-b border-black/[0.06]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <Reveal direction="left" className="lg:col-span-6">
              <div className="grid grid-cols-12 gap-3.5 sm:gap-4 items-end">
                <div className="col-span-7 overflow-hidden rounded-2xl border border-black/[0.08] bg-[#F4F5F7]">
                  <img
                    src="/images/company-intro.jpg"
                    alt="NEXOLITE aerospace inspection and engineering"
                    className="aspect-[4/5] w-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="col-span-5 space-y-3.5 sm:space-y-4">
                  <div className="overflow-hidden rounded-2xl border border-black/[0.08] bg-[#F4F5F7]">
                    <img
                      src="/images/why-choose.jpg"
                      alt="NEXOLITE organized parts warehouse"
                      className="aspect-square w-full object-cover hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="rounded-2xl bg-[#FFF6EC] border border-[#EA580C]/20 p-4 sm:p-5">
                    <p className="font-tech text-[10px] uppercase tracking-[0.16em] text-[#EA580C]">
                      One Step Shop
                    </p>
                    <p className="mt-1 text-xs sm:text-sm font-semibold text-[#111317] leading-snug">
                      Sonipat &amp; New Delhi Operations
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal direction="right" delayMs={100} className="lg:col-span-6 space-y-5">
              <p className="font-tech text-[11px] uppercase tracking-[0.2em] text-[#EA580C]">
                About Our Company
              </p>
              <h2 className="font-display text-2xl sm:text-4xl font-semibold tracking-[-0.02em] text-[#111317] leading-tight">
                {brand.companyName}
              </h2>
              <p className="text-sm sm:text-base text-[#4E535E] leading-relaxed">
                Operating as a single-source partner for airlines, Part-145 MRO
                hangars, and industrial fleets, NEXOLITE supplies certified
                aircraft spares, turbine lubricants, sealants, and precision
                workshop consumables backed by complete traceability.
              </p>

              <ul className="space-y-2.5 pt-1">
                {[
                  "FAA 8130-3 & EASA Form 1 dual-release documentation",
                  "Dedicated Sonipat Aviation & Automotive Parts Division",
                  "Rapid commercial quoting and priority AOG dispatch",
                ].map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm font-medium text-[#111317]"
                  >
                    <CheckCircle2 className="h-4 w-4 text-[#EA580C] shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <div className="pt-2 flex flex-wrap gap-3">
                <Link
                  href="/about"
                  className="group inline-flex items-center gap-2 rounded-xl bg-[#111317] hover:bg-[#EA580C] px-6 py-3 text-sm font-semibold text-white transition-colors"
                >
                  <span>Read Our Story</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center rounded-xl border border-black/[0.12] hover:border-[#111317] px-6 py-3 text-sm font-semibold text-[#111317] transition-colors"
                >
                  Connect With Us
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 6. CLIENT TESTIMONIALS SECTION */}
      <section className="py-14 sm:py-20 bg-[#F4F5F7]/70 border-b border-black/[0.06]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
          <Reveal className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <p className="font-tech text-[11px] uppercase tracking-[0.2em] text-[#EA580C]">
              Client Testimonials
            </p>
            <h2 className="mt-1.5 font-display text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-[-0.02em] text-[#111317]">
              Trusted by Aviation &amp; Fleet Teams
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 sm:gap-6">
            {TESTIMONIALS.map((item, idx) => (
              <Reveal key={item.name} delayMs={idx * 90}>
                <div className="flex flex-col justify-between h-full rounded-2xl border border-black/[0.07] bg-white p-6 shadow-xs hover:-translate-y-1 hover:shadow-md transition-all duration-300">
                  <div>
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-1">
                        {Array.from({ length: item.rating }).map((_, i) => (
                          <Star
                            key={i}
                            className="h-4 w-4 fill-[#EA580C] text-[#EA580C]"
                          />
                        ))}
                      </div>
                      <Quote className="h-5 w-5 text-black/15" />
                    </div>
                    <p className="text-sm text-[#4E535E] leading-relaxed">
                      &ldquo;{item.quote}&rdquo;
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-black/[0.06]">
                    <p className="text-sm font-semibold text-[#111317]">
                      {item.name}
                    </p>
                    <p className="text-xs text-[#7C828E] mt-0.5">{item.role}</p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CONTACT & DIRECT RFQ SECTION */}
      <section id="contact-section" className="py-14 sm:py-20 bg-white">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <Reveal direction="left" className="lg:col-span-5 space-y-5">
              <div>
                <p className="font-tech text-[11px] uppercase tracking-[0.2em] text-[#EA580C]">
                  Get In Touch
                </p>
                <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[#111317]">
                  Request a Commercial Quote
                </h2>
                <p className="mt-2.5 text-sm text-[#4E535E] leading-relaxed">
                  Reach our AOG and B2B procurement desk directly by phone,
                  WhatsApp, or email, or submit your part requirements below.
                </p>
              </div>

              <div className="space-y-3">
                <a
                  href={`tel:${brand.contactPhone}`}
                  className="flex items-center gap-3.5 rounded-xl border border-black/[0.07] bg-[#F4F5F7]/60 p-4 hover:border-[#EA580C]/50 transition-colors"
                >
                  <Phone className="h-5 w-5 text-[#EA580C] shrink-0" />
                  <div>
                    <p className="text-[11px] text-[#7C828E]">Phone</p>
                    <p className="text-sm font-semibold text-[#111317]">
                      {brand.contactPhone}
                    </p>
                  </div>
                </a>

                <a
                  href={`https://wa.me/${whatsappDigits}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3.5 rounded-xl border border-black/[0.07] bg-[#F4F5F7]/60 p-4 hover:border-[#EA580C]/50 transition-colors"
                >
                  <MessageCircle className="h-5 w-5 text-[#EA580C] shrink-0" />
                  <div>
                    <p className="text-[11px] text-[#7C828E]">WhatsApp Desk</p>
                    <p className="text-sm font-semibold text-[#111317]">
                      {brand.whatsapp}
                    </p>
                  </div>
                </a>

                <a
                  href={`mailto:${brand.contactEmail}`}
                  className="flex items-center gap-3.5 rounded-xl border border-black/[0.07] bg-[#F4F5F7]/60 p-4 hover:border-[#EA580C]/50 transition-colors"
                >
                  <Mail className="h-5 w-5 text-[#EA580C] shrink-0" />
                  <div>
                    <p className="text-[11px] text-[#7C828E]">Email</p>
                    <p className="text-sm font-semibold text-[#111317]">
                      {brand.contactEmail}
                    </p>
                  </div>
                </a>

                <div className="flex items-start gap-3.5 rounded-xl border border-black/[0.07] bg-[#F4F5F7]/60 p-4 text-xs text-[#4E535E]">
                  <MapPin className="h-5 w-5 text-[#EA580C] shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <p className="font-semibold text-[#111317]">
                      {brand.address}
                    </p>
                    <p>{brand.registeredAddress}</p>
                    <p className="inline-flex items-center gap-1.5 text-[#7C828E] pt-1">
                      <Clock className="h-3.5 w-3.5 text-[#EA580C]" />
                      24/7 AOG Dispatch Support
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal direction="right" delayMs={100} className="lg:col-span-7">
              <div className="rounded-2xl border border-black/[0.08] bg-[#F4F5F7]/50 p-6 sm:p-8">
                <h3 className="text-lg sm:text-xl font-semibold text-[#111317]">
                  Direct Enquiry Form
                </h3>
                <p className="mt-1 text-xs sm:text-sm text-[#7C828E]">
                  Share your part numbers, quantities, or service requirements.
                </p>

                {submittedId ? (
                  <div className="mt-6 rounded-xl border border-emerald-200 bg-emerald-50 p-6">
                    <div className="flex items-center gap-2 text-base font-semibold text-[#111317]">
                      <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                      <span>Enquiry Submitted ({submittedId})</span>
                    </div>
                    <p className="mt-2 text-sm text-[#4E535E]">
                      Thank you! Your enquiry has been saved and our team will
                      respond shortly.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmittedId(null)}
                      className="mt-4 text-xs font-semibold text-[#EA580C] hover:underline cursor-pointer"
                    >
                      Send another enquiry
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleRfqSubmit} className="mt-5 space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Full Name *"
                        className="w-full rounded-xl border border-black/[0.1] bg-white px-3.5 py-2.5 text-sm text-[#111317] focus:border-[#EA580C] focus:outline-none"
                      />
                      <input
                        type="text"
                        required
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Company / Airline / MRO *"
                        className="w-full rounded-xl border border-black/[0.1] bg-white px-3.5 py-2.5 text-sm text-[#111317] focus:border-[#EA580C] focus:outline-none"
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Work Email *"
                        className="w-full rounded-xl border border-black/[0.1] bg-white px-3.5 py-2.5 text-sm text-[#111317] focus:border-[#EA580C] focus:outline-none"
                      />
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Phone / WhatsApp"
                        className="w-full rounded-xl border border-black/[0.1] bg-white px-3.5 py-2.5 text-sm text-[#111317] focus:border-[#EA580C] focus:outline-none"
                      />
                    </div>
                    <textarea
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Part Numbers (P/N), quantity, or requirements *"
                      className="w-full rounded-xl border border-black/[0.1] bg-white px-3.5 py-2.5 text-sm text-[#111317] focus:border-[#EA580C] focus:outline-none"
                    />
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center gap-2 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] px-6 py-3 text-sm font-semibold text-white transition-colors disabled:opacity-60 cursor-pointer"
                    >
                      <Send className="h-4 w-4" />
                      <span>{submitting ? "Sending..." : "Submit Enquiry"}</span>
                    </button>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
