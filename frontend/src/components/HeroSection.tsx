"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import { ArrowRight, ChevronLeft, ChevronRight } from "lucide-react";
import { useBrand } from "@/context/BrandContext";

export function HeroSection() {
  const { heroSlides } = useBrand();
  const slides = heroSlides.filter((s) => s.active !== false);
  const [activeIndex, setActiveIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (activeIndex >= slides.length) {
      setActiveIndex(0);
    }
  }, [slides.length, activeIndex]);

  useEffect(() => {
    if (slides.length <= 1 || paused) return;
    const timer = window.setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % slides.length);
    }, 6000);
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
      className="relative min-h-[460px] sm:min-h-[540px] lg:min-h-[600px] w-full overflow-hidden bg-[#111317] text-white flex items-center"
    >
      {/* Background Slides with smooth crossfade & subtle zoom */}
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
              alt={slide.title}
              className={`h-full w-full object-cover object-center transition-transform duration-[6000ms] ease-out ${
                isActive ? "scale-105" : "scale-100"
              }`}
            />
            <div className="absolute inset-0 bg-gradient-to-b from-[#111317]/75 via-[#111317]/60 to-[#111317]/80" />
          </div>
        );
      })}

      {/* Centered Hero Content */}
      <div className="relative z-10 max-w-[1380px] mx-auto px-12 sm:px-16 lg:px-20 py-16 sm:py-20 w-full text-center">
        <div key={current.id} className="max-w-3xl mx-auto animate-nexolite-reveal">
          <h1 className="font-display text-3xl sm:text-5xl lg:text-[54px] font-semibold tracking-[-0.025em] text-white leading-[1.12]">
            {current.title}{" "}
            {current.highlight && (
              <span className="text-[#EA580C]">{current.highlight}</span>
            )}
          </h1>
          <p className="mt-4 sm:mt-5 text-sm sm:text-base lg:text-lg text-white/85 leading-relaxed max-w-2xl mx-auto">
            {current.subtitle}
          </p>
          <div className="mt-7 sm:mt-8 flex flex-wrap items-center justify-center gap-3">
            <Link
              href={current.ctaLink || "/products"}
              className="group inline-flex items-center gap-2 rounded-lg bg-[#EA580C] hover:bg-[#C2410C] px-6 sm:px-7 py-3 sm:py-3.5 text-sm font-semibold text-white shadow-lg shadow-black/25 transition-all duration-200 hover:-translate-y-0.5"
            >
              <span>{current.ctaText || "See Our Products"}</span>
              <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-lg border border-white/30 bg-white/10 backdrop-blur-xs hover:bg-white/20 px-6 py-3 sm:py-3.5 text-sm font-semibold text-white transition-all duration-200"
            >
              Request Quote
            </Link>
          </div>
        </div>
      </div>

      {/* Left / Right Arrows */}
      {slides.length > 1 && (
        <>
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous slide"
            className="absolute left-2 sm:left-5 top-1/2 -translate-y-1/2 z-20 inline-flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-black/35 hover:bg-[#EA580C] text-white backdrop-blur-xs transition-colors cursor-pointer"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next slide"
            className="absolute right-2 sm:right-5 top-1/2 -translate-y-1/2 z-20 inline-flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-full bg-black/35 hover:bg-[#EA580C] text-white backdrop-blur-xs transition-colors cursor-pointer"
          >
            <ChevronRight className="h-5 w-5" />
          </button>

          {/* Bottom Dots */}
          <div className="absolute bottom-5 left-1/2 -translate-x-1/2 z-20 flex items-center gap-2">
            {slides.map((slide, idx) => (
              <button
                key={slide.id}
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Go to slide ${idx + 1}`}
                className={`h-2 rounded-full transition-all duration-300 cursor-pointer ${
                  idx === activeIndex
                    ? "w-7 bg-[#EA580C]"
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
