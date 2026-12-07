"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardList,
  Compass,
  Mail,
  MessageCircle,
  Phone,
  Send,
  ShieldCheck,
  Truck,
  Users,
  Wrench,
} from "lucide-react";
import { useBrand } from "@/context/BrandContext";
import { Reveal } from "@/components/Reveal";
import { FloatingCardStack } from "@/components/FloatingCardStack";

export default function HomePage() {
  const { products, categories, brand, addEnquiry } = useBrand();
  const featuredProducts = products.filter((p) => p.featured).slice(0, 6);

  const [contactName, setContactName] = useState("");
  const [contactCompany, setContactCompany] = useState("");
  const [contactEmail, setContactEmail] = useState("");
  const [contactPhone, setContactPhone] = useState("");
  const [contactMessage, setContactMessage] = useState("");
  const [contactSubmittedId, setContactSubmittedId] = useState<string | null>(
    null
  );

  const handleHomeContact = async (e: React.FormEvent) => {
    e.preventDefault();
    const created = await addEnquiry({
      name: contactName,
      company: contactCompany,
      email: contactEmail,
      phone: contactPhone,
      productName: "Homepage Enquiry",
      quantity: "TBD",
      message: contactMessage,
    });
    setContactSubmittedId(created.id);
    setContactName("");
    setContactCompany("");
    setContactEmail("");
    setContactPhone("");
    setContactMessage("");
  };

  return (
    <div className="bg-white">
      {/* SECTION 1: HERO */}
      <section className="relative min-h-[680px] lg:min-h-[720px] flex items-center bg-[#1F2937] text-white overflow-hidden">
        <img
          src="/images/hero-aviation.jpg"
          alt="Commercial aircraft maintenance hangar"
          className="animate-hero-image absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#111827]/90 via-[#1F2937]/75 to-[#1F2937]/40" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 w-full">
          <div className="max-w-3xl mx-auto text-center">
            <div className="animate-hero-line-1 inline-flex items-center gap-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 px-4 py-1.5 text-xs font-semibold uppercase tracking-wider text-white mb-6">
              <span className="h-2 w-2 rounded-full bg-[#E50914]" />
              {brand.tagline}
            </div>
            <h1 className="animate-hero-line-1 text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-white leading-[1.1]">
              One Step Shop for{" "}
              <span className="text-[#E50914]">Aviation &amp; Automotive</span>{" "}
              Consumables.
            </h1>
            <p className="animate-hero-line-2 mt-6 text-lg sm:text-xl text-[#E5E7EB] leading-relaxed max-w-2xl mx-auto">
              Discover dependable consumable solutions for aviation and
              automotive industries, bringing quality and reliability to every
              application.
            </p>
            <div className="animate-hero-line-3 mt-9 flex flex-wrap items-center justify-center gap-4">
              <Link
                href="/products"
                className="group inline-flex items-center gap-2 rounded-md bg-[#E50914] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#C80711] hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
              >
                Explore Products
                <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
              </Link>
              <a
                href="#contact-section"
                className="inline-flex items-center justify-center rounded-md border border-white/30 bg-[#1F2937]/60 backdrop-blur-sm px-7 py-3.5 text-sm font-semibold text-white hover:bg-white/15 hover:-translate-y-0.5 active:translate-y-0 transition-all duration-200"
              >
                Request an Enquiry
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* SECTION 2: COMPANY INTRODUCTION */}
      <section className="py-16 lg:py-24 bg-white border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <Reveal>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#E50914]">
              About NEXOLITE &bull; {brand.tagline}
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-[#1F2937]">
              Your Trusted Partner in Industrial Consumables
            </h2>
            <p className="mt-5 text-base text-[#4B5563] leading-relaxed">
              NEXOLITE supplies aviation maintenance facilities, automotive
              workshops, and industrial operations with dependable consumables
              designed for daily performance. From aerospace sealants and
              turbine lubricants to workshop cleaners and protective gear, we
              simplify your procurement under one roof.
            </p>
            <p className="mt-4 text-base text-[#4B5563] leading-relaxed">
              Whether you manage an aircraft MRO hangar or a multi-bay
              automotive service center, our team delivers consistent product
              availability and responsive B2B support.
            </p>
            <div className="mt-8">
              <Link
                href="/about"
                className="inline-flex items-center gap-2 rounded-md bg-[#1F2937] px-5 py-3 text-sm font-semibold text-white hover:bg-[#111827] transition-colors"
              >
                Learn More About Us
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </Reveal>

          <Reveal delayMs={120}>
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#E5E7EB]">
              <img
                src="/images/company-intro.jpg"
                alt="Aircraft maintenance engineer inspecting jet engine"
                className="h-full w-full object-cover"
              />
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 3: INDUSTRIES WE SERVE */}
      <section className="py-16 lg:py-24 bg-[#F8FAFC] border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#E50914]">
              Industries We Serve
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-[#1F2937]">
              Specialized Consumables for Critical Operations
            </h2>
          </Reveal>

          {/* A. Aviation Industry */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center overflow-hidden">
            <Reveal direction="left">
              <div className="group relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#E5E7EB]">
                <img
                  src="/images/industry-aviation.jpg"
                  alt="Aviation MRO landing gear inspection"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
            </Reveal>

            <Reveal direction="right" delayMs={120}>
              <span className="inline-flex items-center rounded bg-white border border-[#E5E7EB] px-3 py-1 text-xs font-semibold text-[#1F2937]">
                01 / Aviation Industry
              </span>
              <h3 className="mt-4 text-2xl sm:text-3xl font-semibold text-[#1F2937]">
                Aviation Industry Consumables
              </h3>
              <p className="mt-4 text-base text-[#4B5563] leading-relaxed">
                Supporting commercial hangars, line maintenance, and MRO
                facilities with aerospace-grade sealants, synthetic turbine
                lubricants, surface cleaners, and technician PPE.
              </p>
              <div className="mt-7">
                <Link
                  href="/products?category=Aviation+Consumables"
                  className="inline-flex items-center gap-2 rounded-md bg-[#E50914] px-5 py-3 text-sm font-semibold text-white hover:bg-[#C80711] transition-colors"
                >
                  Explore Aviation Products
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>
          </div>

          {/* B. Automobile Industry (Alternating) */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center overflow-hidden">
            <Reveal direction="left" className="order-2 lg:order-1">
              <span className="inline-flex items-center rounded bg-white border border-[#E5E7EB] px-3 py-1 text-xs font-semibold text-[#1F2937]">
                02 / Automobile Industry
              </span>
              <h3 className="mt-4 text-2xl sm:text-3xl font-semibold text-[#1F2937]">
                Automobile Industry Consumables
              </h3>
              <p className="mt-4 text-base text-[#4B5563] leading-relaxed">
                Equipping dealerships, fleet maintenance hubs, and independent
                workshops with full-synthetic motor oils, fast-dry brake
                cleaners, shop wipes, and heavy-duty nitrile gloves.
              </p>
              <div className="mt-7">
                <Link
                  href="/products?category=Automobile+Consumables"
                  className="inline-flex items-center gap-2 rounded-md bg-[#E50914] px-5 py-3 text-sm font-semibold text-white hover:bg-[#C80711] transition-colors"
                >
                  Explore Automobile Products
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>

            <Reveal direction="right" delayMs={120} className="order-1 lg:order-2">
              <div className="group relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-[#E5E7EB]">
                <img
                  src="/images/industry-automotive.jpg"
                  alt="Automotive service bay and vehicle maintenance"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* SECTION 4: PRODUCT CATEGORIES */}
      <section className="py-16 lg:py-24 bg-white border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <Reveal className="max-w-2xl mb-12">
            <p className="text-xs font-semibold uppercase tracking-wider text-[#E50914]">
              Product Categories
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-[#1F2937]">
              Browse by Consumable Category
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {categories.map((cat, idx) => (
              <Reveal key={cat.id} delayMs={idx * 80}>
                <div className="group flex flex-col justify-between h-full rounded-xl border border-[#E5E7EB] bg-white overflow-hidden shadow-sm hover:-translate-y-1 hover:shadow-lg hover:border-[#1F2937]/40 transition-all duration-300">
                  <div>
                    <div className="aspect-[4/3] w-full overflow-hidden bg-[#F8FAFC]">
                      <img
                        src={cat.image}
                        alt={cat.name}
                        className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-5 pb-3">
                      <h3 className="text-lg font-semibold text-[#1F2937]">
                        {cat.name}
                      </h3>
                    </div>
                  </div>
                  <div className="px-5 pb-5">
                    <Link
                      href={`/products?category=${encodeURIComponent(cat.name)}`}
                      className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#E50914] hover:text-[#C80711] transition-colors"
                    >
                      Explore Products
                      <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 5: FEATURED PRODUCTS */}
      <section className="py-16 lg:py-24 bg-[#F8FAFC] border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <Reveal>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#E50914]">
                Featured Products
              </p>
              <h2 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-[#1F2937]">
                NEXOLITE &amp; Industrial Essentials
              </h2>
            </Reveal>
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1F2937] hover:text-[#E50914] transition-colors"
            >
              View All Products
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {featuredProducts.map((product, idx) => (
              <Reveal key={product.id} delayMs={idx * 70}>
                <div className="group flex flex-col justify-between h-full rounded-2xl border border-[#E5E7EB] bg-white overflow-hidden shadow-sm hover:shadow-md hover:border-[#1F2937]/40 transition-all">
                  <div>
                    <div className="aspect-[4/3] w-full overflow-hidden bg-[#F8FAFC] border-b border-[#E5E7EB]">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <div className="p-4">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#E50914]">
                        {product.brand}
                      </span>
                      <h3 className="mt-1 text-sm font-semibold text-[#1F2937] line-clamp-1">
                        {product.name}
                      </h3>
                    </div>
                  </div>

                  <div className="px-4 pb-4 flex items-center gap-2">
                    <Link
                      href={`/products/${product.id}`}
                      className="flex-1 inline-flex items-center justify-center rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-xs font-semibold text-[#1F2937] hover:border-[#1F2937] transition-colors"
                    >
                      Details
                    </Link>
                    <Link
                      href={`/products/${product.id}#enquire`}
                      className="flex-1 inline-flex items-center justify-center rounded-lg bg-[#E50914] px-3 py-2 text-xs font-semibold text-white hover:bg-[#C80711] transition-colors"
                    >
                      Enquire
                    </Link>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* SECTION 6: WHY CHOOSE NEXOLITE? */}
      <section className="py-16 lg:py-24 bg-white border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <Reveal>
            <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl border border-[#E5E7EB]">
              <img
                src="/images/why-choose.jpg"
                alt="Organized NEXOLITE industrial consumables warehouse"
                className="h-full w-full object-cover"
              />
            </div>
          </Reveal>

          <Reveal delayMs={120}>
            <p className="text-xs font-semibold uppercase tracking-wider text-[#E50914]">
              Why Choose NEXOLITE?
            </p>
            <h2 className="mt-2 text-3xl sm:text-4xl font-semibold tracking-tight text-[#1F2937]">
              Dependable Supply Built Around Your Operations
            </h2>

            <div className="mt-8 grid grid-cols-1 sm:grid-cols-2 gap-6">
              {[
                {
                  icon: ShieldCheck,
                  title: "Quality-Focused Solutions",
                  desc: "Consistent, workshop-tested consumables selected for demanding environments.",
                },
                {
                  icon: Wrench,
                  title: "Aviation & Automotive Focus",
                  desc: "Specialized product range tailored to hangars, MROs, and service bays.",
                },
                {
                  icon: Truck,
                  title: "Reliable Product Supply",
                  desc: "Structured inventory and responsive dispatch to keep your teams moving.",
                },
                {
                  icon: Users,
                  title: "Customer-Centric Approach",
                  desc: "Direct communication with our team for quotes, specs, and reorders.",
                },
              ].map((item) => (
                <div
                  key={item.title}
                  className="rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] p-5"
                >
                  <div className="inline-flex h-9 w-9 items-center justify-center rounded-md bg-[#1F2937] text-white mb-3">
                    <item.icon className="h-4 w-4" />
                  </div>
                  <h3 className="text-sm font-semibold text-[#1F2937]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-xs text-[#4B5563] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 7: OUR APPROACH (SCROLL-TRIGGERED FLOATING CARD STACK) */}
      <FloatingCardStack />

      {/* SECTION 8: BUSINESS ENQUIRY BANNER */}
      <section className="relative py-20 lg:py-24 bg-[#1F2937] text-white overflow-hidden">
        <img
          src="/images/enquiry-banner.jpg"
          alt="Aerospace and automotive engineering facility"
          className="absolute inset-0 h-full w-full object-cover"
        />
        <div className="absolute inset-0 bg-[#1F2937]/80" />

        <div className="relative z-10 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Reveal>
            <h2 className="text-3xl sm:text-4xl font-bold text-white">
              Looking for the Right Industrial Consumables?
            </h2>
            <p className="mt-4 text-base sm:text-lg text-[#E5E7EB] max-w-2xl mx-auto">
              Connect with our team and tell us about your product requirements.
            </p>
            <div className="mt-8">
              <a
                href="#contact-section"
                className="inline-flex items-center gap-2 rounded-md bg-[#E50914] px-7 py-3.5 text-sm font-semibold text-white hover:bg-[#C80711] transition-colors"
              >
                Request an Enquiry
                <ArrowRight className="h-4 w-4" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* SECTION 9: CONTACT SECTION */}
      <section id="contact-section" className="py-16 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-5 gap-10">
          <Reveal className="lg:col-span-2 space-y-6">
            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#E50914]">
                Get In Touch
              </p>
              <h2 className="mt-2 text-3xl font-semibold text-[#1F2937]">
                Contact NEXOLITE
              </h2>
              <p className="mt-3 text-sm text-[#4B5563] leading-relaxed">
                Reach out directly via email, phone, or WhatsApp, or submit your
                enquiry using the form.
              </p>
            </div>

            <div className="space-y-4 pt-2">
              <div className="flex items-center gap-3 rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] p-4">
                <Mail className="h-5 w-5 text-[#E50914] shrink-0" />
                <div>
                  <p className="text-xs text-[#6B7280]">Business Email</p>
                  <p className="text-sm font-semibold text-[#1F2937]">
                    {brand.contactEmail}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] p-4">
                <Phone className="h-5 w-5 text-[#E50914] shrink-0" />
                <div>
                  <p className="text-xs text-[#6B7280]">Phone Number</p>
                  <p className="text-sm font-semibold text-[#1F2937]">
                    {brand.contactPhone}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] p-4">
                <MessageCircle className="h-5 w-5 text-[#E50914] shrink-0" />
                <div>
                  <p className="text-xs text-[#6B7280]">WhatsApp Contact</p>
                  <p className="text-sm font-semibold text-[#1F2937]">
                    {brand.whatsapp}
                  </p>
                </div>
              </div>
            </div>
          </Reveal>

          <Reveal delayMs={100} className="lg:col-span-3">
            <div className="rounded-xl border border-[#E5E7EB] bg-[#F8FAFC] p-6 sm:p-8">
              <h3 className="text-lg font-semibold text-[#1F2937]">
                Send Us an Enquiry
              </h3>

              {contactSubmittedId ? (
                <div className="mt-6 rounded-md border border-[#E5E7EB] bg-white p-6">
                  <div className="flex items-center gap-2 text-base font-semibold text-[#1F2937]">
                    <CheckCircle2 className="h-5 w-5 text-[#E50914]" />
                    Enquiry Received ({contactSubmittedId})
                  </div>
                  <p className="mt-2 text-sm text-[#4B5563]">
                    Thank you for contacting NEXOLITE. Our team will respond
                    shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setContactSubmittedId(null)}
                    className="mt-4 text-xs font-semibold text-[#E50914] hover:underline"
                  >
                    Submit another enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleHomeContact} className="mt-5 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      required
                      value={contactName}
                      onChange={(e) => setContactName(e.target.value)}
                      placeholder="Full Name *"
                      className="w-full rounded-md border border-[#E5E7EB] bg-white px-3.5 py-2.5 text-sm text-[#1F2937] focus:border-[#1F2937] focus:outline-none"
                    />
                    <input
                      type="text"
                      required
                      value={contactCompany}
                      onChange={(e) => setContactCompany(e.target.value)}
                      placeholder="Company Name *"
                      className="w-full rounded-md border border-[#E5E7EB] bg-white px-3.5 py-2.5 text-sm text-[#1F2937] focus:border-[#1F2937] focus:outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="email"
                      required
                      value={contactEmail}
                      onChange={(e) => setContactEmail(e.target.value)}
                      placeholder="Work Email *"
                      className="w-full rounded-md border border-[#E5E7EB] bg-white px-3.5 py-2.5 text-sm text-[#1F2937] focus:border-[#1F2937] focus:outline-none"
                    />
                    <input
                      type="tel"
                      value={contactPhone}
                      onChange={(e) => setContactPhone(e.target.value)}
                      placeholder="Phone / WhatsApp"
                      className="w-full rounded-md border border-[#E5E7EB] bg-white px-3.5 py-2.5 text-sm text-[#1F2937] focus:border-[#1F2937] focus:outline-none"
                    />
                  </div>
                  <textarea
                    rows={4}
                    required
                    value={contactMessage}
                    onChange={(e) => setContactMessage(e.target.value)}
                    placeholder="Tell us about your aviation or automotive consumable requirements *"
                    className="w-full rounded-md border border-[#E5E7EB] bg-white px-3.5 py-2.5 text-sm text-[#1F2937] focus:border-[#1F2937] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="inline-flex items-center justify-center rounded-md bg-[#E50914] px-6 py-3 text-sm font-semibold text-white hover:bg-[#C80711] transition-colors"
                  >
                    Submit Enquiry
                  </button>
                </form>
              )}
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
