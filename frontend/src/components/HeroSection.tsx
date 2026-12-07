"use client";

import React, { useEffect, useLayoutEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Maximize2,
  Star,
} from "lucide-react";
import { useBrand } from "@/context/BrandContext";

const PHONE_DESIGN_W = 1100;
// Brand row + taller stage (more top space than bottom)
const PHONE_DESIGN_H = 920;

function PlatinumStage({ idPrefix = "skot" }: { idPrefix?: string }) {
  const platinum = `${idPrefix}Platinum`;
  const glow = `${idPrefix}StudioGlow`;
  const path = `
    M 0 80
    Q 0 46 34 46
    L 940 46
    Q 972 46 984 22
    Q 996 0 1028 0
    L 1246 0
    Q 1280 0 1280 34
    L 1280 426
    Q 1280 460 1246 460
    L 262 460
    Q 228 460 228 426
    L 228 292
    Q 228 258 194 258
    L 34 258
    Q 0 258 0 224
    Z
  `;
  return (
    <div
      aria-hidden="true"
      className="absolute inset-0 pointer-events-none select-none"
    >
      <svg
        viewBox="0 0 1280 460"
        fill="none"
        preserveAspectRatio="none"
        className="w-full h-full drop-shadow-[0_2px_12px_rgba(17,19,23,0.03)]"
      >
        <defs>
          <linearGradient
            id={platinum}
            x1="0"
            y1="0"
            x2="1280"
            y2="460"
            gradientUnits="userSpaceOnUse"
          >
            <stop offset="0%" stopColor="#CFD3DA" />
            <stop offset="52%" stopColor="#D7DBE1" />
            <stop offset="100%" stopColor="#C8CDD5" />
          </linearGradient>
          <radialGradient id={glow} cx="53%" cy="52%" r="42%">
            <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.58" />
            <stop offset="100%" stopColor="#FFFFFF" stopOpacity="0" />
          </radialGradient>
        </defs>
        <path d={path} fill={`url(#${platinum})`} />
        <path d={path} fill={`url(#${glow})`} />
      </svg>
    </div>
  );
}

export function HeroSection() {
  const { products } = useBrand();
  const featuredList = products.filter((p) => p.featured).slice(0, 4);
  const [activeIndex, setActiveIndex] = useState(0);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const [showBrand, setShowBrand] = useState(false);
  const [planeSettled, setPlaneSettled] = useState(false);
  const [phoneScale, setPhoneScale] = useState(0.28);

  useEffect(() => {
    const reduceMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (reduceMotion) {
      setShowBrand(true);
      setPlaneSettled(true);
      return;
    }

    const settleTimer = window.setTimeout(() => setPlaneSettled(true), 2600);
    const brandTimer = window.setTimeout(() => setShowBrand(true), 1750);
    return () => {
      window.clearTimeout(settleTimer);
      window.clearTimeout(brandTimer);
    };
  }, []);

  useLayoutEffect(() => {
    const update = () => {
      // Phone only — exact width fit so full plane isn't clipped on the right
      const available = Math.max(window.innerWidth - 16, 280);
      setPhoneScale(available / PHONE_DESIGN_W);
    };
    update();
    window.addEventListener("resize", update);
    return () => window.removeEventListener("resize", update);
  }, []);

  const activeProduct = featuredList[activeIndex] || products[0] || null;
  const nextProduct =
    featuredList[(activeIndex + 1) % Math.max(featuredList.length, 1)] ||
    activeProduct;

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (!planeSettled) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ x: nx * 8, y: ny * 5 });
  };

  const handleMouseLeave = () => setTilt({ x: 0, y: 0 });

  const cycleProduct = () => {
    if (featuredList.length > 1) {
      setActiveIndex((prev) => (prev + 1) % featuredList.length);
    }
  };

  const shortModelCode = activeProduct
    ? activeProduct.sku.replace(/^NX-[A-Z]+-/, "NX-")
    : "NX-780T";

  const nextShortName = nextProduct
    ? nextProduct.name.split(" ").slice(0, 2).join(" ")
    : "Turbine Blade";

  const brandBlock = (size: "phone" | "desktop") =>
    size === "phone" ? (
      <div
        className={`hero-brand-slot max-w-xl min-h-[72px] ${
          showBrand ? "is-visible" : ""
        }`}
      >
        <p className="font-display text-[40px] font-semibold uppercase tracking-[0.12em] text-[#111317] leading-none">
          NEXOLITE
        </p>
        <h1 className="hero-brand-sub mt-2 font-display text-[26px] font-semibold tracking-[-0.03em] text-[#111317] leading-[1.15]">
          <span className="block text-[#6B7280] font-medium">
            Certified Aircraft Parts
          </span>
        </h1>
      </div>
    ) : (
      <div
        className={`hero-brand-slot max-w-xl min-h-[110px] md:min-h-[130px] ${
          showBrand ? "is-visible" : ""
        }`}
      >
        <p className="font-display text-[42px] lg:text-[56px] font-semibold uppercase tracking-[0.14em] text-[#111317] leading-none">
          NEXOLITE
        </p>
        <h1 className="hero-brand-sub mt-3 font-display text-[28px] lg:text-[34px] font-semibold tracking-[-0.03em] text-[#111317] leading-[1.15]">
          <span className="block text-[#6B7280] font-medium">
            Certified Aircraft Parts
          </span>
        </h1>
      </div>
    );

  const reviewsBlock = (size: "phone" | "desktop") => (
    <div
      className={`animate-hero-line-2 flex flex-col items-end gap-0 pt-1 pr-2 shrink-0 ${
        size === "desktop" ? "md:pt-1" : ""
      }`}
    >
      <div className="flex items-center -space-x-2">
        <img
          src="/images/company-intro.jpg"
          alt="Commercial airline MRO partner"
          className={`${size === "phone" ? "h-10 w-10" : "h-9 w-9"} rounded-full object-cover ring-2 ring-white`}
        />
        <img
          src="/images/industry-aviation.jpg"
          alt="Landing gear overhaul specialist"
          className={`${size === "phone" ? "h-10 w-10" : "h-9 w-9"} rounded-full object-cover ring-2 ring-white`}
        />
        <img
          src="/images/cat-aviation.jpg"
          alt="Aerospace fleet partner"
          className={`${size === "phone" ? "h-10 w-10" : "h-9 w-9"} rounded-full object-cover ring-2 ring-white`}
        />
        <span
          className={`inline-flex items-center justify-center rounded-full bg-[#E3E5EA] font-semibold text-[#111317] ring-2 ring-white ${
            size === "phone" ? "h-10 w-10 text-sm" : "h-9 w-9 text-xs"
          }`}
        >
          +
        </span>
      </div>
      <p
        className={`mt-2.5 leading-snug text-[#4E535E] text-right ${
          size === "phone" ? "text-[13px] max-w-[220px]" : "text-[11.5px]"
        }`}
      >
        <span className="font-semibold text-[#111317]">500+</span> airlines
        &amp; MROs trust NEXOLITE
        <span className="mt-0.5 flex items-center justify-end gap-0.5 text-[#F97316]">
          {[...Array(5)].map((_, i) => (
            <Star
              key={i}
              className={`${size === "phone" ? "h-3 w-3" : "h-2.5 w-2.5"} fill-[#F97316] text-[#F97316]`}
            />
          ))}
        </span>
      </p>
    </div>
  );

  const planeBlock = (mode: "phone" | "desktop") => (
    <div className="absolute inset-0 z-20 flex items-center justify-center pointer-events-none select-none">
      <div
        className={
          mode === "phone"
            ? "relative w-[112%] max-w-[980px] mt-4 mx-auto transition-transform duration-500 ease-out"
            : "relative w-full max-w-[720px] lg:max-w-[870px] xl:max-w-[930px] -mt-28 lg:-mt-32 ml-10 lg:ml-8 transition-transform duration-500 ease-out"
        }
        style={{
          transform:
            mode === "desktop" && planeSettled
              ? `translate3d(${tilt.x}px, ${tilt.y}px, 0)`
              : "translate3d(0, 0, 0)",
        }}
      >
        <div className="animate-plane-fly-in">
          <div className={planeSettled ? "animate-plane-float" : undefined}>
            <img
              src="/images/hero-airplane-real.png"
              alt="Commercial Airbus A350 aircraft representing NEXOLITE Aeroplane Parts"
              className="w-full h-auto object-contain drop-shadow-[0_34px_26px_rgba(17,19,23,0.28)]"
            />
          </div>
        </div>
        <div
          aria-hidden="true"
          className="mx-auto mt-1 h-8 w-[64%] rounded-full bg-[#111317]/18 blur-xl"
        />
      </div>
    </div>
  );

  const alcoveBlock = (
    <div className="absolute left-0 bottom-0 w-[16.8%] z-30 px-0.5 pb-2">
      <p className="font-display text-2xl lg:text-[32px] font-light tracking-[-0.02em] text-[#111317] leading-none">
        {shortModelCode}
      </p>
      <p className="mt-1 text-[11px] lg:text-xs font-medium text-[#7C828E] truncate">
        {activeProduct?.category || "Aircraft Parts"}
      </p>
      <p className="mt-3.5 text-[10.5px] lg:text-[11.5px] leading-[1.5] text-[#4E535E]">
        Certified aeroplane spares.{" "}
        <span className="underline decoration-[#111317]/40 underline-offset-2 text-[#111317] font-medium">
          FAA &amp; EASA traceable
        </span>{" "}
        parts ready for AOG dispatch.
      </p>
    </div>
  );

  const phoneAlcoveBlock = (
    <div className="absolute left-0 bottom-20 w-[16.8%] z-30 px-0.5 pb-2">
      <p className="font-display text-[32px] font-light tracking-[-0.02em] text-[#111317] leading-none">
        {shortModelCode}
      </p>
      <p className="mt-1 text-xs font-medium text-[#7C828E] truncate">
        {activeProduct?.category || "Aircraft Parts"}
      </p>
      <p className="mt-3.5 text-[11.5px] leading-[1.5] text-[#4E535E]">
        Certified aeroplane spares.{" "}
        <span className="underline decoration-[#111317]/40 underline-offset-2 text-[#111317] font-medium">
          FAA &amp; EASA traceable
        </span>{" "}
        parts ready for AOG dispatch.
      </p>
    </div>
  );

  const ctaLink = (mode: "phone" | "desktop") =>
    activeProduct ? (
      <Link
        href={`/products/${activeProduct.id}`}
        aria-label={`Inspect ${activeProduct.name}`}
        className={
          mode === "phone"
            ? "inline-flex absolute left-[19.5%] bottom-[5.5rem] z-30 h-13 w-13 items-center justify-center rounded-full bg-gradient-to-br from-[#FF8A1E] to-[#EA430A] text-white shadow-[0_10px_25px_-5px_rgba(234,67,10,0.55)]"
            : "inline-flex absolute left-[19.8%] lg:left-[19.5%] bottom-5 z-30 h-12 w-12 lg:h-13 lg:w-13 items-center justify-center rounded-full bg-gradient-to-br from-[#FF8A1E] to-[#EA430A] hover:from-[#FF7700] hover:to-[#C83506] text-white shadow-[0_10px_25px_-5px_rgba(234,67,10,0.55)] transition-all duration-200 hover:scale-105"
        }
      >
        <ArrowRight className="h-5 w-5 -rotate-45" />
      </Link>
    ) : null;

  const partSwitcher = (
    <div className="absolute right-9 bottom-11 z-30 flex flex-col items-end">
      <div
        aria-hidden="true"
        className="relative z-0 w-[166px] h-7 -mb-4 mr-5 rounded-2xl bg-white/30 backdrop-blur-sm border border-white/40"
      />
      <div
        aria-hidden="true"
        className="relative z-[5] w-[188px] h-8 -mb-4 mr-2.5 rounded-2xl bg-white/55 backdrop-blur-sm border border-white/60"
      />
      {nextProduct && (
        <button
          type="button"
          onClick={cycleProduct}
          className="group relative z-10 w-[218px] flex items-center gap-3 rounded-2xl bg-white p-2.5 text-left shadow-[0_14px_34px_-10px_rgba(17,19,23,0.16)] border border-black/[0.04] hover:-translate-y-0.5 transition-all cursor-pointer"
        >
          <div className="h-12 w-12 rounded-xl overflow-hidden bg-[#F2F2F4] shrink-0">
            <img
              src={nextProduct.image}
              alt={nextProduct.name}
              className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
            />
          </div>
          <div className="min-w-0 flex-1">
            <p className="font-tech text-[11.5px] font-semibold text-[#111317] truncate">
              {nextProduct.sku}
            </p>
            <p className="text-[11px] text-[#7C828E] truncate">
              {nextShortName}
            </p>
          </div>
          <ArrowUpRight className="h-4 w-4 text-[#7C828E] group-hover:text-[#111317] shrink-0 transition-colors" />
        </button>
      )}
    </div>
  );

  return (
    <section
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="relative bg-white pt-3 pb-2 md:pb-8 sm:pt-5 md:pb-12 lg:pb-14 overflow-x-clip"
    >
      <div className="max-w-[1380px] mx-auto px-3 sm:px-6 lg:px-10">
        {/* ===== PHONE ONLY: laptop composition fit-scaled (absolute so no bottom gap) ===== */}
        <div
          className="md:hidden relative w-full overflow-hidden"
          style={{ height: PHONE_DESIGN_H * phoneScale }}
        >
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: PHONE_DESIGN_W,
              height: PHONE_DESIGN_H,
              transform: `scale(${phoneScale})`,
              transformOrigin: "top left",
            }}
          >
            <div className="relative" style={{ width: PHONE_DESIGN_W }}>
              <div className="relative z-30 flex flex-row items-start justify-between gap-6 pt-6">
                {brandBlock("phone")}
                {reviewsBlock("phone")}
              </div>

              <div className="relative mt-2 h-[780px]">
                <PlatinumStage idPrefix="phoneSkot" />
                {planeBlock("phone")}
                {phoneAlcoveBlock}
                {ctaLink("phone")}
                {partSwitcher}
                <Link
                  href="/products"
                  aria-label="Explore full aircraft parts catalog"
                  className="inline-flex absolute right-0 bottom-0 z-30 h-14 w-14 items-center justify-center rounded-tl-[26px] bg-white text-[#111317]"
                >
                  <Maximize2 className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* ===== PC / TABLET: untouched laptop hero ===== */}
        <div className="hidden md:block relative min-h-[560px] lg:min-h-[600px]">
          <div className="relative z-30 flex flex-row items-start justify-between gap-6 pt-3">
            {brandBlock("desktop")}
            {reviewsBlock("desktop")}
          </div>

          <div className="relative mt-5 lg:mt-4 min-h-[430px] lg:min-h-[455px]">
            <PlatinumStage idPrefix="deskSkot" />
            {planeBlock("desktop")}
            {alcoveBlock}
            {ctaLink("desktop")}
            {nextProduct && (
              <div className="absolute right-7 lg:right-9 bottom-11 z-30 flex flex-col items-end">
                <div
                  aria-hidden="true"
                  className="relative z-0 w-[166px] h-7 -mb-4 mr-5 rounded-2xl bg-white/30 backdrop-blur-sm border border-white/40"
                />
                <div
                  aria-hidden="true"
                  className="relative z-[5] w-[188px] h-8 -mb-4 mr-2.5 rounded-2xl bg-white/55 backdrop-blur-sm border border-white/60"
                />
                <button
                  type="button"
                  onClick={cycleProduct}
                  className="group relative z-10 w-[218px] flex items-center gap-3 rounded-2xl bg-white p-2.5 text-left shadow-[0_14px_34px_-10px_rgba(17,19,23,0.16)] border border-black/[0.04] hover:-translate-y-0.5 transition-all cursor-pointer"
                >
                  <div className="h-12 w-12 rounded-xl overflow-hidden bg-[#F2F2F4] shrink-0">
                    <img
                      src={nextProduct.image}
                      alt={nextProduct.name}
                      className="h-full w-full object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="font-tech text-[11.5px] font-semibold text-[#111317] truncate">
                      {nextProduct.sku}
                    </p>
                    <p className="text-[11px] text-[#7C828E] truncate">
                      {nextShortName}
                    </p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#7C828E] group-hover:text-[#111317] shrink-0 transition-colors" />
                </button>
              </div>
            )}
            <Link
              href="/products"
              aria-label="Explore full aircraft parts catalog"
              className="inline-flex absolute right-0 bottom-0 z-30 h-14 w-14 items-center justify-center rounded-tl-[26px] bg-white text-[#111317] hover:text-[#EA580C] transition-colors"
            >
              <Maximize2 className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
