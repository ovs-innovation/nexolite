"use client";

import React, { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { NexoliteLogo } from "./NexoliteLogo";

interface OfferSlide {
  id: string;
  bg: string;
  image: string;
  imageAlt: string;
  title: string;
  description: string;
  href: string;
  dots: [string, string, string];
}

const OFFER_SLIDES: OfferSlide[] = [
  {
    id: "rotables",
    bg: "bg-[#F6EFE3]",
    image: "/images/offer-brake-cutout.jpg",
    imageAlt: "Certified carbon multi-disc aircraft brake",
    title: "Special offer on certified parts",
    description:
      "Same FAA / EASA release quality — twenty percent off selected rotables until Sunday.",
    href: "#catalog",
    dots: ["#C65A2E", "#0F766E", "#D4A017"],
  },
  {
    id: "engine",
    bg: "bg-[#F6EFE3]",
    image: "/images/offer-turbine-cutout.jpg",
    imageAlt: "High-pressure turbine blade set",
    title: "Engine & turbine spares this week",
    description:
      "HPT blades and CFM56 / LEAP rotables ready for enquiry — priority AOG dispatch available.",
    href: "#catalog",
    dots: ["#EA580C", "#64748B", "#CA8A04"],
  },
  {
    id: "hydraulics",
    bg: "bg-[#F6EFE3]",
    image: "/images/offer-actuator-cutout.jpg",
    imageAlt: "Hydraulic actuator assembly",
    title: "Hydraulics & actuators in stock",
    description:
      "3000 PSI actuators and landing-gear hydraulics with dual-release documentation.",
    href: "#catalog",
    dots: ["#0F766E", "#C65A2E", "#94A3B8"],
  },
  {
    id: "avionics",
    bg: "bg-[#F6EFE3]",
    image: "/images/offer-pitot-cutout.jpg",
    imageAlt: "Heated pitot-static air data probe",
    title: "Avionics probes & sensors offer",
    description:
      "Heated pitot probes and flight-deck sensors — same certified quality, enquiry-ready pricing.",
    href: "#catalog",
    dots: ["#7C3AED", "#EA580C", "#0F766E"],
  },
];

export function SpecialOfferBanner() {
  const [activeIndex, setActiveIndex] = useState(0);
  const trackRef = useRef<HTMLDivElement | null>(null);
  const startXRef = useRef(0);
  const deltaXRef = useRef(0);
  const draggingRef = useRef(false);
  const total = OFFER_SLIDES.length;

  const goTo = (index: number) => {
    const next = ((index % total) + total) % total;
    setActiveIndex(next);
  };

  const goPrev = () => goTo(activeIndex - 1);
  const goNext = () => goTo(activeIndex + 1);

  useEffect(() => {
    const timer = window.setInterval(() => {
      if (draggingRef.current) return;
      setActiveIndex((prev) => (prev + 1) % total);
    }, 5500);
    return () => window.clearInterval(timer);
  }, [total]);

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    draggingRef.current = true;
    startXRef.current = e.clientX;
    deltaXRef.current = 0;
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current || !trackRef.current) return;
    deltaXRef.current = e.clientX - startXRef.current;
    const width = trackRef.current.clientWidth || 1;
    const offset = -activeIndex * 100 + (deltaXRef.current / width) * 100;
    trackRef.current.style.transition = "none";
    trackRef.current.style.transform = `translateX(${offset}%)`;
  };

  const endDrag = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current) return;
    draggingRef.current = false;
    try {
      e.currentTarget.releasePointerCapture(e.pointerId);
    } catch {
      // ignore
    }

    const width = trackRef.current?.clientWidth || 1;
    const threshold = Math.min(120, width * 0.18);
    if (deltaXRef.current <= -threshold) {
      goNext();
    } else if (deltaXRef.current >= threshold) {
      goPrev();
    } else if (trackRef.current) {
      trackRef.current.style.transition = "transform 420ms ease";
      trackRef.current.style.transform = `translateX(-${activeIndex * 100}%)`;
    }
    deltaXRef.current = 0;
  };

  useEffect(() => {
    if (!trackRef.current) return;
    trackRef.current.style.transition = "transform 420ms ease";
    trackRef.current.style.transform = `translateX(-${activeIndex * 100}%)`;
  }, [activeIndex]);

  return (
    <section className="bg-white py-8 lg:py-12">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
        <div className="relative">
          <div
            className="overflow-hidden rounded-[28px] sm:rounded-[36px] touch-pan-y select-none cursor-grab active:cursor-grabbing"
            onPointerDown={onPointerDown}
            onPointerMove={onPointerMove}
            onPointerUp={endDrag}
            onPointerCancel={endDrag}
          >
            <div ref={trackRef} className="flex w-full will-change-transform">
              {OFFER_SLIDES.map((slide) => (
                <div
                  key={slide.id}
                  className={`relative w-full shrink-0 overflow-hidden ${slide.bg}`}
                >
                  {/* Soft decorative dots */}
                  <span
                    className="pointer-events-none absolute left-[48%] bottom-10 z-10 h-3 w-3 rounded-full"
                    style={{ backgroundColor: slide.dots[0] }}
                  />
                  <span
                    className="pointer-events-none absolute right-[26%] top-12 z-10 h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: slide.dots[1] }}
                  />
                  <span
                    className="pointer-events-none absolute right-14 bottom-12 z-10 h-3 w-3 rounded-full"
                    style={{ backgroundColor: slide.dots[2] }}
                  />

                  <div className="flex flex-col lg:flex-row items-center justify-between gap-4 sm:gap-8 lg:gap-12 px-5 sm:px-12 lg:px-16 pt-6 pb-7 sm:py-10 lg:py-12 min-h-[260px] lg:min-h-[300px]">
                    {/* Product image — top on mobile, left on desktop */}
                    <div className="w-full lg:w-[42%] flex items-center justify-center lg:justify-start shrink-0 order-1">
                      <div className="w-[168px] sm:w-[210px] lg:w-[240px] h-[168px] sm:h-[210px] lg:h-[240px] flex items-center justify-center">
                        <img
                          src={slide.image}
                          alt={slide.imageAlt}
                          draggable={false}
                          className="pointer-events-none max-w-full max-h-full w-auto h-auto object-contain mix-blend-multiply brightness-[1.02] contrast-[1.05]"
                        />
                      </div>
                    </div>

                    {/* Offer copy — below image on mobile, right on desktop */}
                    <div className="w-full lg:w-[52%] flex flex-col items-start lg:items-end text-left lg:text-right order-2">
                      <div className="mb-2.5 sm:mb-3 pointer-events-none inline-flex lg:justify-end w-full">
                        <NexoliteLogo variant="light" size="sm" />
                      </div>

                      <h2 className="font-display max-w-md text-[22px] sm:text-[36px] lg:text-[40px] font-semibold tracking-[-0.04em] leading-[1.08] text-[#1A1A1B]">
                        {slide.title}
                      </h2>

                      <p className="mt-2 sm:mt-3 max-w-sm text-[13px] sm:text-[15px] leading-6 sm:leading-7 text-[#666666]">
                        {slide.description}
                      </p>

                      <Link
                        href={slide.href}
                        className="mt-4 sm:mt-6 inline-flex items-center justify-center rounded-full bg-[#1A1A1B] hover:bg-black px-5 sm:px-6 py-2.5 sm:py-3 text-sm font-semibold text-white transition-colors"
                      >
                        Discover more
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Carousel controls */}
          <div className="mt-4 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2">
              {OFFER_SLIDES.map((item, idx) => (
                <button
                  key={item.id}
                  type="button"
                  aria-label={`Go to offer ${idx + 1}`}
                  onClick={() => goTo(idx)}
                  className={`h-2 rounded-full transition-all cursor-pointer ${
                    idx === activeIndex
                      ? "w-6 bg-[#111317]"
                      : "w-2 bg-[#D1D5DB] hover:bg-[#9CA3AF]"
                  }`}
                />
              ))}
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={goPrev}
                aria-label="Previous offer"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 bg-white text-[#111317] hover:border-[#111317] transition-colors cursor-pointer"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={goNext}
                aria-label="Next offer"
                className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-gray-200 bg-white text-[#111317] hover:border-[#111317] transition-colors cursor-pointer"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
