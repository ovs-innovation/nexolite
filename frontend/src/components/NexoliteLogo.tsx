"use client";

import React from "react";
import { useBrand } from "@/context/BrandContext";

interface NexoliteLogoProps {
  variant?: "light" | "dark";
  size?: "sm" | "md" | "lg";
  showTagline?: boolean;
}

export function NexoliteLogo({
  variant = "light",
  size = "md",
  showTagline = false,
}: NexoliteLogoProps) {
  const { brand } = useBrand();
  const customLogo =
    (variant === "dark" ? brand.darkLogoUrl : brand.lightLogoUrl) ||
    "/images/truomega-logo.jpg";

  const heightClass =
    size === "sm" ? "h-14" : size === "lg" ? "h-24" : "h-20";

  const textColor = variant === "dark" ? "text-white" : "text-[#1F2937]";
  const taglineColor =
    variant === "dark" ? "text-[#E5E7EB]" : "text-[#6B7280]";

  return (
    <div className="inline-flex flex-col items-start select-none">
      {customLogo ? (
        <div
          className={
            variant === "dark"
              ? "inline-flex items-center rounded-lg bg-white px-3 py-1.5"
              : "inline-flex items-center"
          }
        >
          <img
            src={customLogo}
            alt="NEXOLITE / Truomega"
            className={`${heightClass} w-auto object-contain scale-110 origin-left`}
          />
        </div>
      ) : (
        <div className="inline-flex items-center gap-2.5">
          <span
            className={`inline-flex items-center justify-center rounded-md bg-[#E50914] text-white font-bold tracking-tight ${
              size === "sm"
                ? "h-7 w-7 text-sm"
                : size === "lg"
                ? "h-10 w-10 text-lg"
                : "h-8 w-8 text-base"
            }`}
            aria-hidden="true"
          >
            N
          </span>
          <span
            className={`font-bold tracking-tight ${textColor} ${
              size === "sm"
                ? "text-lg"
                : size === "lg"
                ? "text-2xl"
                : "text-xl"
            }`}
          >
            NEXOLITE
          </span>
        </div>
      )}
      {showTagline && (
        <span
          className={`mt-1 text-xs font-medium tracking-wide uppercase ${taglineColor}`}
        >
          {brand.tagline}
        </span>
      )}
    </div>
  );
}
