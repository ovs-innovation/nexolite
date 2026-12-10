"use client";

import React from "react";
import { Reveal } from "./Reveal";
import { useBrand } from "@/context/BrandContext";

const BUILTIN_LOGOS: Record<string, React.ReactNode> = {
  airbus: (
    <svg viewBox="0 0 160 36" className="h-7 sm:h-8 w-auto" aria-label="Airbus">
      <circle cx="18" cy="18" r="12" fill="none" stroke="#00205B" strokeWidth="2.4" />
      <path
        d="M12 22 L18 10 L24 22 M14 19 H22"
        fill="none"
        stroke="#00205B"
        strokeWidth="2.2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <text
        x="38"
        y="24"
        fill="#00205B"
        fontSize="17"
        fontWeight="800"
        letterSpacing="1.6"
        fontFamily="Lato, sans-serif"
      >
        AIRBUS
      </text>
    </svg>
  ),
  boeing: (
    <svg viewBox="0 0 165 36" className="h-7 sm:h-8 w-auto" aria-label="Boeing">
      <path
        d="M8 24 Q20 10 34 12 Q22 18 18 28"
        fill="none"
        stroke="#0039A6"
        strokeWidth="2.4"
        strokeLinecap="round"
      />
      <circle cx="21" cy="18" r="10" fill="none" stroke="#0039A6" strokeWidth="1.8" />
      <text
        x="40"
        y="24"
        fill="#0039A6"
        fontSize="17"
        fontWeight="800"
        fontStyle="italic"
        letterSpacing="1.2"
        fontFamily="Lato, sans-serif"
      >
        BOEING
      </text>
    </svg>
  ),
  ppg: (
    <svg viewBox="0 0 110 38" className="h-8 sm:h-9 w-auto" aria-label="PPG">
      <rect x="8" y="4" width="94" height="30" rx="7" fill="#0072CE" />
      <text
        x="55"
        y="25"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="18"
        fontWeight="800"
        letterSpacing="2"
        fontFamily="Lato, sans-serif"
      >
        PPG
      </text>
    </svg>
  ),
  "3m": (
    <svg viewBox="0 0 96 38" className="h-8 sm:h-9 w-auto" aria-label="3M">
      <text
        x="48"
        y="27"
        textAnchor="middle"
        fill="#E50914"
        fontSize="24"
        fontWeight="900"
        letterSpacing="-0.5"
        fontFamily="Lato, sans-serif"
      >
        3M
      </text>
    </svg>
  ),
  ge: (
    <svg viewBox="0 0 185 36" className="h-7 sm:h-8 w-auto" aria-label="GE Aerospace">
      <circle cx="18" cy="18" r="13" fill="#0C50AB" />
      <text
        x="18"
        y="22.5"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="12"
        fontWeight="800"
        fontFamily="Lato, sans-serif"
      >
        GE
      </text>
      <text
        x="38"
        y="23.5"
        fill="#222"
        fontSize="14.5"
        fontWeight="700"
        letterSpacing="1.1"
        fontFamily="Lato, sans-serif"
      >
        AEROSPACE
      </text>
    </svg>
  ),
  pw: (
    <svg viewBox="0 0 210 36" className="h-7 sm:h-8 w-auto" aria-label="Pratt & Whitney">
      <circle cx="18" cy="18" r="12" fill="none" stroke="#1E3A8A" strokeWidth="2.2" />
      <path d="M10 18 Q18 11 26 18 Q18 25 10 18 Z" fill="#1E3A8A" />
      <text
        x="36"
        y="23"
        fill="#1E3A8A"
        fontSize="13.5"
        fontWeight="700"
        letterSpacing="0.8"
        fontFamily="Lato, sans-serif"
      >
        {"PRATT & WHITNEY"}
      </text>
    </svg>
  ),
  cfm: (
    <svg viewBox="0 0 175 36" className="h-7 sm:h-8 w-auto" aria-label="CFM">
      <rect x="6" y="7" width="38" height="22" rx="4" fill="#111317" />
      <text
        x="25"
        y="22.5"
        textAnchor="middle"
        fill="#FFFFFF"
        fontSize="13"
        fontWeight="800"
        fontFamily="Lato, sans-serif"
      >
        CFM
      </text>
      <text
        x="52"
        y="23"
        fill="#222"
        fontSize="13.5"
        fontWeight="700"
        letterSpacing="0.8"
        fontFamily="Lato, sans-serif"
      >
        CFM56 / LEAP
      </text>
    </svg>
  ),
  rolls: (
    <svg viewBox="0 0 185 36" className="h-7 sm:h-8 w-auto" aria-label="Rolls-Royce">
      <rect x="8" y="6" width="22" height="24" rx="2" fill="none" stroke="#222" strokeWidth="2" />
      <text
        x="19"
        y="22.5"
        textAnchor="middle"
        fill="#222"
        fontSize="12"
        fontWeight="800"
        fontFamily="Georgia, serif"
      >
        R
      </text>
      <text
        x="38"
        y="23"
        fill="#222"
        fontSize="14"
        fontWeight="700"
        letterSpacing="1.2"
        fontFamily="Lato, sans-serif"
      >
        ROLLS-ROYCE
      </text>
    </svg>
  ),
};

export function PartnerLogosSlider() {
  const { distributors } = useBrand();
  const visible = distributors.items.filter((i) => i.active !== false);

  if (visible.length === 0) return null;

  const repeatCount = visible.length < 4 ? 4 : 2;
  const track = Array.from({ length: repeatCount }, () => visible).flat();

  return (
    <section id="clients" className="bg-white py-8 sm:py-16">
      <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
        <Reveal>
          <div className="nx-section-title !pb-4 sm:!pb-7">
            <h3>
              {distributors.headingPrefix}{" "}
              <span>{distributors.headingHighlight}</span>
            </h3>
          </div>

          <div className="relative overflow-hidden mt-2">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-16 bg-gradient-to-r from-white to-transparent z-10"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-16 bg-gradient-to-l from-white to-transparent z-10"
            />

            <div className="flex w-max items-center gap-6 sm:gap-10 animate-marquee hover:[animation-play-state:paused]">
              {track.map((partner, idx) => (
                <div
                  key={`${partner.id}-${idx}`}
                  className="flex h-20 min-w-[160px] sm:min-w-[190px] items-center justify-center px-4"
                  title={partner.name}
                >
                  {partner.logoUrl ? (
                    <img
                      src={partner.logoUrl}
                      alt={partner.name}
                      className="h-9 sm:h-11 w-auto max-w-[160px] object-contain"
                    />
                  ) : BUILTIN_LOGOS[partner.id] ? (
                    BUILTIN_LOGOS[partner.id]
                  ) : (
                    <span className="inline-flex items-center rounded-xl border border-black/[0.08] bg-[#F4F5F7] px-4 py-2 text-xs sm:text-sm font-bold tracking-wide text-[#111317] uppercase whitespace-nowrap">
                      {partner.name}
                    </span>
                  )}
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
