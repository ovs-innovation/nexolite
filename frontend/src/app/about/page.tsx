"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2 } from "lucide-react";
import { useBrand } from "@/context/BrandContext";

export default function AboutPage() {
  const { brand } = useBrand();

  return (
    <div className="bg-white text-gray-900">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-12 lg:py-16 space-y-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-gray-900">
              About NEXOLITE
            </h1>
            <p className="text-sm sm:text-base text-gray-600 leading-relaxed">
              {brand.companyName} supplies certified aircraft engine spares,
              landing gear assemblies, hydraulic actuators, structural
              fasteners, and avionics rotables to airlines and Part-145 MRO
              hangars.
            </p>
            <ul className="space-y-2.5 pt-2">
              {[
                "FAA 8130-3 & EASA Form 1 traceability",
                "24/7 AOG dispatch from Sonipat & New Delhi",
                "Direct B2B commercial quotes",
              ].map((item) => (
                <li
                  key={item}
                  className="flex items-center gap-2.5 text-sm text-gray-800"
                >
                  <CheckCircle2 className="h-4 w-4 text-[#EA580C] shrink-0" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="pt-3 flex gap-3">
              <Link
                href="/products"
                className="inline-flex items-center gap-2 rounded-lg bg-[#EA580C] hover:bg-[#C2410C] px-5 py-2.5 text-sm font-semibold text-white transition-colors"
              >
                <span>Browse Parts</span>
                <ArrowRight className="h-4 w-4" />
              </Link>
              <Link
                href="/contact"
                className="inline-flex items-center rounded-lg border border-gray-200 hover:border-gray-300 px-5 py-2.5 text-sm font-semibold text-gray-800 transition-colors"
              >
                Contact
              </Link>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="aspect-[16/10] w-full overflow-hidden rounded-2xl border border-gray-100 bg-gray-50">
              <img
                src="/images/hero-aviation.jpg"
                alt="NEXOLITE aircraft maintenance hangar"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
