"use client";

import React, { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Calendar, Clock, Search, User } from "lucide-react";
import { useBrand } from "@/context/BrandContext";
import { Reveal } from "@/components/Reveal";

export default function BlogsPage() {
  const { blogs } = useBrand();
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [query, setQuery] = useState("");

  const categories = useMemo(() => {
    const unique = Array.from(new Set(blogs.map((b) => b.category)));
    return ["All", ...unique];
  }, [blogs]);

  const filteredBlogs = useMemo(() => {
    const q = query.trim().toLowerCase();
    return blogs.filter((b) => {
      const catMatch =
        selectedCategory === "All" || b.category === selectedCategory;
      const qMatch =
        !q ||
        b.title.toLowerCase().includes(q) ||
        b.excerpt.toLowerCase().includes(q) ||
        b.category.toLowerCase().includes(q);
      return catMatch && qMatch;
    });
  }, [blogs, selectedCategory, query]);

  const leadPost = filteredBlogs[0];
  const restPosts = filteredBlogs.slice(1);

  return (
    <div className="bg-white text-[#111317] min-h-screen overflow-x-clip">
      {/* Header */}
      <section className="bg-[#F4F5F7] border-b border-black/[0.06]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 py-14 lg:py-18">
          <div className="max-w-3xl space-y-4">
            <p className="animate-hero-line-1 font-tech text-[11px] uppercase tracking-[0.2em] text-[#EA580C]">
              NEXOLITE Knowledge Hub
            </p>
            <h1 className="animate-hero-line-1 font-display text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#111317]">
              Aerospace &amp; Industrial{" "}
              <span className="text-[#EA580C]">Insights</span>
            </h1>
            <p className="animate-hero-line-2 text-sm sm:text-base text-[#4E535E] leading-relaxed max-w-2xl">
              Technical articles on FAA 8130-3 &amp; EASA Form 1 traceability,
              consumable shelf-life best practices, and AOG dispatch readiness.
            </p>
          </div>

          <div className="mt-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {categories.map((cat) => {
                const active = selectedCategory === cat;
                return (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                      active
                        ? "bg-[#EA580C] text-white"
                        : "bg-white border border-black/[0.08] text-[#4E535E] hover:text-[#111317]"
                    }`}
                  >
                    {cat}
                  </button>
                );
              })}
            </div>

            <div className="relative w-full md:w-72">
              <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#7C828E]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search articles..."
                className="w-full rounded-full border border-black/[0.08] bg-white pl-10 pr-4 py-2 text-sm text-[#111317] placeholder:text-[#7C828E] focus:border-[#EA580C] focus:outline-none"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Articles */}
      <section className="py-12 lg:py-16">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 space-y-12">
          {filteredBlogs.length === 0 ? (
            <div className="rounded-2xl border border-black/[0.08] bg-[#F4F5F7]/50 p-12 text-center">
              <p className="text-base font-semibold text-[#111317]">
                No articles match your filter
              </p>
              <button
                type="button"
                onClick={() => {
                  setSelectedCategory("All");
                  setQuery("");
                }}
                className="mt-3 text-xs font-semibold text-[#EA580C] hover:underline cursor-pointer"
              >
                Reset filters
              </button>
            </div>
          ) : (
            <>
              {leadPost && (
                <Reveal>
                  <Link
                    href={`/blogs/${leadPost.slug || leadPost.id}`}
                    className="group grid grid-cols-1 lg:grid-cols-12 gap-8 items-center rounded-2xl border border-black/[0.08] bg-[#F4F5F7]/40 overflow-hidden hover:bg-white hover:shadow-lg transition-all duration-300"
                  >
                    <div className="lg:col-span-6 aspect-[16/10] w-full overflow-hidden bg-white">
                      <img
                        src={leadPost.image}
                        alt={leadPost.title}
                        className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    </div>
                    <div className="lg:col-span-6 p-6 sm:p-8 space-y-4">
                      <div className="flex flex-wrap items-center gap-3 text-xs">
                        <span className="rounded-full bg-[#FFF6EC] px-3 py-1 font-semibold text-[#EA580C]">
                          {leadPost.category}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[#7C828E]">
                          <Calendar className="h-3.5 w-3.5" />
                          {leadPost.createdAt}
                        </span>
                        <span className="inline-flex items-center gap-1 text-[#7C828E]">
                          <Clock className="h-3.5 w-3.5" />
                          {leadPost.readTime}
                        </span>
                      </div>
                      <h2 className="font-display text-2xl sm:text-3xl font-semibold text-[#111317] group-hover:text-[#EA580C] transition-colors">
                        {leadPost.title}
                      </h2>
                      <p className="text-sm sm:text-base text-[#4E535E] leading-relaxed">
                        {leadPost.excerpt}
                      </p>
                      <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#EA580C]">
                        Read Article
                        <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                      </span>
                    </div>
                  </Link>
                </Reveal>
              )}

              {restPosts.length > 0 && (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {restPosts.map((post, idx) => (
                    <Reveal key={post.id} delayMs={idx * 70}>
                      <Link
                        href={`/blogs/${post.slug || post.id}`}
                        className="group flex flex-col justify-between h-full rounded-2xl border border-black/[0.08] bg-white overflow-hidden hover:-translate-y-1 hover:shadow-md transition-all duration-300"
                      >
                        <div>
                          <div className="aspect-[16/10] w-full overflow-hidden bg-[#F4F5F7] border-b border-black/[0.06]">
                            <img
                              src={post.image}
                              alt={post.title}
                              className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                            />
                          </div>
                          <div className="p-5 space-y-3">
                            <div className="flex items-center justify-between text-xs">
                              <span className="font-semibold text-[#EA580C]">
                                {post.category}
                              </span>
                              <span className="text-[#7C828E]">
                                {post.readTime}
                              </span>
                            </div>
                            <h3 className="text-lg font-semibold text-[#111317] group-hover:text-[#EA580C] transition-colors line-clamp-2">
                              {post.title}
                            </h3>
                            <p className="text-sm text-[#4E535E] line-clamp-3 leading-relaxed">
                              {post.excerpt}
                            </p>
                          </div>
                        </div>

                        <div className="px-5 py-4 border-t border-black/[0.06] flex items-center justify-between text-xs text-[#7C828E]">
                          <span className="inline-flex items-center gap-1.5">
                            <User className="h-3.5 w-3.5" />
                            {post.author}
                          </span>
                          <span>{post.createdAt}</span>
                        </div>
                      </Link>
                    </Reveal>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </section>
    </div>
  );
}
