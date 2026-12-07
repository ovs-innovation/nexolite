"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, Award, CheckCircle2, Globe, Layers } from "lucide-react";
import { useBrand } from "@/context/BrandContext";

export default function AboutPage() {
  const { brand } = useBrand();

  return (
    <div className="bg-white">
      {/* Header */}
      <section className="relative bg-[#1F2937] text-white border-b border-[#111827] overflow-hidden">
        <img
          src="/images/hero-aviation.jpg"
          alt="NEXOLITE aviation hangar"
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#E50914]">
            About NEXOLITE &bull; {brand.tagline}
          </p>
          <h1 className="mt-2 text-3xl sm:text-5xl font-bold tracking-tight text-white max-w-3xl">
            Your One Step Shop for Industrial Reliability
          </h1>
          <p className="mt-4 text-base sm:text-lg text-[#E5E7EB] max-w-2xl leading-relaxed">
            Founded to eliminate fragmented industrial procurement, NEXOLITE
            delivers certified electrical, lighting, safety, and MRO equipment
            under one accountable roof.
          </p>
        </div>
      </section>

      {/* Mission & Values */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-2 gap-12 items-start">
          <div>
            <h2 className="text-2xl sm:text-3xl font-semibold text-[#1F2937]">
              Engineered for Modern Industrial Operations
            </h2>
            <p className="mt-4 text-base text-[#4B5563] leading-relaxed">
              Plant managers, electrical contractors, and procurement directors
              cannot afford unverified components or unpredictable lead times.
              NEXOLITE bridges the gap between factory-direct engineering and
              responsive B2B distribution.
            </p>
            <p className="mt-4 text-base text-[#4B5563] leading-relaxed">
              From hazardous-location LED luminaires to 400A switchgear and
              NFPA 70E arc-flash kits, every product in our catalog is selected
              for durability, regulatory compliance, and lifecycle value.
            </p>

            <ul className="mt-8 space-y-3">
              {[
                "ISO 9001:2015 aligned quality control and batch traceability",
                "Dedicated B2B account managers and technical spec engineers",
                "Consolidated invoicing, volume rebates, and Net-30 terms",
              ].map((point) => (
                <li
                  key={point}
                  className="flex items-start gap-2.5 text-sm font-medium text-[#1F2937]"
                >
                  <CheckCircle2 className="h-5 w-5 text-[#E50914] shrink-0" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
            {[
              {
                icon: Layers,
                title: "Unified Catalog",
                desc: "5 core industrial verticals under one procurement workflow.",
              },
              {
                icon: Award,
                title: "Certified Safety",
                desc: "UL, CSA, ATEX, and NFPA 70E compliant equipment.",
              },
              {
                icon: Globe,
                title: "Nationwide Reach",
                desc: "Strategically positioned fulfillment for rapid jobsite delivery.",
              },
              {
                icon: CheckCircle2,
                title: "Proven Uptime",
                desc: "Trusted by manufacturing, energy, and logistics leaders.",
              },
            ].map((card) => (
              <div
                key={card.title}
                className="rounded-lg border border-[#E5E7EB] bg-[#F8FAFC] p-6"
              >
                <div className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-[#1F2937] text-white mb-4">
                  <card.icon className="h-5 w-5" />
                </div>
                <h3 className="text-base font-semibold text-[#1F2937]">
                  {card.title}
                </h3>
                <p className="mt-2 text-sm text-[#4B5563] leading-relaxed">
                  {card.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="bg-[#F8FAFC] border-t border-[#E5E7EB] py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
          <div>
            <h2 className="text-2xl font-semibold text-[#1F2937]">
              Partner with NEXOLITE
            </h2>
            <p className="mt-1 text-sm text-[#4B5563]">
              Explore our full industrial catalog or request a corporate account.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Link
              href="/products"
              className="inline-flex items-center gap-2 rounded-md bg-[#E50914] px-5 py-3 text-sm font-semibold text-white hover:bg-[#C80711] transition-colors"
            >
              Browse Products
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center rounded-md border border-[#E5E7EB] bg-white px-5 py-3 text-sm font-semibold text-[#1F2937] hover:bg-[#F8FAFC] transition-colors"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
