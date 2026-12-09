"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  BadgeCheck,
  CheckCircle2,
  Clock,
  Compass,
  FileCheck2,
  Globe2,
  Layers,
  MapPin,
  PackageCheck,
  Plane,
  ShieldCheck,
  Sparkles,
  Truck,
  Wrench,
} from "lucide-react";
import { useBrand } from "@/context/BrandContext";
import { Reveal } from "@/components/Reveal";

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

    const startAnimation = () => {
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
        const elapsed = now - startTime;
        const t = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - t, 3);
        const current = target * eased;
        setDisplay(
          decimals > 0
            ? current.toFixed(decimals)
            : Math.round(current).toLocaleString("en-US")
        );
        if (t < 1) {
          requestAnimationFrame(tick);
        }
      };

      requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting) {
          startAnimation();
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

const PILLAR_TABS = [
  {
    id: "mission",
    label: "Our Mission",
    heading: "Zero-Compromise Readiness for Commercial Fleets & MROs",
    body: "Grounded aircraft cost operators thousands every hour. NEXOLITE bridges the gap between certified OEM stockists and active Part-145 maintenance hangars—delivering verified airframe, engine, and avionics rotables with transparent lead times.",
    bullets: [
      "Single-point sourcing across engine, landing gear, hydraulics & avionics",
      "Direct B2B commercial quoting tailored to maintenance schedules",
      "Consistent inventory readiness from our Sonipat & New Delhi hubs",
    ],
  },
  {
    id: "quality",
    label: "Quality & Traceability",
    heading: "Full Paperwork Traceability on Every Release",
    body: "Every serviceable, new, or overhauled component shipped by NEXOLITE undergoes strict incoming documentation review, part-number verification, and physical condition inspection before entering dispatch.",
    bullets: [
      "FAA 8130-3 & EASA Form 1 dual-release tags where applicable",
      "OEM Certificate of Conformance (CoC) & back-to-birth trace archives",
      "Batch-controlled shelf-life and ESD-safe packaging compliance",
    ],
  },
  {
    id: "aog",
    label: "AOG Logistics",
    heading: "24/7 AOG Desk Built for Urgent Turnarounds",
    body: "When an Aircraft-on-Ground situation hits, standard procurement cycles are too slow. Our dedicated AOG desk coordinates rapid warehouse picking, customs-ready documentation, and priority courier routing worldwide.",
    bullets: [
      "Rapid quote turnaround within hours for urgent AOG requests",
      "ATA Spec 300 & shock-protected packaging for sensitive rotables",
      "Dedicated WhatsApp, phone, and email escalation channels",
    ],
  },
] as const;

const CAPABILITY_CARDS = [
  {
    title: "Engine & Propulsion Spares",
    eyebrow: "CFM56 / LEAP / GE / PW",
    desc: "High-pressure turbine blades, fuel nozzles, igniters, and APU starter assemblies.",
    bg: "bg-[#FFF6EC]",
    image: "/images/prod-turbine-blade.jpg",
    href: "/products?category=Engine%20%26%20Propulsion%20Parts",
  },
  {
    title: "Landing Gear & Brakes",
    eyebrow: "AIRBUS & BOEING FLEETS",
    desc: "Carbon multi-disc brake stacks, torque links, wheel bearings, and retraction actuators.",
    bg: "bg-[#ECFDF3]",
    image: "/images/prod-carbon-brake.jpg",
    href: "/products?category=Landing%20Gear%20%26%20Brakes",
  },
  {
    title: "Hydraulics & Actuation",
    eyebrow: "3000–5000 PSI SYSTEMS",
    desc: "Axial piston hydraulic actuators, servo valves, reservoirs, and high-pressure manifolds.",
    bg: "bg-[#EFF6FF]",
    image: "/images/prod-hydraulic-actuator.jpg",
    href: "/products?category=Hydraulics%20%26%20Actuators",
  },
  {
    title: "Avionics & Fasteners",
    eyebrow: "SENSORS & STRUCTURAL",
    desc: "Heated pitot-static probes, air data modules, and NAS/MS titanium structural fasteners.",
    bg: "bg-[#FAF5FF]",
    image: "/images/prod-pitot-probe.jpg",
    href: "/products?category=Avionics%20%26%20Sensors",
  },
];

const WORKFLOW_STEPS = [
  {
    step: "01",
    icon: Compass,
    title: "Part Identification",
    desc: "Share your required P/N, alternate numbers, or aircraft platform for immediate cross-reference.",
  },
  {
    step: "02",
    icon: FileCheck2,
    title: "Trace & Tag Verification",
    desc: "We verify FAA 8130-3, EASA Form 1, or OEM CoC documentation and shelf-life status upfront.",
  },
  {
    step: "03",
    icon: PackageCheck,
    title: "Commercial Quotation",
    desc: "Receive clear unit pricing, condition codes (NE / OH / SV), MOQ, and dispatch timelines.",
  },
  {
    step: "04",
    icon: Globe2,
    title: "Priority Dispatch",
    desc: "Parts are packed to ATA / ESD standards and shipped from our India hubs to your hangar.",
  },
];

const CERTIFICATES = [
  {
    code: "FAA 8130-3",
    title: "Authorized Release Certificate",
    desc: "Dual-release airworthiness approval tags provided for eligible rotable, engine, and avionics spares.",
    icon: BadgeCheck,
    accent: "bg-[#FFF6EC] text-[#EA580C]",
  },
  {
    code: "EASA FORM 1",
    title: "European Aviation Traceability",
    desc: "Full receiving-inspection paperwork matching Part-145 maintenance organization audit requirements.",
    icon: ShieldCheck,
    accent: "bg-[#EFF6FF] text-[#1D4ED8]",
  },
  {
    code: "AS9120 / ISO",
    title: "Quality Management Alignment",
    desc: "Structured lot tracking, shelf-life monitoring, and climate-controlled storage for aviation consumables.",
    icon: Award,
    accent: "bg-[#ECFDF3] text-[#15803D]",
  },
  {
    code: "OEM CoC",
    title: "Back-to-Birth Documentation",
    desc: "Manufacturer Certificates of Conformance and non-incident statements archived for every batch.",
    icon: FileCheck2,
    accent: "bg-[#FAF5FF] text-[#7E22CE]",
  },
];

const PRODUCT_BENEFITS = [
  {
    icon: ShieldCheck,
    title: "Verified Airworthiness Trace",
    desc: "Every part and consumable ships with checked release tags, lot numbers, and shelf-life clarity.",
  },
  {
    icon: Clock,
    title: "24/7 Priority AOG Dispatch",
    desc: "Urgent line-maintenance requests receive immediate picking and same-day courier coordination.",
  },
  {
    icon: Sparkles,
    title: "Direct B2B Volume Pricing",
    desc: "Transparent commercial quotes tailored to fleet contracts, MRO checks, and recurring orders.",
  },
  {
    icon: Layers,
    title: "One-Step Multi-SKU Sourcing",
    desc: "Consolidate engine spares, brakes, sealants, and fasteners under a single accountable vendor.",
  },
  {
    icon: PackageCheck,
    title: "ATA Spec 300 & ESD Packing",
    desc: "Shock-protected, moisture-sealed, and static-safe packaging engineered for sensitive rotables.",
  },
  {
    icon: Truck,
    title: "Reliable Hub Fulfillment",
    desc: "Fast regional and international shipping from our Sonipat Parts Division and New Delhi office.",
  },
];

const TIMELINE_MILESTONES = [
  {
    year: "2020",
    badge: "Foundation",
    title: "Incorporated in New Delhi",
    desc: "Established TRUOMEGA AVIATION (INDIA) PRIVATE LIMITED with a focus on dependable aviation consumables and B2B procurement.",
  },
  {
    year: "2022",
    badge: "Expansion",
    title: "Sonipat Parts & Tapes Division",
    desc: "Launched our dedicated Sonipat, Haryana warehouse and automotive/aviation tapes division to scale stocked inventory and dispatch speed.",
  },
  {
    year: "2024",
    badge: "Traceability",
    title: "Expanded Rotables & Dual-Release Line",
    desc: "Added certified turbine spares, carbon brake assemblies, hydraulic actuators, and FAA 8130-3 / EASA Form 1 verified sourcing.",
  },
  {
    year: "2026",
    badge: "Digital Platform",
    title: "NEXOLITE B2B Quote & AOG Desk",
    desc: "Rolled out our unified digital catalog and 24/7 rapid RFQ platform serving 150+ airline, MRO, and industrial fleet teams.",
  },
];

export default function AboutPage() {
  const { brand } = useBrand();
  const [activeTab, setActiveTab] =
    useState<(typeof PILLAR_TABS)[number]["id"]>("mission");

  const currentTab =
    PILLAR_TABS.find((t) => t.id === activeTab) ?? PILLAR_TABS[0];

  return (
    <div className="bg-white text-[#111317] overflow-x-clip">
      {/* 1. ARCHITECTURAL HERO SPLIT */}
      <section className="bg-[#F4F5F7] border-b border-black/[0.06]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-6 space-y-6">
              <div className="animate-hero-line-1 inline-flex items-center gap-2 rounded-full bg-white border border-black/[0.08] px-3.5 py-1.5 shadow-xs">
                <span className="h-2 w-2 rounded-full bg-[#EA580C] animate-pulse-orange" />
                <span className="font-tech text-[10.5px] uppercase tracking-[0.18em] text-[#4E535E]">
                  About NEXOLITE &bull; {brand.tagline}
                </span>
              </div>

              <h1 className="animate-hero-line-1 font-display text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#111317] leading-[1.08]">
                Engineering Traceability for{" "}
                <span className="text-[#EA580C]">Flight-Critical</span>{" "}
                Supply.
              </h1>

              <p className="animate-hero-line-2 text-base sm:text-lg text-[#4E535E] leading-relaxed max-w-xl">
                <strong className="font-semibold text-[#111317]">
                  {brand.companyName}
                </strong>{" "}
                supplies certified aircraft engine spares, landing gear
                assemblies, hydraulic actuators, structural fasteners, and
                avionics rotables to commercial airlines and Part-145 MRO
                hangars.
              </p>

              <ul className="animate-hero-line-2 space-y-2.5 pt-1">
                {[
                  "FAA 8130-3 & EASA Form 1 dual-release traceability",
                  "24/7 AOG dispatch from Sonipat & New Delhi hubs",
                  "Direct B2B commercial quotes with verified lead times",
                ].map((item) => (
                  <li
                    key={item}
                    className="flex items-center gap-2.5 text-sm font-medium text-[#111317]"
                  >
                    <CheckCircle2 className="h-4 w-4 text-[#EA580C] shrink-0" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="animate-hero-line-2 pt-2 flex flex-wrap gap-3">
                <Link
                  href="/products"
                  className="group inline-flex items-center gap-2 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0"
                >
                  <span>Browse Certified Parts</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/contact"
                  className="inline-flex items-center rounded-xl border border-black/[0.12] bg-white hover:border-[#111317] px-6 py-3 text-sm font-semibold text-[#111317] transition-all duration-200 hover:-translate-y-0.5"
                >
                  Contact Sales Desk
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <Reveal direction="right" delayMs={100}>
                <div className="relative">
                  <div className="group aspect-[16/10] w-full overflow-hidden rounded-2xl border border-black/[0.08] bg-white shadow-lg shadow-black/[0.04]">
                    <img
                      src="/images/hero-aviation.jpg"
                      alt="NEXOLITE commercial aircraft maintenance hangar"
                      className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                  </div>

                  {/* Floating AOG Readiness Card */}
                  <div className="hidden sm:flex items-center gap-3.5 absolute -bottom-5 left-6 rounded-xl border border-black/[0.08] bg-white/95 backdrop-blur-md px-4 py-3 shadow-lg shadow-black/[0.06]">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-lg bg-[#111317] text-white shrink-0">
                      <Plane className="h-5 w-5 text-[#EA580C]" />
                    </div>
                    <div>
                      <p className="font-tech text-[10px] uppercase tracking-[0.16em] text-[#7C828E]">
                        MRO &amp; Fleet Partner
                      </p>
                      <p className="text-sm font-semibold text-[#111317]">
                        Airbus &bull; Boeing &bull; CFM56 / LEAP
                      </p>
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 2. ANIMATED METRICS STRIP */}
      <section className="bg-white border-b border-black/[0.06]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 py-10 lg:py-12">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
            {[
              {
                value: 12500,
                suffix: "+",
                decimals: 0,
                label: "Line & Base Maintenance SKUs",
              },
              {
                value: 99.4,
                suffix: "%",
                decimals: 1,
                label: "On-Time B2B Dispatch Accuracy",
              },
              {
                value: 24,
                suffix: "/7",
                decimals: 0,
                label: "Dedicated AOG Support Desk",
              },
              {
                value: 100,
                suffix: "%",
                decimals: 0,
                label: "Verified Tag & Trace Compliance",
              },
            ].map((stat, idx) => (
              <Reveal key={stat.label} delayMs={idx * 70}>
                <div className="rounded-2xl border border-black/[0.06] bg-[#F4F5F7]/60 p-5 sm:p-6 hover:border-[#EA580C]/40 transition-colors">
                  <p className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-[#111317]">
                    <AnimatedCounter
                      target={stat.value}
                      suffix={stat.suffix}
                      decimals={stat.decimals}
                    />
                  </p>
                  <p className="mt-1.5 text-xs sm:text-sm text-[#4E535E]">
                    {stat.label}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE PILLARS & ENGINEERING STORY */}
      <section className="py-16 lg:py-24 bg-white border-b border-black/[0.06]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <Reveal direction="left" className="lg:col-span-6">
              <div className="grid grid-cols-12 gap-4 items-end">
                <div className="col-span-7 overflow-hidden rounded-2xl border border-black/[0.06] bg-[#F4F5F7]">
                  <img
                    src="/images/company-intro.jpg"
                    alt="Aircraft turbine inspection"
                    className="aspect-[4/5] w-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="col-span-5 space-y-4">
                  <div className="overflow-hidden rounded-2xl border border-black/[0.06] bg-[#F4F5F7]">
                    <img
                      src="/images/industry-aviation.jpg"
                      alt="Landing gear inspection"
                      className="aspect-square w-full object-cover hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="rounded-2xl bg-[#111317] text-white p-5">
                    <ShieldCheck className="h-6 w-6 text-[#EA580C] mb-2.5" />
                    <p className="text-sm font-semibold">
                      Dual-Release Ready
                    </p>
                    <p className="mt-1 text-xs text-white/70 leading-relaxed">
                      Every shipment paired with verified paperwork for Part-145
                      receiving inspection.
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal direction="right" delayMs={100} className="lg:col-span-6">
              <p className="font-tech text-[11px] uppercase tracking-[0.2em] text-[#EA580C]">
                Who We Are
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-4xl font-semibold tracking-[-0.02em] text-[#111317]">
                Built for Aviation Procurement &amp; Hangar Reliability
              </h2>

              {/* Interactive Pill Tabs */}
              <div className="mt-6 inline-flex flex-wrap gap-2 rounded-xl bg-[#F4F5F7] p-1.5 border border-black/[0.06]">
                {PILLAR_TABS.map((tab) => {
                  const active = tab.id === activeTab;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      className={`rounded-lg px-4 py-2 text-xs sm:text-sm font-semibold transition-all duration-200 ${
                        active
                          ? "bg-[#111317] text-white shadow-xs"
                          : "text-[#4E535E] hover:text-[#111317]"
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              <div
                key={currentTab.id}
                className="mt-6 space-y-4 animate-nexolite-reveal"
              >
                <h3 className="text-xl font-semibold text-[#111317]">
                  {currentTab.heading}
                </h3>
                <p className="text-sm sm:text-base text-[#4E535E] leading-relaxed">
                  {currentTab.body}
                </p>
                <ul className="space-y-2.5 pt-2">
                  {currentTab.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-sm text-[#111317]"
                    >
                      <CheckCircle2 className="h-4 w-4 text-[#EA580C] shrink-0 mt-0.5" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. CERTIFICATES & COMPLIANCE */}
      <section className="py-16 lg:py-20 bg-[#F4F5F7]/60 border-b border-black/[0.06]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
          <Reveal className="text-center max-w-2xl mx-auto mb-12">
            <p className="font-tech text-[11px] uppercase tracking-[0.2em] text-[#EA580C]">
              Certifications &amp; Traceability
            </p>
            <h2 className="mt-1.5 font-display text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-[-0.02em] text-[#111317]">
              Audit-Ready Quality Standards
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#4E535E]">
              Built for Part-145 receiving inspections with transparent paperwork
              and batch verification on every shipment.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CERTIFICATES.map((cert, idx) => (
              <Reveal key={cert.code} delayMs={idx * 80}>
                <div className="rounded-2xl border border-black/[0.07] bg-white p-6 h-full shadow-xs hover:-translate-y-1 hover:shadow-md transition-all duration-300">
                  <div className="flex items-center justify-between mb-4">
                    <div
                      className={`inline-flex h-11 w-11 items-center justify-center rounded-xl ${cert.accent}`}
                    >
                      <cert.icon className="h-5 w-5" />
                    </div>
                    <span className="font-tech text-[11px] font-semibold uppercase tracking-[0.14em] rounded-md bg-[#F4F5F7] px-2.5 py-1 text-[#111317]">
                      {cert.code}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-[#111317]">
                    {cert.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm text-[#4E535E] leading-relaxed">
                    {cert.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. BENEFITS OF BUYING NEXOLITE PRODUCTS (SAAS BENTO GRID) */}
      <section className="py-16 lg:py-20 bg-white border-b border-black/[0.06]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
          <Reveal className="max-w-2xl mb-12">
            <p className="font-tech text-[11px] uppercase tracking-[0.2em] text-[#EA580C]">
              Why Buy From NEXOLITE
            </p>
            <h2 className="mt-1.5 font-display text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-[-0.02em] text-[#111317]">
              Designed for Modern Aerospace &amp; Fleet Procurement
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {PRODUCT_BENEFITS.map((benefit, idx) => (
              <Reveal key={benefit.title} delayMs={idx * 70}>
                <div className="group rounded-2xl border border-black/[0.07] bg-[#F4F5F7]/45 p-6 h-full hover:bg-white hover:border-[#EA580C]/40 hover:shadow-md transition-all duration-300">
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white border border-black/[0.07] text-[#EA580C] mb-4 group-hover:bg-[#EA580C] group-hover:text-white transition-colors">
                    <benefit.icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-semibold text-[#111317]">
                    {benefit.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#4E535E] leading-relaxed">
                    {benefit.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. COMPANY STORY TIMELINE (TIMEWISE MILESTONES) */}
      <section className="py-16 lg:py-24 bg-[#F4F5F7]/60 border-b border-black/[0.06]">
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-10">
          <Reveal className="text-center max-w-2xl mx-auto mb-14">
            <p className="font-tech text-[11px] uppercase tracking-[0.2em] text-[#EA580C]">
              Our Journey
            </p>
            <h2 className="mt-1.5 font-display text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-[-0.02em] text-[#111317]">
              How NEXOLITE Grew Into a Trusted Supply Partner
            </h2>
          </Reveal>

          <div className="relative">
            {/* Vertical Timeline Line */}
            <div
              aria-hidden="true"
              className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-black/[0.12] md:-translate-x-1/2"
            />

            <div className="space-y-8 md:space-y-12">
              {TIMELINE_MILESTONES.map((item, idx) => {
                const isEven = idx % 2 === 0;
                return (
                  <Reveal
                    key={item.year}
                    direction={isEven ? "left" : "right"}
                    delayMs={idx * 90}
                  >
                    <div className="relative flex flex-col md:flex-row md:items-center">
                      {/* Center / Left Dot */}
                      <div className="absolute left-4 md:left-1/2 top-6 md:top-1/2 -translate-x-1/2 md:-translate-y-1/2 z-10 flex h-4 w-4 items-center justify-center rounded-full bg-[#EA580C] ring-4 ring-[#F4F5F7]" />

                      {/* Card */}
                      <div
                        className={`pl-12 md:pl-0 md:w-1/2 ${
                          isEven ? "md:pr-10 md:text-right" : "md:ml-auto md:pl-10"
                        }`}
                      >
                        <div className="rounded-2xl border border-black/[0.07] bg-white p-6 shadow-xs hover:shadow-md transition-shadow">
                          <div
                            className={`flex items-center gap-2.5 mb-2 ${
                              isEven ? "md:justify-end" : ""
                            }`}
                          >
                            <span className="font-tech text-xs font-semibold rounded-full bg-[#111317] text-white px-3 py-1">
                              {item.year}
                            </span>
                            <span className="font-tech text-[10.5px] uppercase tracking-[0.16em] text-[#EA580C]">
                              {item.badge}
                            </span>
                          </div>
                          <h3 className="text-lg font-semibold text-[#111317]">
                            {item.title}
                          </h3>
                          <p className="mt-2 text-sm text-[#4E535E] leading-relaxed">
                            {item.desc}
                          </p>
                        </div>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </div>
      </section>

      {/* 7. CORE CAPABILITIES (PASTEL EDITORIAL GRID) */}
      <section className="py-16 lg:py-20 bg-[#F4F5F7]/60 border-b border-black/[0.06]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
          <Reveal className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="font-tech text-[11px] uppercase tracking-[0.2em] text-[#EA580C]">
                Core Inventory Divisions
              </p>
              <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[#111317]">
                What We Supply Across the Airframe
              </h2>
            </div>
            <Link
              href="/products"
              className="group inline-flex items-center gap-1.5 text-sm font-semibold text-[#111317] hover:text-[#EA580C] transition-colors"
            >
              <span>View Full Parts Catalog</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CAPABILITY_CARDS.map((card, idx) => (
              <Reveal key={card.title} delayMs={idx * 80}>
                <Link
                  href={card.href}
                  className={`group flex flex-col justify-between h-full rounded-2xl border border-black/[0.06] ${card.bg} overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-lg`}
                >
                  <div className="p-5">
                    <p className="font-tech text-[10px] uppercase tracking-[0.16em] text-[#7C828E]">
                      {card.eyebrow}
                    </p>
                    <h3 className="mt-1.5 text-lg font-semibold text-[#111317]">
                      {card.title}
                    </h3>
                    <p className="mt-2 text-xs sm:text-sm text-[#4E535E] leading-relaxed">
                      {card.desc}
                    </p>
                  </div>
                  <div className="px-5 pb-5 space-y-4">
                    <div className="aspect-[16/10] w-full overflow-hidden rounded-xl border border-black/[0.06] bg-white">
                      <img
                        src={card.image}
                        alt={card.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                    </div>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#EA580C]">
                      Explore Division
                      <ArrowRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-1" />
                    </span>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 5. 4-STEP FULFILLMENT WORKFLOW */}
      <section className="py-16 lg:py-20 bg-white border-b border-black/[0.06]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
          <Reveal className="max-w-2xl mb-12">
            <p className="font-tech text-[11px] uppercase tracking-[0.2em] text-[#EA580C]">
              Procurement Workflow
            </p>
            <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[#111317]">
              From Part Number Enquiry to Hangar Delivery
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {WORKFLOW_STEPS.map((item, idx) => (
              <Reveal key={item.step} delayMs={idx * 90}>
                <div className="group rounded-2xl border border-black/[0.06] bg-[#F4F5F7]/50 p-6 h-full hover:bg-white hover:border-[#111317]/25 hover:shadow-md transition-all duration-300">
                  <div className="flex items-center justify-between mb-5">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#111317] text-white group-hover:bg-[#EA580C] transition-colors">
                      <item.icon className="h-5 w-5" />
                    </div>
                    <span className="font-tech text-xl font-semibold text-black/15">
                      {item.step}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-[#111317]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#4E535E] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 6. CORPORATE LOCATIONS & CTA BANNER */}
      <section className="relative bg-[#111317] text-white overflow-hidden">
        <img
          src="/images/enquiry-banner.jpg"
          alt="NEXOLITE aerospace facility"
          className="absolute inset-0 h-full w-full object-cover opacity-20"
        />
        <div className="relative z-10 max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 py-16 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <Reveal className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-2 rounded-full bg-white/10 border border-white/15 px-3.5 py-1 text-xs font-medium text-white/90">
                <Wrench className="h-3.5 w-3.5 text-[#EA580C]" />
                <span>{brand.companyName}</span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-semibold tracking-[-0.02em] text-white">
                Need Urgent Aircraft Spares or Fleet Quotes?
              </h2>
              <p className="text-sm sm:text-base text-white/75 max-w-2xl leading-relaxed">
                Connect directly with our Sonipat Parts Division or New Delhi
                corporate office for immediate pricing, trace verification, and
                AOG dispatch.
              </p>
              <div className="pt-3 flex flex-wrap gap-3">
                <Link
                  href="/contact"
                  className="group inline-flex items-center gap-2 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] px-6 py-3.5 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5"
                >
                  <span>Request a B2B Quote</span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
                </Link>
                <Link
                  href="/products"
                  className="inline-flex items-center rounded-xl border border-white/25 bg-white/5 hover:bg-white/15 px-6 py-3.5 text-sm font-semibold text-white transition-colors"
                >
                  Explore Inventory
                </Link>
              </div>
            </Reveal>

            <Reveal delayMs={120} className="lg:col-span-5">
              <div className="rounded-2xl border border-white/15 bg-white/[0.06] backdrop-blur-md p-6 space-y-4 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 text-[#EA580C] shrink-0 mt-1" />
                  <div>
                    <p className="font-tech text-[10px] uppercase tracking-[0.16em] text-white/60">
                      Parts Division
                    </p>
                    <p className="mt-0.5 text-white/90">{brand.address}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 text-[#EA580C] shrink-0 mt-1" />
                  <div>
                    <p className="font-tech text-[10px] uppercase tracking-[0.16em] text-white/60">
                      Registered Office
                    </p>
                    <p className="mt-0.5 text-white/90">
                      {brand.registeredAddress}
                    </p>
                  </div>
                </div>
                <div className="flex items-center gap-3 pt-2 border-t border-white/10">
                  <Clock className="h-4 w-4 text-[#EA580C] shrink-0" />
                  <p className="text-xs text-white/80">
                    AOG Desk: {brand.contactPhone} &bull; {brand.contactEmail}
                  </p>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
