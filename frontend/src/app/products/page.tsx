"use client";

import React, { Suspense, useEffect, useMemo, useState } from "react";
import { useSearchParams } from "next/navigation";
import { Search, X } from "lucide-react";
import { useBrand } from "@/context/BrandContext";
import { ProductCard } from "@/components/ProductCard";

function ProductsContent() {
  const { products, categories } = useBrand();
  const searchParams = useSearchParams();

  const urlCategory = searchParams.get("category") || "All";
  const urlQuery = searchParams.get("q") || "";

  const [selectedCategory, setSelectedCategory] = useState<string>(urlCategory);
  const [query, setQuery] = useState<string>(urlQuery);

  useEffect(() => {
    setSelectedCategory(urlCategory);
  }, [urlCategory]);

  useEffect(() => {
    setQuery(urlQuery);
  }, [urlQuery]);

  const categoryNames = useMemo(
    () => ["All", ...categories.map((c) => c.name)],
    [categories]
  );

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    const catLower = selectedCategory.toLowerCase();
    const stem = catLower.replace(/s$/, "");

    const byQuery = products.filter((product) => {
      if (!q) return true;
      return (
        product.name.toLowerCase().includes(q) ||
        product.sku.toLowerCase().includes(q) ||
        product.category.toLowerCase().includes(q)
      );
    });

    if (selectedCategory === "All") return byQuery;

    const exact = byQuery.filter(
      (product) => product.category.toLowerCase() === catLower
    );
    if (exact.length > 0) return exact;

    return byQuery.filter(
      (product) =>
        product.name.toLowerCase().includes(stem) ||
        product.shortDescription.toLowerCase().includes(stem) ||
        product.category.toLowerCase().includes(stem)
    );
  }, [products, selectedCategory, query]);

  return (
    <div className="bg-white min-h-screen text-gray-900">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-10 space-y-8">
        {/* Clean Minimal Header + Search */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-gray-100">
          <h1 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-gray-900">
            {selectedCategory === "All" ? "Aircraft Parts" : selectedCategory}
          </h1>

          <div className="relative w-full md:w-72">
            <Search className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-gray-400" />
            <input
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search P/N or part..."
              className="w-full rounded-full border border-gray-200 bg-gray-50/70 pl-10 pr-8 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:bg-white focus:border-gray-300 focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600 cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            )}
          </div>
        </div>

        {/* Category Pills */}
        <div className="flex flex-wrap gap-2">
          {categoryNames.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`rounded-full px-4 py-1.5 text-xs font-medium border transition-colors cursor-pointer ${
                  active
                    ? "border-[#EA580C] bg-[#EA580C] text-white"
                    : "border-gray-200 bg-white text-gray-600 hover:border-gray-300 hover:text-gray-900"
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        {/* Product Grid */}
        {filteredProducts.length === 0 ? (
          <div className="py-16 text-center">
            <p className="text-base font-medium text-gray-900">
              No matching parts found.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("All");
                setQuery("");
              }}
              className="mt-4 rounded-full border border-gray-200 px-4 py-2 text-xs font-semibold text-gray-700 hover:border-[#EA580C] hover:text-[#EA580C] cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-4">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-[1360px] mx-auto px-6 py-20 text-sm text-gray-400">
          Loading parts...
        </div>
      }
    >
      <ProductsContent />
    </Suspense>
  );
}
