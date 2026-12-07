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
  const rawLogo =
    (variant === "dark" ? brand.darkLogoUrl : brand.lightLogoUrl) ||
    "/images/logo.png";

  const resolvedLogo =
    rawLogo === "/images/logo.png"
      ? variant === "dark"
        ? "/images/logo-dark.png"
        : "/images/logo-light.png"
      : rawLogo;

  const heightClass =
    size === "sm"
      ? "h-9 sm:h-10"
      : size === "lg"
        ? "h-14 sm:h-16"
        : "h-10 sm:h-12";

  return (
    <div className="inline-flex flex-col items-start select-none">
      {resolvedLogo ? (
        <div className="inline-flex items-center">
          <img
            src={resolvedLogo}
            alt="NEXOLITE — Aircraft Parts"
            className={`${heightClass} w-auto object-contain`}
          />
        </div>
      ) : (
        <span
          className={`font-display text-2xl font-bold tracking-[0.14em] uppercase ${
            variant === "dark" ? "text-white" : "text-[#111317]"
          }`}
        >
          NEXOLITE
        </span>
      )}
      {showTagline && (
        <span
          className={`mt-2 font-tech text-[10px] tracking-[0.22em] uppercase ${
            variant === "dark" ? "text-[#FF8A1E]" : "text-[#767C89]"
          }`}
        >
          {brand.tagline}
        </span>
      )}
    </div>
  );
}
