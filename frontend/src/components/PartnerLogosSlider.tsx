"use client";

import React from "react";
import { Reveal } from "./Reveal";

interface PartnerItem {
  id: string;
  name: string;
  logo: React.ReactNode;
}

const PARTNERS: PartnerItem[] = [
  {
    id: "airbus",
    name: "Airbus",
    logo: (
      <svg viewBox="0 0 160 36" className="h-7 sm:h-8 w-auto" aria-label="Airbus">
        <circle cx="18" cy="18" r="12" fill="none" stroke="#00205B" strokeWidth="2.4" />
        <path d="M12 22 L18 10 L24 22 M14 19 H22" fill="none" stroke="#00205B" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
        <text x="38" y="24" fill="#00205B" fontSize="17" fontWeight="800" letterSpacing="1.6" fontFamily="Inter, sans-serif">
          AIRBUS
        </text>
      </svg>
    ),
  },
  {
    id: "boeing",
    name: "Boeing",
    logo: (
      <svg viewBox="0 0 165 36" className="h-7 sm:h-8 w-auto" aria-label="Boeing">
        <path d="M8 24 Q20 10 34 12 Q22 18 18 28" fill="none" stroke="#0039A6" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="21" cy="18" r="10" fill="none" stroke="#0039A6" strokeWidth="1.8" />
        <text x="40" y="24" fill="#0039A6" fontSize="17" fontWeight="800" fontStyle="italic" letterSpacing="1.2" fontFamily="Inter, sans-serif">
          BOEING
        </text>
      </svg>
    ),
  },
  {
    id: "ppg",
    name: "PPG Aerospace",
    logo: (
      <svg viewBox="0 0 110 38" className="h-8 sm:h-9 w-auto" aria-label="PPG">
        <rect x="8" y="4" width="94" height="30" rx="7" fill="#0072CE" />
        <text x="55" y="25" textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="800" letterSpacing="2" fontFamily="Inter, sans-serif">
          PPG
        </text>
      </svg>
    ),
  },
  {
    id: "3m",
    name: "3M",
    logo: (
      <svg viewBox="0 0 96 38" className="h-8 sm:h-9 w-auto" aria-label="3M">
        <text x="48" y="27" textAnchor="middle" fill="#E50914" fontSize="24" fontWeight="900" letterSpacing="-0.5" fontFamily="Inter, sans-serif">
          3M
        </text>
      </svg>
    ),
  },
  {
    id: "ge",
    name: "GE Aerospace",
    logo: (
      <svg viewBox="0 0 185 36" className="h-7 sm:h-8 w-auto" aria-label="GE Aerospace">
        <circle cx="18" cy="18" r="13" fill="#0C50AB" />
        <text x="18" y="22.5" textAnchor="middle" fill="#FFFFFF" fontSize="12" fontWeight="800" fontFamily="Inter, sans-serif">
          GE
        </text>
        <text x="38" y="23.5" fill="#111317" fontSize="14.5" fontWeight="700" letterSpacing="1.1" fontFamily="Inter, sans-serif">
          AEROSPACE
        </text>
      </svg>
    ),
  },
  {
    id: "pw",
    name: "Pratt & Whitney",
    logo: (
      <svg viewBox="0 0 210 36" className="h-7 sm:h-8 w-auto" aria-label="Pratt & Whitney">
        <circle cx="18" cy="18" r="12" fill="none" stroke="#1E3A8A" strokeWidth="2.2" />
        <path d="M10 18 Q18 11 26 18 Q18 25 10 18 Z" fill="#1E3A8A" />
        <text x="36" y="23" fill="#1E3A8A" fontSize="13.5" fontWeight="700" letterSpacing="0.8" fontFamily="Inter, sans-serif">
          PRATT &amp; WHITNEY
        </text>
      </svg>
    ),
  },
  {
    id: "cfm",
    name: "CFM International",
    logo: (
      <svg viewBox="0 0 175 36" className="h-7 sm:h-8 w-auto" aria-label="CFM">
        <rect x="6" y="7" width="38" height="22" rx="4" fill="#111317" />
        <text x="25" y="22.5" textAnchor="middle" fill="#EA580C" fontSize="13" fontWeight="800" fontFamily="Inter, sans-serif">
          CFM
        </text>
        <text x="52" y="23" fill="#111317" fontSize="13.5" fontWeight="700" letterSpacing="0.8" fontFamily="Inter, sans-serif">
          CFM56 / LEAP
        </text>
      </svg>
    ),
  },
  {
    id: "rolls",
    name: "Rolls-Royce",
    logo: (
      <svg viewBox="0 0 185 36" className="h-7 sm:h-8 w-auto" aria-label="Rolls-Royce">
        <rect x="8" y="6" width="22" height="24" rx="2" fill="none" stroke="#111317" strokeWidth="2" />
        <text x="19" y="22.5" textAnchor="middle" fill="#111317" fontSize="12" fontWeight="800" fontFamily="Georgia, serif">
          R
        </text>
        <text x="38" y="23" fill="#111317" fontSize="14" fontWeight="700" letterSpacing="1.2" fontFamily="Inter, sans-serif">
          ROLLS-ROYCE
        </text>
      </svg>
    ),
  },
];

export function PartnerLogosSlider() {
  const track = [...PARTNERS, ...PARTNERS];

  return (
    <section className="bg-white border-b border-black/[0.06] overflow-hidden">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 py-8 sm:py-10">
        <Reveal>
          <p className="text-center font-display text-sm sm:text-base font-semibold text-[#111317] mb-6">
            Authorized &amp; Compatible{" "}
            <span className="text-[#EA580C]">Aviation &amp; Industrial</span>{" "}
            Brands
          </p>

          <div className="relative overflow-hidden">
            {/* Soft edge fade gradients */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 left-0 w-10 sm:w-20 bg-gradient-to-r from-white to-transparent z-10"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-y-0 right-0 w-10 sm:w-20 bg-gradient-to-l from-white to-transparent z-10"
            />

            <div className="flex w-max items-center gap-5 sm:gap-8 animate-marquee hover:[animation-play-state:paused]">
              {track.map((partner, idx) => (
                <div
                  key={`${partner.id}-${idx}`}
                  className="flex h-16 sm:h-18 min-w-[165px] sm:min-w-[200px] items-center justify-center rounded-xl border border-black/[0.06] bg-[#F4F5F7]/50 px-5 hover:bg-white hover:border-[#EA580C]/40 hover:shadow-sm transition-all"
                  title={partner.name}
                >
                  {partner.logo}
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
