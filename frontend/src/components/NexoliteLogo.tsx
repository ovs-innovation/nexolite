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
    variant === "dark" ? brand.darkLogoUrl : brand.lightLogoUrl;

  const resolvedLogo =
    !rawLogo ||
    rawLogo === "/images/logo.png" ||
    rawLogo === "/images/nexolite-brand-logo.jpg" ||
    rawLogo === "/images/logo-light.png" ||
    rawLogo === "/images/logo-dark.png"
      ? variant === "dark"
        ? "/images/logo-dark.png"
        : "/images/logo-light.png"
      : rawLogo;

  const heightClass =
    size === "sm"
      ? "h-8 sm:h-10"
      : size === "lg"
        ? "h-12 sm:h-16"
        : "h-10 sm:h-12";

  return (
    <div className="inline-flex flex-col items-start select-none">
      <div className="inline-flex items-center">
        <img
          src={resolvedLogo}
          alt="NEXOLITE — Aircraft Parts"
          onError={(e) => {
            const target = e.currentTarget;
            const fallback =
              variant === "dark"
                ? "/images/logo-dark.png"
                : "/images/logo-light.png";
            if (!target.src.endsWith(fallback)) {
              target.src = fallback;
            }
          }}
          className={`${heightClass} w-auto object-contain`}
        />
      </div>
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
