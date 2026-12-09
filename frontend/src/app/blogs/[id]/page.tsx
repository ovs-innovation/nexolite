"use client";

import React from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, ArrowRight, Calendar, Clock, User } from "lucide-react";
import { useBrand } from "@/context/BrandContext";

export default function BlogDetailPage() {
  const params = useParams<{ id: string }>();
  const { blogs } = useBrand();
  const post = blogs.find(
    (b) => b.id === params.id || b.slug === params.id
  );

  if (!post) {
    return (
      <div className="max-w-[900px] mx-auto px-4 py-20 text-center">
        <h1 className="text-2xl font-semibold text-[#111317]">
          Article Not Found
        </h1>
        <p className="mt-2 text-sm text-[#4E535E]">
          The requested blog post could not be located.
        </p>
        <Link
          href="/blogs"
          className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#EA580C] px-5 py-2.5 text-sm font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Blogs
        </Link>
      </div>
    );
  }

  return (
    <div className="bg-white text-[#111317] py-10 lg:py-16">
      <article className="max-w-[860px] mx-auto px-4 sm:px-6 space-y-8">
        <Link
          href="/blogs"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#4E535E] hover:text-[#EA580C] transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to All Articles
        </Link>

        <div className="space-y-4">
          <div className="flex flex-wrap items-center gap-3 text-xs">
            <span className="rounded-full bg-[#FFF6EC] px-3 py-1 font-semibold text-[#EA580C]">
              {post.category}
            </span>
            <span className="inline-flex items-center gap-1 text-[#7C828E]">
              <Calendar className="h-3.5 w-3.5" />
              {post.createdAt}
            </span>
            <span className="inline-flex items-center gap-1 text-[#7C828E]">
              <Clock className="h-3.5 w-3.5" />
              {post.readTime}
            </span>
            <span className="inline-flex items-center gap-1 text-[#7C828E]">
              <User className="h-3.5 w-3.5" />
              {post.author}
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl lg:text-5xl font-semibold tracking-[-0.02em] text-[#111317] leading-tight">
            {post.title}
          </h1>

          {post.excerpt && (
            <p className="text-base sm:text-lg text-[#4E535E] leading-relaxed">
              {post.excerpt}
            </p>
          )}
        </div>

        <div className="aspect-[16/9] w-full overflow-hidden rounded-2xl border border-black/[0.08] bg-[#F4F5F7]">
          <img
            src={post.image}
            alt={post.title}
            className="h-full w-full object-cover"
          />
        </div>

        <div className="space-y-5 text-base text-[#374151] leading-relaxed">
          {post.content
            .split(/\n\s*\n/)
            .filter(Boolean)
            .map((para, idx) => (
              <p key={idx}>{para}</p>
            ))}
        </div>

        <div className="mt-10 rounded-2xl border border-black/[0.08] bg-[#F4F5F7] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-lg font-semibold text-[#111317]">
              Need Certified Aviation Spares or Consumables?
            </h2>
            <p className="text-sm text-[#4E535E] mt-1">
              Explore our stocked parts or connect directly with our AOG desk.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] px-5 py-2.5 text-sm font-semibold text-white transition-colors"
            >
              Browse Products
              <ArrowRight className="h-4 w-4" />
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center rounded-xl border border-black/[0.12] bg-white px-5 py-2.5 text-sm font-semibold text-[#111317]"
            >
              Contact Us
            </Link>
          </div>
        </div>
      </article>
    </div>
  );
}
