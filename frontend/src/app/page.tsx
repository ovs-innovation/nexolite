"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  Building2,
  CheckCircle2,
  Globe2,
  Mail,
  MapPin,
  Phone,
  Quote,
  Send,
  Users,
} from "lucide-react";
import { useBrand } from "@/context/BrandContext";
import { HeroSection } from "@/components/HeroSection";
import { PartnerLogosSlider } from "@/components/PartnerLogosSlider";
import { Reveal } from "@/components/Reveal";

const TESTIMONIALS = [
  {
    name: "Rajesh Kulkarni",
    company: "SkyLine MRO Services",
    quote:
      "NEXOLITE has streamlined our AOG consumables and rotable sourcing. Their FAA 8130-3 paperwork verification saves our receiving team hours every week.",
  },
  {
    name: "Ananya Deshmukh",
    company: "AeroFleet India",
    quote:
      "Consistent stock availability from their Sonipat hub and transparent lead times. Whenever we escalate an urgent requirement, their team responds immediately.",
  },
  {
    name: "Vikramaditya Nair",
    company: "Horizon Aviation",
    quote:
      "Dependable partner for aerospace sealants, brake assemblies, and hydraulic spares. Every batch arrives well-packed with complete trace documentation.",
  },
];

const ABOUT_IMAGES = [
  "/images/company-intro.jpg",
  "/images/why-choose.jpg",
  "/images/promo-aog-engineer.jpg",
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
  const { categories, brand, addEnquiry } = useBrand();
  const [aboutIdx, setAboutIdx] = useState(0);
  const [testimonialIdx, setTestimonialIdx] = useState(0);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [inquiryType, setInquiryType] = useState("Inquiry");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  useEffect(() => {
    const t = window.setInterval(() => {
      setAboutIdx((i) => (i + 1) % ABOUT_IMAGES.length);
    }, 4000);
    return () => window.clearInterval(t);
  }, []);

  useEffect(() => {
    const t = window.setInterval(() => {
      setTestimonialIdx((i) => (i + 1) % TESTIMONIALS.length);
    }, 6000);
    return () => window.clearInterval(t);
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      const created = await addEnquiry({
        name,
        company: inquiryType,
        email,
        phone,
        productName: `Homepage ${inquiryType}`,
        quantity: "Per Enquiry",
        message,
      });
      setSubmittedId(created.id);
      setName("");
      setEmail("");
      setPhone("");
      setMessage("");
      setInquiryType("Inquiry");
    } finally {
      setSubmitting(false);
    }
  };

  const primaryCategories = PRODUCT_FILTER_CATEGORIES;
  const displayCategories =
    categories.length > 0 ? categories : primaryCategories;

  return (
      <div className="bg-white text-[#111317] overflow-x-clip">
      <HeroSection />
      <PartnerLogosSlider />

      {/* Our Products — flip cards */}
      <section id="products-section" className="py-10 sm:py-16 bg-[#F4F5F7]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <Reveal>
            <div className="nx-section-title !pb-5 sm:!pb-7">
              <h3>
                Our <span>Products</span>
              </h3>
            </div>
          </Reveal>

          <div className="flex flex-wrap justify-center -m-2.5">
            {displayCategories.map((cat, idx) => {
              const href = FILTERABLE.has(cat.name)
                ? `/products?category=${encodeURIComponent(cat.name)}`
                : "/products";
              return (
                <Reveal
                  key={cat.id}
                  delayMs={idx * 40}
                  className="w-full sm:w-1/2 lg:w-1/3 xl:w-1/4 p-2 sm:p-2.5"
                >
                  <Link href={href} className="nx-flip-card block group">
                    <div className="nx-flip-inner shadow-sm">
                      <div className="nx-flip-face">
                        <img
                          src={cat.image}
                          alt={cat.name}
                          className="absolute inset-0 h-full w-full object-cover"
                        />
                        <div className="absolute inset-0 bg-[#111317]/55 sm:bg-[#111317]/50 group-hover:bg-[#111317]/40 transition-colors" />
                        <span className="relative z-10 px-4 text-center text-base sm:text-sm lg:text-base font-bold uppercase tracking-wide text-white drop-shadow-md">
                          {cat.name}
                        </span>
                      </div>
                      <div className="nx-flip-face nx-flip-back">
                        View {cat.name}
                      </div>
                    </div>
                  </Link>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Belief / About split */}
      <section id="about" className="bg-white">
        <div className="grid grid-cols-1 lg:grid-cols-2">
          <div className="relative min-h-[320px] sm:min-h-[420px] lg:min-h-[520px] overflow-hidden bg-[#111]">
            {ABOUT_IMAGES.map((src, idx) => (
              <img
                key={src}
                src={src}
                alt="NEXOLITE operations"
                className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
                  idx === aboutIdx ? "opacity-100" : "opacity-0"
                }`}
              />
            ))}
            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 flex gap-2 z-10">
              {ABOUT_IMAGES.map((_, idx) => (
                <button
                  key={idx}
                  type="button"
                  aria-label={`About image ${idx + 1}`}
                  onClick={() => setAboutIdx(idx)}
                  className={`h-2 w-2 rounded-full cursor-pointer ${
                    idx === aboutIdx ? "bg-white" : "bg-white/40"
                  }`}
                />
              ))}
            </div>
          </div>

          <div className="flex items-center bg-[#f8fafc] px-6 sm:px-10 lg:px-14 py-12 sm:py-16">
            <Reveal direction="right">
              <p className="text-sm font-semibold text-[#EA580C] uppercase tracking-wide">
                We strongly believe,
              </p>
              <h2 className="mt-3 font-display text-2xl sm:text-3xl font-bold text-[#111317] leading-snug">
                Great things in business are never done by one person!!
              </h2>
              <p className="mt-5 text-sm sm:text-base text-[#4E535E] leading-relaxed">
                At NEXOLITE, we leave no stone unturned for our people to learn
                &amp; experience anything &amp; everything.
              </p>
              <p className="mt-4 text-base sm:text-lg font-bold text-[#EA580C] italic">
                We are not audit ready, we are &ldquo;always ready&rdquo;
              </p>
              <Link
                href="/about"
                className="mt-8 inline-flex items-center rounded-md bg-[#EA580C] hover:bg-[#C2410C] px-5 py-2.5 text-sm font-bold text-white transition-colors"
              >
                About Us
              </Link>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Achievements */}
      <section id="counts" className="py-14 sm:py-16 bg-white">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <Reveal>
            <div className="nx-section-title">
              <h3>
                Achieve<span>ments</span>
              </h3>
            </div>
          </Reveal>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
            {[
              {
                icon: Building2,
                target: 8,
                suffix: "+",
                label: "Years in Business",
              },
              {
                icon: Users,
                target: 98,
                suffix: "%",
                label: "Customer Satisfaction",
              },
              {
                icon: CheckCircle2,
                target: 150,
                suffix: "+",
                label: "Customers",
              },
              {
                icon: Globe2,
                target: 40,
                suffix: "+",
                label: "Global supplier base",
              },
            ].map((item, idx) => (
              <Reveal key={item.label} delayMs={idx * 70}>
                <div className="rounded-xl border border-black/[0.06] bg-[#F4F5F7] px-4 py-8 text-center hover:border-[#EA580C]/40 hover:shadow-md transition-all">
                  <div className="mx-auto mb-3 inline-flex h-12 w-12 items-center justify-center rounded-full bg-[#EA580C] text-white">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <p className="font-display text-3xl sm:text-4xl font-bold text-[#111317]">
                    <AnimatedCounter
                      target={item.target}
                      suffix={item.suffix}
                    />
                  </p>
                  <p className="mt-2 text-sm text-[#7C828E]">{item.label}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section
        id="testimonials"
        className="relative py-16 sm:py-20 bg-[#111317] text-white overflow-hidden"
      >
        <div
          className="absolute inset-0 opacity-25 bg-cover bg-center"
          style={{ backgroundImage: "url(/images/industry-aviation.jpg)" }}
        />
        <div className="absolute inset-0 bg-[#111317]/80" />

        <div className="relative z-10 max-w-[900px] mx-auto px-4 sm:px-6 text-center">
          <div className="nx-section-title !pb-8">
            <h3 className="!text-white">
              Testi<span className="!text-[#EA580C]">monials</span>
            </h3>
          </div>

          {TESTIMONIALS.map((item, idx) =>
            idx === testimonialIdx ? (
              <div key={item.name} className="animate-nexolite-reveal">
                <Quote className="mx-auto h-8 w-8 text-white/40 mb-4" />
                <p className="text-base sm:text-lg leading-relaxed text-white/95 font-light">
                  {item.quote}
                </p>
                <h4 className="mt-6 text-lg font-bold text-white">{item.name}</h4>
                <p className="text-sm text-[#EA580C]">{item.company}</p>
              </div>
            ) : null
          )}

          <div className="mt-8 flex items-center justify-center gap-2">
            {TESTIMONIALS.map((_, idx) => (
              <button
                key={idx}
                type="button"
                aria-label={`Go to slide ${idx + 1}`}
                onClick={() => setTestimonialIdx(idx)}
                className={`h-2.5 w-2.5 rounded-full cursor-pointer transition-colors ${
                  idx === testimonialIdx ? "bg-white" : "bg-white/35"
                }`}
              />
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section id="contact-section" className="py-14 sm:py-16 bg-[#F4F5F7]">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <Reveal>
            <div className="nx-section-title">
              <h3>
                <span>Contact Us</span>
              </h3>
            </div>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <Reveal className="lg:col-span-5 space-y-4">
              <div className="rounded-xl bg-white border border-[#E2E5EC] p-5 sm:p-6">
                <div className="flex items-start gap-3">
                  <MapPin className="h-6 w-6 text-[#EA580C] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-[#111317] text-lg">Head Office</h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#4E535E]">
                      {brand.registeredAddress}
                    </p>
                    <p className="mt-3 text-sm text-[#4E535E]">
                      <span className="inline-flex items-center gap-1.5">
                        <Phone className="h-3.5 w-3.5 text-[#EA580C]" />
                        Call: {brand.contactPhone}
                      </span>
                      <br />
                      <span className="inline-flex items-center gap-1.5 mt-1">
                        <Mail className="h-3.5 w-3.5 text-[#EA580C]" />
                        Email: {brand.contactEmail}
                      </span>
                    </p>
                  </div>
                </div>
              </div>

              <div className="rounded-xl bg-white border border-[#E2E5EC] p-5 sm:p-6">
                <div className="flex items-start gap-3">
                  <MapPin className="h-6 w-6 text-[#EA580C] shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-bold text-[#111317] text-lg">
                      Aviation Parts Division
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#4E535E]">
                      {brand.address}
                    </p>
                    <p className="mt-3 text-sm text-[#4E535E]">
                      WhatsApp: {brand.whatsapp}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal delayMs={80} className="lg:col-span-7">
              <div className="rounded-xl bg-white border border-[#E2E5EC] p-6 sm:p-8">
                {submittedId ? (
                  <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-6">
                    <div className="flex items-center gap-2 text-base font-semibold text-[#111317]">
                      <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                      <span>Form Submitted ({submittedId})</span>
                    </div>
                    <p className="mt-2 text-sm text-[#4E535E]">
                      Thank you! Our team will respond shortly.
                    </p>
                    <button
                      type="button"
                      onClick={() => setSubmittedId(null)}
                      className="mt-4 text-xs font-semibold text-[#EA580C] hover:underline cursor-pointer"
                    >
                      Send another message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Your Name"
                        className="w-full rounded-md border border-black/[0.1] bg-white px-3.5 py-2.5 text-sm text-[#111317] focus:border-[#EA580C] focus:outline-none"
                      />
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="Your Email"
                        className="w-full rounded-md border border-black/[0.1] bg-white px-3.5 py-2.5 text-sm text-[#111317] focus:border-[#EA580C] focus:outline-none"
                      />
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <select
                        value={inquiryType}
                        onChange={(e) => setInquiryType(e.target.value)}
                        className="w-full rounded-md border border-black/[0.1] bg-white px-3.5 py-2.5 text-sm text-[#111317] focus:border-[#EA580C] focus:outline-none"
                      >
                        <option value="Inquiry">Inquiry</option>
                        <option value="Product Query">Product Query</option>
                      </select>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="Contact Number"
                        className="w-full rounded-md border border-black/[0.1] bg-white px-3.5 py-2.5 text-sm text-[#111317] focus:border-[#EA580C] focus:outline-none"
                      />
                    </div>
                    <textarea
                      rows={5}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Message"
                      className="w-full rounded-md border border-black/[0.1] bg-white px-3.5 py-2.5 text-sm text-[#111317] focus:border-[#EA580C] focus:outline-none"
                    />
                    <button
                      type="submit"
                      disabled={submitting}
                      className="inline-flex items-center gap-2 rounded-md bg-[#EA580C] hover:bg-[#C2410C] px-6 py-3 text-sm font-bold text-white transition-colors disabled:opacity-60 cursor-pointer"
                    >
                      <Send className="h-4 w-4" />
                      <span>{submitting ? "Sending..." : "Submit Form"}</span>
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

const PRODUCT_FILTER_CATEGORIES = [
  {
    id: "engine-propulsion",
    name: "Engine & Propulsion Parts",
    description: "",
    image: "/images/cat-hero-engine.jpg",
  },
  {
    id: "landing-gear-hydraulics",
    name: "Landing Gear & Hydraulics",
    description: "",
    image: "/images/cat-card-brakes.jpg",
  },
  {
    id: "airframe-fasteners",
    name: "Airframe & Fasteners",
    description: "",
    image: "/images/prod-titanium-fasteners.jpg",
  },
  {
    id: "avionics-rotables",
    name: "Avionics & Rotables",
    description: "",
    image: "/images/cat-card-avionics.jpg",
  },
];

const FILTERABLE = new Set([
  "Engine & Propulsion Parts",
  "Landing Gear & Hydraulics",
  "Airframe & Fasteners",
  "Avionics & Rotables",
]);
