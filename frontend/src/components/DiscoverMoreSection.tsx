"use client";

import React, { useRef } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

interface DiscoverCard {
  id: string;
  eyebrow: string;
  titleLine1: string;
  titleLine2: string;
  bgColor: string;
  image: string;
  imageAlt: string;
  href: string;
}

const DISCOVER_CARDS: DiscoverCard[] = [
  {
    id: "new-arrivals",
    eyebrow: "Explore new arrivals",
    titleLine1: "Just landed",
    titleLine2: "this week",
    bgColor: "bg-[#FFF6EC]",
    image: "/images/prod-turbine-blade.jpg",
    imageAlt: "High-Pressure Turbine Blade Set",
    href: "/products",
  },
  {
    id: "aog-priority",
    eyebrow: "AOG priority stock",
    titleLine1: "24/7 rapid",
    titleLine2: "global dispatch",
    bgColor: "bg-[#ECFDF3]",
    image: "/images/prod-carbon-brake.jpg",
    imageAlt: "Carbon Multi-Disc Aircraft Brake Assembly",
    href: "/products?category=Landing%20Gear%20%26%20Brakes",
  },
  {
    id: "bulk-oem",
    eyebrow: "Fleet & MRO bulk",
    titleLine1: "Direct OEM",
    titleLine2: "quote pricing",
    bgColor: "bg-[#EFF6FF]",
    image: "/images/prod-hydraulic-actuator.jpg",
    imageAlt: "3000 PSI Axial Piston Hydraulic Actuator",
    href: "/products?category=Hydraulics%20%26%20Actuators",
  },
  {
    id: "faa-certified",
    eyebrow: "FAA 8130-3 & EASA",
    titleLine1: "Dual-release",
    titleLine2: "certified spares",
    bgColor: "bg-[#FAF5FF]",
    image: "/images/prod-pitot-probe.jpg",
    imageAlt: "Heated Pitot-Static Air Data Probe",
    href: "/products?category=Avionics%20%26%20Sensors",
  },
];

export function DiscoverMoreSection() {
  const sliderRef = useRef<HTMLDivElement | null>(null);

  const scrollSlider = (direction: "left" | "right") => {
    const el = sliderRef.current;
    if (!el) return;
    const offset = Math.max(el.clientWidth * 0.65, 360);
    el.scrollBy({
      left: direction === "right" ? offset : -offset,
      behavior: "smooth",
    });
  };

  return (
    <section className="py-10 lg:py-12 bg-white">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
        {/* Exact Single-Row Two-Tone Header + Circular Arrows */}
        <div className="flex items-start sm:items-center justify-between gap-3 sm:gap-4 mb-5 sm:mb-6">
          <h2 className="font-display text-lg sm:text-2xl font-semibold tracking-[-0.02em] leading-tight pr-2">
            <span className="text-[#111317]">Discover more.</span>{" "}
            <span className="text-[#6B7280] font-medium">
              Certified spares are waiting for you
            </span>
          </h2>

          <div className="flex items-center gap-1.5 shrink-0">
            <button
              type="button"
              onClick={() => scrollSlider("left")}
              aria-label="Scroll discover cards left"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 hover:border-[#111317] text-[#111317] transition-colors cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scrollSlider("right")}
              aria-label="Scroll discover cards right"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[#6B7280] hover:border hover:border-gray-200 hover:text-[#111317] transition-colors cursor-pointer"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Horizontal Pastel Promo Cards Strip */}
        <div
          ref={sliderRef}
          className="flex gap-5 overflow-x-auto pb-2 snap-x snap-mandatory [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {DISCOVER_CARDS.map((card) => (
            <div
              key={card.id}
              className={`group relative flex items-center justify-between gap-3 w-[280px] sm:w-[400px] lg:w-[445px] min-h-[180px] sm:min-h-[225px] shrink-0 snap-start rounded-2xl ${card.bgColor} p-5 sm:p-7 overflow-hidden transition-transform duration-300 hover:-translate-y-0.5`}
            >
              {/* Left Text + White Pill CTA */}
              <div className="relative z-10 flex flex-col justify-between h-full min-h-[140px] sm:min-h-[165px]">
                <div>
                  <p className="text-xs font-medium text-[#6B7280]">
                    {card.eyebrow}
                  </p>
                  <h3 className="font-display mt-1.5 text-lg sm:text-[23px] font-semibold tracking-[-0.02em] text-[#111317] leading-[1.22]">
                    {card.titleLine1}
                    <br />
                    {card.titleLine2}
                  </h3>
                </div>

                <div className="mt-5 sm:mt-6">
                  <Link
                    href={card.href}
                    className="inline-flex items-center justify-center rounded-full bg-white px-5 py-2.5 text-xs font-semibold text-[#111317] shadow-[0_2px_10px_rgba(15,23,42,0.06)] hover:shadow-[0_6px_16px_rgba(15,23,42,0.1)] transition-all"
                  >
                    Show me all
                  </Link>
                </div>
              </div>

              {/* Right Studio Product Image seamlessly blended onto pastel card */}
              <div className="relative w-[110px] sm:w-[165px] h-[120px] sm:h-[175px] shrink-0 flex items-center justify-center">
                <img
                  src={card.image}
                  alt={card.imageAlt}
                  className="h-full w-full object-contain mix-blend-multiply brightness-[1.09] contrast-[1.09] transition-transform duration-500 ease-out group-hover:scale-105"
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
