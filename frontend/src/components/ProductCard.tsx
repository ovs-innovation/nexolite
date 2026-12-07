"use client";

import React from "react";
import Link from "next/link";
import { Star } from "lucide-react";
import { Product } from "@/data/nexoliteData";
import { useBrand } from "@/context/BrandContext";

interface ProductCardProps {
  product: Product;
  showBadge?: boolean;
}

export function ProductCard({ product }: ProductCardProps) {
  const { openQuickEnquiry } = useBrand();

  return (
    <div className="group flex flex-col h-full rounded-[6px] bg-white border border-gray-200/75 hover:shadow-[0_4px_16px_rgba(0,0,0,0.08)] transition-shadow duration-200 overflow-hidden">
      {/* Clean Pure-White E-Commerce Product Image Stage */}
      <Link
        href={`/products/${product.id}`}
        className="relative h-[150px] sm:h-[180px] lg:h-[195px] w-full bg-white flex items-center justify-center p-3 sm:p-4 overflow-hidden"
      >
        <img
          src={product.image}
          alt={product.name}
          className="h-full w-full object-contain mix-blend-multiply brightness-[1.09] contrast-[1.08] transition-transform duration-300 ease-out group-hover:scale-[1.04]"
        />
      </Link>

      {/* Clean Minimal Flipkart-Style Card Body */}
      <div className="flex flex-1 flex-col justify-between px-3.5 pb-3.5 pt-1">
        <div>
          {/* 2-Line Product Title */}
          <Link href={`/products/${product.id}`} className="block">
            <h3 className="text-[13px] font-medium text-[#212121] hover:text-[#2874F0] transition-colors leading-[1.38] line-clamp-2 min-h-[36px]">
              {product.name}
            </h3>
          </Link>

          {/* Single Compact Rating + Stock Row */}
          <div className="mt-2 flex items-center gap-2">
            <span className="inline-flex items-center gap-0.5 rounded-[3px] bg-[#388E3C] px-1.5 py-[1px] text-[11px] font-semibold text-white shrink-0">
              <span>4.9</span>
              <Star className="h-2.5 w-2.5 fill-white text-white" />
            </span>
            {product.inStock && (
              <span className="text-[11.5px] font-medium text-[#388E3C]">
                In Stock
              </span>
            )}
          </div>
        </div>

        {/* Crisp Classic E-Commerce Enquiry CTA */}
        <button
          type="button"
          onClick={() => openQuickEnquiry(product, 1)}
          className="mt-3 w-full rounded-[4px] bg-[#FB641B] hover:bg-[#E55812] py-2 text-xs font-semibold text-white transition-colors cursor-pointer"
        >
          Enquire Now
        </button>
      </div>
    </div>
  );
}
