"use client";

import React, { Suspense, useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight, Search } from "lucide-react";
import { useBrand } from "@/context/BrandContext";

function ProductsContent() {
  const { products, categories } = useBrand();
  const searchParams = useSearchParams();
  const initialCategory = searchParams.get("category") || "All";

  const categoryNames = useMemo(
    () => ["All", ...categories.map((c) => c.name)],
    [categories]
  );

  const [selectedCategory, setSelectedCategory] = useState<string>(initialCategory);
  const [query, setQuery] = useState("");

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesCategory =
        selectedCategory === "All" || product.category === selectedCategory;
      const q = query.trim().toLowerCase();
      const matchesQuery =
        !q ||
        product.name.toLowerCase().includes(q) ||
        product.sku.toLowerCase().includes(q) ||
        product.shortDescription.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [products, selectedCategory, query]);

  return (
    <div className="bg-[#F8FAFC] min-h-screen">
      {/* Page Header */}
      <section className="bg-white border-b border-[#E5E7EB]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#E50914]">
            Industrial Catalog
          </p>
          <h1 className="mt-1.5 text-3xl sm:text-4xl font-bold text-[#1F2937]">
            NEXOLITE Products
          </h1>
          <p className="mt-2 text-base text-[#4B5563] max-w-2xl">
            Browse certified industrial lighting, electrical distribution, PPE,
            and MRO equipment.
          </p>

          {/* Search & Filters */}
          <div className="mt-8 flex flex-col lg:flex-row lg:items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {categoryNames.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    className={`rounded-md px-3.5 py-2 text-xs font-semibold transition-colors ${
                      active
                        ? "bg-[#E50914] text-white"
                        : "bg-[#F8FAFC] text-[#1F2937] border border-[#E5E7EB] hover:border-[#1F2937]"
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full lg:w-72">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-[#6B7280]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search by name or SKU..."
                className="w-full rounded-md border border-[#E5E7EB] bg-white pl-9 pr-3 py-2 text-sm text-[#1F2937] placeholder:text-[#6B7280] focus:border-[#1F2937] focus:outline-none"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Product Grid */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        {filteredProducts.length === 0 ? (
          <div className="rounded-lg border border-[#E5E7EB] bg-white p-12 text-center">
            <p className="text-base font-semibold text-[#1F2937]">
              No matching products found
            </p>
            <p className="mt-1 text-sm text-[#6B7280]">
              Try clearing your search or selecting a different category.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("All");
                setQuery("");
              }}
              className="mt-4 inline-flex items-center rounded-md bg-[#1F2937] px-4 py-2 text-xs font-semibold text-white hover:bg-[#111827]"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {filteredProducts.map((product) => (
              <div
                key={product.id}
                className="group flex flex-col justify-between rounded-2xl border border-[#E5E7EB] bg-white overflow-hidden shadow-sm hover:shadow-md hover:border-[#1F2937]/40 transition-all"
              >
                <div>
                  <div className="aspect-[4/3] w-full overflow-hidden bg-[#F8FAFC] border-b border-[#E5E7EB]">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-4">
                    <div className="flex items-center justify-between gap-2 mb-1">
                      <span className="text-[11px] font-semibold uppercase tracking-wider text-[#E50914]">
                        {product.brand}
                      </span>
                      <span className="text-[11px] font-medium text-[#6B7280]">
                        {product.category}
                      </span>
                    </div>
                    <h2 className="text-sm font-semibold text-[#1F2937] line-clamp-1">
                      {product.name}
                    </h2>
                  </div>
                </div>

                <div className="px-4 pb-4 flex items-center gap-2">
                  <Link
                    href={`/products/${product.id}`}
                    className="flex-1 inline-flex items-center justify-center rounded-lg border border-[#E5E7EB] bg-white px-3 py-2 text-xs font-semibold text-[#1F2937] hover:border-[#1F2937] transition-colors"
                  >
                    Details
                  </Link>
                  <Link
                    href={`/products/${product.id}#enquire`}
                    className="flex-1 inline-flex items-center justify-center rounded-lg bg-[#E50914] px-3 py-2 text-xs font-semibold text-white hover:bg-[#C80711] transition-colors"
                  >
                    Enquire
                  </Link>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

export default function ProductsPage() {
  return (
    <Suspense
      fallback={
        <div className="max-w-7xl mx-auto px-4 py-16 text-sm text-[#6B7280]">
          Loading catalog...
        </div>
      }
    >
      <ProductsContent />
    </Suspense>
  );
}
