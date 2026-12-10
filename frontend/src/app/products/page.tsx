"use client";

import React, { Suspense, useEffect, useMemo, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { Search, X } from "lucide-react";
import { useBrand } from "@/context/BrandContext";
import { ProductCard } from "@/components/ProductCard";

function ProductsContent() {
  const { products, categories } = useBrand();
  const router = useRouter();
  const searchParams = useSearchParams();

  const urlCategory = (searchParams.get("category") || "All").trim();
  const urlQuery = searchParams.get("q") || "";

  const categoryNames = useMemo(() => {
    const unique = Array.from(
      new Set(categories.map((c) => c.name.trim()).filter(Boolean)),
    );
    return ["All", ...unique];
  }, [categories]);

  const resolvedUrlCategory = useMemo(() => {
    if (!urlCategory || urlCategory.toLowerCase() === "all") return "All";
    const matched = categoryNames.find(
      (c) => c.toLowerCase() === urlCategory.toLowerCase(),
    );
    return matched || urlCategory;
  }, [urlCategory, categoryNames]);

  const [selectedCategory, setSelectedCategory] =
    useState<string>(resolvedUrlCategory);
  const [query, setQuery] = useState<string>(urlQuery);

  useEffect(() => {
    setSelectedCategory(resolvedUrlCategory);
  }, [resolvedUrlCategory]);

  useEffect(() => {
    setQuery(urlQuery);
  }, [urlQuery]);

  const handleSelectCategory = (cat: string) => {
    setSelectedCategory(cat);
    const params = new URLSearchParams(searchParams.toString());
    if (cat === "All") {
      params.delete("category");
    } else {
      params.set("category", cat);
    }
    const qs = params.toString();
    router.replace(qs ? `/products?${qs}` : "/products", { scroll: false });
  };

  const filteredProducts = useMemo(() => {
    const q = query.trim().toLowerCase();
    const catLower = selectedCategory.trim().toLowerCase();

    return products.filter((product) => {
      if (catLower !== "all") {
        const prodCat = (product.category || "").trim().toLowerCase();
        if (prodCat !== catLower) return false;
      }

      if (!q) return true;
      return (
        product.name.toLowerCase().includes(q) ||
        product.sku.toLowerCase().includes(q) ||
        (product.category || "").toLowerCase().includes(q) ||
        (product.shortDescription || "").toLowerCase().includes(q)
      );
    });
  }, [products, selectedCategory, query]);

  return (
    <div className="bg-white min-h-screen text-gray-900">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-10 space-y-8">
        {/* Clean Minimal Header + Search */}
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-gray-100">
          <div>
            <h1 className="font-display text-2xl sm:text-3xl font-semibold tracking-tight text-gray-900">
              {selectedCategory === "All" ? "All Products" : selectedCategory}
            </h1>
            <p className="mt-1 text-xs text-gray-500">
              Showing {filteredProducts.length}{" "}
              {filteredProducts.length === 1 ? "product" : "products"}
            </p>
          </div>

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
            const active =
              selectedCategory.trim().toLowerCase() === cat.toLowerCase();
            return (
              <button
                key={cat}
                type="button"
                onClick={() => handleSelectCategory(cat)}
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
              {selectedCategory === "All"
                ? "No matching parts found."
                : `No products found in "${selectedCategory}".`}
            </p>
            <button
              type="button"
              onClick={() => {
                handleSelectCategory("All");
                setQuery("");
              }}
              className="mt-4 rounded-full border border-gray-200 px-4 py-2 text-xs font-semibold text-gray-700 hover:border-[#EA580C] hover:text-[#EA580C] cursor-pointer"
            >
              Show All Products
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
