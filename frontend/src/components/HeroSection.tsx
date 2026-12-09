"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useBrand } from "@/context/BrandContext";

export function HeroSection() {
  const { heroSlides } = useBrand();
  const slides = heroSlides.filter((s) => s.active !== false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (activeIndex >= slides.length) setActiveIndex(0);
  }, [slides.length, activeIndex]);

  useEffect(() => {
    if (slides.length <= 1 || paused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [slides.length, paused]);

  if (slides.length === 0) return null;

  const current = slides[activeIndex] || slides[0];

  const goPrev = () =>
    setActiveIndex((prev) => (prev - 1 + slides.length) % slides.length);
  const goNext = () =>
    setActiveIndex((prev) => (prev + 1) % slides.length);

  return (
    <section
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      className="relative min-h-[52vh] sm:min-h-[520px] lg:min-h-[600px] w-full overflow-hidden bg-[#111317] text-white flex items-end sm:items-center"
    >
      {slides.map((slide, idx) => {
        const isActive = idx === activeIndex;
        return (
          <div
            key={slide.id}
            aria-hidden={!isActive}
            className={`absolute inset-0 transition-opacity duration-700 ease-out ${
              isActive ? "opacity-100 z-0" : "opacity-0 -z-10 pointer-events-none"
            }`}
          >
            <img
              src={slide.image}
              alt=""
              className={`h-full w-full object-cover object-center transition-transform duration-[5500ms] ease-out ${
                isActive ? "scale-105" : "scale-100"
              }`}
            />
            <div className="absolute inset-0 bg-[#111317]/60 sm:bg-[#111317]/65" />
          </div>
        );
      })}

      <div className="relative z-10 max-w-[1200px] mx-auto px-5 sm:px-10 lg:px-12 py-12 sm:py-20 w-full">
        <div key={current.id} className="max-w-3xl animate-nexolite-reveal">
          {/* Phone: title stacks; highlight on its own line like Divyanshi */}
          <h1 className="font-display text-[1.65rem] leading-[1.25] sm:text-4xl lg:text-[2.75rem] font-light sm:font-semibold tracking-[-0.01em] text-white sm:leading-[1.2]">
            <span className="block sm:inline">{current.title}</span>{" "}
            {current.highlight && (
              <span className="font-bold text-[#EA580C] block sm:inline mt-0.5 sm:mt-0">
                {current.highlight}
              </span>
            )}
          </h1>

          {current.subtitle && (
            <p className="mt-3 sm:mt-4 text-[13px] sm:text-base text-white/80 max-w-xl leading-relaxed hidden sm:block">
              {current.subtitle}
            </p>
          )}

          <div className="mt-6 sm:mt-7">
            <Link
              href={current.ctaLink || "/products"}
              className="inline-flex items-center justify-center min-w-[160px] rounded-md bg-[#EA580C] hover:bg-[#C2410C] px-6 py-3 text-sm font-semibold text-white transition-colors shadow-lg shadow-black/20"
            >
              {current.ctaText || "See our Products"}
            </Link>
          </div>
        </div>
      </div>

      {slides.length > 1 && (
        <>
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous slide"
            className="absolute left-1 sm:left-4 top-1/2 -translate-y-1/2 z-20 text-white/70 hover:text-white cursor-pointer p-1"
          >
            <ChevronLeft className="h-7 w-7 sm:h-10 sm:w-10" strokeWidth={1.5} />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next slide"
            className="absolute right-1 sm:right-4 top-1/2 -translate-y-1/2 z-20 text-white/70 hover:text-white cursor-pointer p-1"
          >
            <ChevronRight className="h-7 w-7 sm:h-10 sm:w-10" strokeWidth={1.5} />
          </button>

          <div className="absolute bottom-3 sm:bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 sm:gap-2">
            {slides.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  idx === activeIndex
                    ? "w-5 sm:w-7 bg-[#EA580C]"
                    : "w-2 bg-white/45 hover:bg-white/80"
                }`}
              />
            ))}
          </div>
        </>
      )}
    </section>
  );
}
