"use client";

import React from "react";
import { ArrowRight, Disc3, Radar } from "lucide-react";

interface CategoryShowcaseProps {
  onSelectCategory: (categoryName: string) => void;
}

export function CategoryShowcase({ onSelectCategory }: CategoryShowcaseProps) {
  const handleSelect = (categoryName: string) => {
    onSelectCategory(categoryName);
    const catalog = document.getElementById("catalog");
    if (catalog) {
      catalog.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <section id="systems" className="py-7 sm:py-8 lg:py-12 bg-white">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-3.5 sm:gap-5 items-stretch">
          {/* LEFT LARGE FEATURED CARD: ENGINE & TURBINES */}
          <button
            type="button"
            onClick={() => handleSelect("Engine & Propulsion Parts")}
            className="group relative lg:col-span-7 flex flex-col justify-between items-start min-h-[260px] sm:min-h-[400px] lg:min-h-[500px] w-full overflow-hidden rounded-xl bg-[#F5EDE1] text-left cursor-pointer focus:outline-none shadow-[0_2px_12px_rgba(15,23,42,0.04)] hover:shadow-[0_12px_28px_rgba(15,23,42,0.08)] transition-shadow duration-300"
          >
            {/* Soft left wash so copy stays readable over the engine */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-[#F5EDE1] via-[#F5EDE1]/88 to-transparent sm:via-[#F5EDE1]/55 sm:to-transparent"
            />

            {/* Full Uncropped Jet Engine with Exact Left-Edge Alpha Fade (Zero Seam) */}
            <img
              src="/images/cat-hero-engine.jpg"
              alt="Engine & Turbines Aircraft Parts"
              style={{
                WebkitMaskImage:
                  "linear-gradient(to right, transparent 0%, black 28%, black 100%)",
                maskImage:
                  "linear-gradient(to right, transparent 0%, black 28%, black 100%)",
              }}
              className="pointer-events-none absolute right-[-18%] sm:right-0 inset-y-0 h-full w-auto max-w-none scale-[1.05] sm:scale-100 object-contain transition-transform duration-700 ease-out group-hover:scale-[1.03]"
            />

            {/* Top-Left Clean Category Pill */}
            <div className="relative z-10 p-4 sm:p-9 lg:p-10">
              <span className="inline-block rounded-full bg-white/95 px-2.5 sm:px-3 py-1 text-[9px] sm:text-[11px] font-semibold uppercase tracking-[0.12em] sm:tracking-[0.14em] text-[#5C6068] shadow-2xs">
                Popular Category
              </span>
            </div>

            {/* Bottom-Left Clean Typography + CTA */}
            <div className="relative z-10 p-4 sm:p-9 lg:p-10 w-[72%] sm:w-auto sm:max-w-sm">
              <h2 className="font-display text-[15px] sm:text-[28px] font-semibold uppercase tracking-[0.04em] sm:tracking-[0.06em] text-[#111317] group-hover:text-[#EA580C] transition-colors leading-[1.15]">
                ENGINE &amp; TURBINES
              </h2>
              <p className="mt-1 sm:mt-1.5 text-[11px] sm:text-[13px] leading-snug text-[#5C564F]">
                <span className="sm:hidden">HPT blades &amp; LEAP rotables</span>
                <span className="hidden sm:inline">
                  HPT blades, combustor liners &amp; CFM56 / LEAP rotables
                </span>
              </p>

              <span className="mt-3 sm:mt-5 inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 sm:px-4 py-1.5 sm:py-2 text-[11px] sm:text-xs font-semibold text-[#111317] shadow-[0_2px_10px_rgba(15,23,42,0.06)] group-hover:bg-[#EA580C] group-hover:text-white transition-colors">
                <span>Browse Parts</span>
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
              </span>
            </div>
          </button>

          {/* RIGHT STACKED TWO HORIZONTAL CARDS */}
          <div className="lg:col-span-5 flex flex-col gap-3.5 sm:gap-5">
            {/* TOP RIGHT: AVIONICS & PROBES */}
            <button
              type="button"
              onClick={() => handleSelect("Avionics & Rotables")}
              className="group relative flex flex-col justify-between items-start flex-1 min-h-[148px] sm:min-h-[240px] w-full overflow-hidden rounded-xl bg-[#FCDCD9] text-left cursor-pointer focus:outline-none shadow-[0_2px_12px_rgba(15,23,42,0.04)] hover:shadow-[0_12px_28px_rgba(15,23,42,0.08)] transition-shadow duration-300"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-[#FCDCD9] via-[#FCDCD9]/80 to-transparent sm:via-[#FCDCD9]/45"
              />
              <img
                src="/images/cat-card-avionics.jpg"
                alt="Avionics & Probes Aircraft Parts"
                className="absolute inset-0 h-full w-full object-cover object-[78%_center] sm:object-right transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />

              <div className="relative z-10 flex h-full w-full flex-col justify-between p-4 sm:p-8">
                <div className="max-w-[62%] sm:max-w-none">
                  <p className="text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.1em] sm:tracking-[0.12em] text-[#7D5B58]">
                    Sensors &amp; Flight Deck
                  </p>
                  <h3 className="mt-0.5 sm:mt-1 font-display text-base sm:text-[20px] font-semibold uppercase tracking-[0.05em] sm:tracking-[0.08em] text-[#111317] group-hover:text-[#C84317] transition-colors">
                    AVIONICS
                  </h3>
                </div>

                <div className="flex items-center gap-2.5 sm:gap-3">
                  <Radar
                    className="h-7 w-7 sm:h-9 sm:w-9 text-[#8C7B7A]/40 transition-transform duration-300 group-hover:scale-105"
                    strokeWidth={1.25}
                  />
                  <span className="inline-flex items-center gap-1 text-[11px] sm:text-xs font-semibold text-[#111317]/80 group-hover:text-[#C84317] transition-colors">
                    <span>Explore</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </div>
            </button>

            {/* BOTTOM RIGHT: LANDING GEAR & BRAKES */}
            <button
              type="button"
              onClick={() => handleSelect("Landing Gear & Hydraulics")}
              className="group relative flex flex-col justify-between items-start flex-1 min-h-[148px] sm:min-h-[240px] w-full overflow-hidden rounded-xl bg-[#FCE4CE] text-left cursor-pointer focus:outline-none shadow-[0_2px_12px_rgba(15,23,42,0.04)] hover:shadow-[0_12px_28px_rgba(15,23,42,0.08)] transition-shadow duration-300"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-[1] bg-gradient-to-r from-[#FCE4CE] via-[#FCE4CE]/80 to-transparent sm:via-[#FCE4CE]/45"
              />
              <img
                src="/images/cat-card-brakes.jpg"
                alt="Landing Gear & Brakes Aircraft Parts"
                className="absolute inset-0 h-full w-full object-cover object-[78%_center] sm:object-right transition-transform duration-700 ease-out group-hover:scale-[1.04]"
              />

              <div className="relative z-10 flex h-full w-full flex-col justify-between p-4 sm:p-8">
                <div className="max-w-[62%] sm:max-w-none">
                  <p className="text-[10px] sm:text-[11px] font-medium uppercase tracking-[0.1em] sm:tracking-[0.12em] text-[#7E6651]">
                    Brakes &amp; Hydraulics
                  </p>
                  <h3 className="mt-0.5 sm:mt-1 font-display text-base sm:text-[20px] font-semibold uppercase tracking-[0.05em] sm:tracking-[0.08em] text-[#111317] group-hover:text-[#C84317] transition-colors">
                    LANDING GEAR
                  </h3>
                </div>

                <div className="flex items-center gap-2.5 sm:gap-3">
                  <Disc3
                    className="h-7 w-7 sm:h-9 sm:w-9 text-[#918275]/40 transition-transform duration-300 group-hover:scale-105"
                    strokeWidth={1.25}
                  />
                  <span className="inline-flex items-center gap-1 text-[11px] sm:text-xs font-semibold text-[#111317]/80 group-hover:text-[#C84317] transition-colors">
                    <span>Explore</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
