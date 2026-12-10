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
  ExternalLink,
  FileCheck2,
  FileText,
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
import { resolveDocumentUrl } from "@/data/nexoliteData";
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

const CAPABILITY_BGS = [
  "bg-[#FFF6EC]",
  "bg-[#ECFDF3]",
  "bg-[#EFF6FF]",
  "bg-[#FAF5FF]",
];

const WORKFLOW_ICONS = [Compass, FileCheck2, PackageCheck, Globe2];

const CERT_STYLES = [
  { icon: BadgeCheck, accent: "bg-[#FFF6EC] text-[#EA580C]" },
  { icon: ShieldCheck, accent: "bg-[#EFF6FF] text-[#1D4ED8]" },
  { icon: Award, accent: "bg-[#ECFDF3] text-[#15803D]" },
  { icon: FileCheck2, accent: "bg-[#FAF5FF] text-[#7E22CE]" },
];

const BENEFIT_ICONS = [
  ShieldCheck,
  Clock,
  Sparkles,
  Layers,
  PackageCheck,
  Truck,
];

function isPdfSource(url: string): boolean {
  const clean = url.trim().toLowerCase();
  return (
    clean.startsWith("data:application/pdf") ||
    /\.pdf($|\?)/i.test(clean) ||
    (clean.includes("/raw/upload/") && !/\.(png|jpe?g|webp|gif)($|\?)/i.test(clean))
  );
}

function openCertificatePdf(source: string) {
  if (!source.startsWith("data:application/pdf")) {
    window.open(resolveDocumentUrl(source), "_blank", "noopener,noreferrer");
    return;
  }
  const base64 = source.split(",")[1];
  if (!base64) return;
  const binary = atob(base64);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  const blobUrl = URL.createObjectURL(new Blob([bytes], { type: "application/pdf" }));
  window.open(blobUrl, "_blank", "noopener,noreferrer");
}

export default function AboutPage() {
  const { brand, aboutPage } = useBrand();
  const pillars = aboutPage.pillars;
  const [activeTab, setActiveTab] = useState<string>(
    pillars[0]?.id || "mission"
  );

  useEffect(() => {
    if (pillars.length > 0 && !pillars.some((t) => t.id === activeTab)) {
      setActiveTab(pillars[0].id);
    }
  }, [pillars, activeTab]);

  const currentTab = pillars.find((t) => t.id === activeTab) ?? pillars[0];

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
                  {aboutPage.heroBadgePrefix} &bull; {brand.tagline}
                </span>
              </div>

              <h1 className="animate-hero-line-1 font-display text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#111317] leading-[1.08]">
                {aboutPage.heroTitle}{" "}
                <span className="text-[#EA580C]">
                  {aboutPage.heroHighlight}
                </span>{" "}
                {aboutPage.heroSuffix}
              </h1>

              <p className="animate-hero-line-2 text-base sm:text-lg text-[#4E535E] leading-relaxed max-w-xl">
                <strong className="font-semibold text-[#111317]">
                  {brand.companyName}
                </strong>{" "}
                {aboutPage.heroSubtitle}
              </p>

              <ul className="animate-hero-line-2 space-y-2.5 pt-1">
                {aboutPage.heroBullets.map((item) => (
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
                      src={aboutPage.heroImage || "/images/hero-aviation.jpg"}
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
                        {aboutPage.heroCardEyebrow}
                      </p>
                      <p className="text-sm font-semibold text-[#111317]">
                        {aboutPage.heroCardTitle}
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
            {aboutPage.metrics.map((stat, idx) => (
              <Reveal key={`${stat.label}-${idx}`} delayMs={idx * 70}>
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
                    src={aboutPage.storyPrimaryImage || "/images/company-intro.jpg"}
                    alt="Aircraft turbine inspection"
                    className="aspect-[4/5] w-full object-cover hover:scale-105 transition-transform duration-700"
                  />
                </div>
                <div className="col-span-5 space-y-4">
                  <div className="overflow-hidden rounded-2xl border border-black/[0.06] bg-[#F4F5F7]">
                    <img
                      src={
                        aboutPage.storySecondaryImage ||
                        "/images/industry-aviation.jpg"
                      }
                      alt="Landing gear inspection"
                      className="aspect-square w-full object-cover hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="rounded-2xl bg-[#111317] text-white p-5">
                    <ShieldCheck className="h-6 w-6 text-[#EA580C] mb-2.5" />
                    <p className="text-sm font-semibold">
                      {aboutPage.storyBadgeTitle}
                    </p>
                    <p className="mt-1 text-xs text-white/70 leading-relaxed">
                      {aboutPage.storyBadgeDesc}
                    </p>
                  </div>
                </div>
              </div>
            </Reveal>

            <Reveal direction="right" delayMs={100} className="lg:col-span-6">
              <p className="font-tech text-[11px] uppercase tracking-[0.2em] text-[#EA580C]">
                {aboutPage.storyEyebrow}
              </p>
              <h2 className="mt-2 font-display text-2xl sm:text-4xl font-semibold tracking-[-0.02em] text-[#111317]">
                {aboutPage.storyHeading}
              </h2>

              {/* Interactive Pill Tabs */}
              <div className="mt-6 inline-flex flex-wrap gap-2 rounded-xl bg-[#F4F5F7] p-1.5 border border-black/[0.06]">
                {pillars.map((tab) => {
                  const active = tab.id === currentTab?.id;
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

              {currentTab && (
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
              )}
            </Reveal>
          </div>
        </div>
      </section>

      {/* 4. CERTIFICATES & COMPLIANCE */}
      <section className="py-16 lg:py-20 bg-[#F4F5F7]/60 border-b border-black/[0.06]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
          <Reveal className="text-center max-w-2xl mx-auto mb-12">
            <p className="font-tech text-[11px] uppercase tracking-[0.2em] text-[#EA580C]">
              {aboutPage.certEyebrow}
            </p>
            <h2 className="mt-1.5 font-display text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-[-0.02em] text-[#111317]">
              {aboutPage.certHeading}
            </h2>
            <p className="mt-3 text-sm sm:text-base text-[#4E535E]">
              {aboutPage.certSubtitle}
            </p>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {aboutPage.certificates.map((cert, idx) => {
              const style = CERT_STYLES[idx % CERT_STYLES.length];
              const CertIcon = style.icon;
              return (
                <Reveal key={`${cert.code}-${idx}`} delayMs={idx * 80}>
                  <div className="rounded-2xl border border-black/[0.07] bg-white p-6 h-full shadow-xs hover:-translate-y-1 hover:shadow-md transition-all duration-300 flex flex-col justify-between gap-4">
                    <div>
                      {cert.image ? (
                        isPdfSource(cert.image) ? (
                          <button
                            type="button"
                            onClick={() => openCertificatePdf(cert.image!)}
                            className="mb-4 aspect-[4/3] w-full rounded-xl border border-black/[0.08] bg-[#F4F5F7]/70 hover:bg-[#FFF6EC] hover:border-[#EA580C]/40 transition-colors flex flex-col items-center justify-center gap-2 p-4 text-center cursor-pointer"
                          >
                            <div className="inline-flex h-12 w-12 items-center justify-center rounded-xl bg-white border border-black/[0.08] text-[#EA580C] shadow-xs">
                              <FileText className="h-6 w-6" />
                            </div>
                            <span className="text-xs font-semibold text-[#111317]">
                              Certificate PDF Document
                            </span>
                            <span className="inline-flex items-center gap-1 rounded-full bg-[#111317] px-3 py-1 text-[11px] font-semibold text-white">
                              <span>View PDF</span>
                              <ExternalLink className="h-3 w-3" />
                            </span>
                          </button>
                        ) : (
                          <div className="mb-4 aspect-[4/3] w-full overflow-hidden rounded-xl border border-black/[0.06] bg-[#F4F5F7]">
                            <img
                              src={cert.image}
                              alt={cert.title}
                              className="h-full w-full object-contain p-2 bg-white"
                            />
                          </div>
                        )
                      ) : null}
                      <div className="flex items-center justify-between mb-3">
                        <div
                          className={`inline-flex h-10 w-10 items-center justify-center rounded-xl ${style.accent}`}
                        >
                          <CertIcon className="h-5 w-5" />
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
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. BENEFITS OF BUYING NEXOLITE PRODUCTS (SAAS BENTO GRID) */}
      <section className="py-16 lg:py-20 bg-white border-b border-black/[0.06]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
          <Reveal className="max-w-2xl mb-12">
            <p className="font-tech text-[11px] uppercase tracking-[0.2em] text-[#EA580C]">
              {aboutPage.benefitsEyebrow}
            </p>
            <h2 className="mt-1.5 font-display text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-[-0.02em] text-[#111317]">
              {aboutPage.benefitsHeading}
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {aboutPage.benefits.map((benefit, idx) => {
              const BenefitIcon = BENEFIT_ICONS[idx % BENEFIT_ICONS.length];
              return (
                <Reveal key={`${benefit.title}-${idx}`} delayMs={idx * 70}>
                  <div className="group rounded-2xl border border-black/[0.07] bg-[#F4F5F7]/45 p-6 h-full hover:bg-white hover:border-[#EA580C]/40 hover:shadow-md transition-all duration-300">
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white border border-black/[0.07] text-[#EA580C] mb-4 group-hover:bg-[#EA580C] group-hover:text-white transition-colors">
                      <BenefitIcon className="h-5 w-5" />
                    </div>
                    <h3 className="text-base font-semibold text-[#111317]">
                      {benefit.title}
                    </h3>
                    <p className="mt-2 text-sm text-[#4E535E] leading-relaxed">
                      {benefit.desc}
                    </p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. COMPANY STORY TIMELINE (TIMEWISE MILESTONES) */}
      <section className="py-16 lg:py-24 bg-[#F4F5F7]/60 border-b border-black/[0.06]">
        <div className="max-w-[1100px] mx-auto px-4 sm:px-6 lg:px-10">
          <Reveal className="text-center max-w-2xl mx-auto mb-14">
            <p className="font-tech text-[11px] uppercase tracking-[0.2em] text-[#EA580C]">
              {aboutPage.timelineEyebrow}
            </p>
            <h2 className="mt-1.5 font-display text-2xl sm:text-3xl lg:text-4xl font-semibold tracking-[-0.02em] text-[#111317]">
              {aboutPage.timelineHeading}
            </h2>
          </Reveal>

          <div className="relative">
            {/* Vertical Timeline Line */}
            <div
              aria-hidden="true"
              className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-black/[0.12] md:-translate-x-1/2"
            />

            <div className="space-y-8 md:space-y-12">
              {aboutPage.milestones.map((item, idx) => {
                const isEven = idx % 2 === 0;
                return (
                  <Reveal
                    key={`${item.year}-${idx}`}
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
                {aboutPage.divisionsEyebrow}
              </p>
              <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[#111317]">
                {aboutPage.divisionsHeading}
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
            {aboutPage.divisions.map((card, idx) => {
              const bgClass = CAPABILITY_BGS[idx % CAPABILITY_BGS.length];
              return (
                <Reveal key={`${card.title}-${idx}`} delayMs={idx * 80}>
                  <Link
                    href={card.href || "/products"}
                    className={`group flex flex-col justify-between h-full rounded-2xl border border-black/[0.06] ${bgClass} overflow-hidden transition-all duration-300 hover:-translate-y-1 hover:shadow-lg`}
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
                          src={card.image || "/images/prod-turbine-blade.jpg"}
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
              );
            })}
          </div>
        </div>
      </section>

      {/* 5. 4-STEP FULFILLMENT WORKFLOW */}
      <section className="py-16 lg:py-20 bg-white border-b border-black/[0.06]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
          <Reveal className="max-w-2xl mb-12">
            <p className="font-tech text-[11px] uppercase tracking-[0.2em] text-[#EA580C]">
              {aboutPage.workflowEyebrow}
            </p>
            <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[#111317]">
              {aboutPage.workflowHeading}
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {aboutPage.workflowSteps.map((item, idx) => {
              const WorkflowIcon = WORKFLOW_ICONS[idx % WORKFLOW_ICONS.length];
              return (
                <Reveal key={`${item.step}-${idx}`} delayMs={idx * 90}>
                  <div className="group rounded-2xl border border-black/[0.06] bg-[#F4F5F7]/50 p-6 h-full hover:bg-white hover:border-[#111317]/25 hover:shadow-md transition-all duration-300">
                    <div className="flex items-center justify-between mb-5">
                      <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#111317] text-white group-hover:bg-[#EA580C] transition-colors">
                        <WorkflowIcon className="h-5 w-5" />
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
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. CORPORATE LOCATIONS & CTA BANNER */}
      <section className="relative bg-[#111317] text-white overflow-hidden">
        <img
          src={aboutPage.ctaBannerImage || "/images/enquiry-banner.jpg"}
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
                {aboutPage.ctaHeading}
              </h2>
              <p className="text-sm sm:text-base text-white/75 max-w-2xl leading-relaxed">
                {aboutPage.ctaSubtitle}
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
