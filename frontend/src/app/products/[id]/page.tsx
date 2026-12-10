"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  Clock,
  Download,
  FileCheck2,
  Minus,
  Package,
  Plus,
  Send,
} from "lucide-react";
import { useBrand } from "@/context/BrandContext";
import { EnquiryAuthGate } from "@/components/EnquiryAuthGate";
import { ProductCard } from "@/components/ProductCard";
import { resolveDocumentUrl } from "@/data/nexoliteData";

export default function ProductDetailsPage() {
  const params = useParams<{ id: string }>();
  const { products, quoteItems, addToQuote, addEnquiry } = useBrand();
  const product = products.find((p) => p.id === params.id);

  const [qty, setQty] = useState<number>(1);
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const [enquiryError, setEnquiryError] = useState("");

  if (!product) {
    return (
      <div className="bg-white min-h-[65vh] flex flex-col items-center justify-center px-5 py-20 text-center">
        <h1 className="font-display text-2xl font-bold text-gray-900">
          Aircraft Part Not Found
        </h1>
        <p className="mt-2 text-sm text-gray-500">
          The requested Part Number could not be located in the NEXOLITE
          catalog.
        </p>
        <Link
          href="/products"
          className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#EA580C] hover:bg-[#C2410C] px-5 py-2.5 text-sm font-semibold text-white"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Parts Catalog
        </Link>
      </div>
    );
  }

  const inQuote = quoteItems.find((i) => i.product.id === product.id);
  const relatedProducts = products
    .filter((p) => p.id !== product.id)
    .slice(0, 3);

  const handleEnquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setEnquiryError("");
    try {
      const created = await addEnquiry({
        name,
        company,
        email,
        phone,
        productId: product.id,
        productName: `${product.sku} — ${product.name}`,
        quantity: `${qty} (${product.moq})`,
        message,
      });
      setSubmittedId(created.id);
      setName("");
      setCompany("");
      setEmail("");
      setPhone("");
      setMessage("");
    } catch (err) {
      setEnquiryError(
        err instanceof Error ? err.message : "Could not send your enquiry.",
      );
    }
  };

  return (
    <div className="bg-[#FAFAFA] min-h-screen text-gray-900">
      {/* White Breadcrumb Bar */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-3.5 flex items-center gap-2 text-xs text-gray-500 flex-wrap">
          <Link href="/" className="hover:text-gray-900">
            Home
          </Link>
          <span>/</span>
          <Link href="/products" className="hover:text-gray-900">
            Parts Catalog
          </Link>
          <span>/</span>
          <Link
            href={`/products?category=${encodeURIComponent(product.category)}`}
            className="hover:text-gray-900"
          >
            {product.category}
          </Link>
          <span>/</span>
          <span className="font-mono font-semibold text-gray-900">
            {product.sku}
          </span>
        </div>
      </div>

      {/* Main E-Commerce Product Section */}
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
          {/* Left: Gallery, Specs, Applications */}
          <div className="lg:col-span-7 space-y-6">
            <div className="rounded-xl border border-gray-200 bg-white overflow-hidden">
              <div className="relative aspect-[16/10] w-full bg-[#F8F9FA]">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover"
                />
                <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 rounded-md bg-white/95 px-3 py-1 text-xs font-medium text-gray-800 border border-gray-200 shadow-xs">
                  <span
                    className={`h-2 w-2 rounded-full ${
                      product.inStock ? "bg-emerald-500" : "bg-amber-500"
                    }`}
                  />
                  {product.inStock ? "In Stock — Ready for AOG" : "On Order"}
                </span>
                <span className="absolute top-4 right-4 rounded-md bg-white/95 px-3 py-1 font-mono text-xs font-semibold text-gray-900 border border-gray-200 shadow-xs">
                  P/N: {product.sku}
                </span>
              </div>

              <div className="p-6 sm:p-7 space-y-4">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className="rounded-md bg-orange-50 border border-orange-200 px-2.5 py-0.5 font-semibold text-[#EA580C]">
                    {product.category}
                  </span>
                  <span className="text-gray-500">Brand: {product.brand}</span>
                </div>

                <h1 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-gray-900">
                  {product.name}
                </h1>
                <p className="text-sm text-gray-600 leading-relaxed">
                  {product.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-gray-100">
                  <div className="rounded-lg bg-[#FAFAFA] border border-gray-200/80 p-3.5">
                    <p className="text-[11px] text-gray-500">
                      Estimated Price
                    </p>
                    <p className="mt-1 text-sm font-bold text-gray-900">
                      {product.priceRange}
                    </p>
                  </div>
                  <div className="rounded-lg bg-[#FAFAFA] border border-gray-200/80 p-3.5 flex items-start gap-2">
                    <Package className="h-4 w-4 text-[#EA580C] mt-0.5 shrink-0" />
                    <div>
                      <p className="text-[11px] text-gray-500">Minimum Order</p>
                      <p className="mt-1 text-sm font-semibold text-gray-900">
                        {product.moq}
                      </p>
                    </div>
                  </div>
                  <div className="rounded-lg bg-[#FAFAFA] border border-gray-200/80 p-3.5 flex items-start gap-2">
                    <Clock className="h-4 w-4 text-[#EA580C] mt-0.5 shrink-0" />
                    <div>
                      <p className="text-[11px] text-gray-500">Dispatch SLA</p>
                      <p className="mt-1 text-sm font-semibold text-gray-900">
                        {product.leadTime}
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Technical Specifications Table */}
            <div className="rounded-xl border border-gray-200 bg-white p-6 sm:p-7">
              <div className="flex items-center gap-2 mb-4">
                <FileCheck2 className="h-5 w-5 text-[#EA580C]" />
                <h2 className="text-base font-bold text-gray-900">
                  Technical &amp; Airworthiness Specifications
                </h2>
              </div>
              <table className="w-full text-sm border-collapse">
                <tbody>
                  <tr className="border-b border-gray-100">
                    <th className="py-2.5 pr-4 text-left font-medium text-gray-500 w-2/5">
                      Part Number (P/N)
                    </th>
                    <td className="py-2.5 font-mono font-semibold text-gray-900">
                      {product.sku}
                    </td>
                  </tr>
                  {product.specs.map((spec) => (
                    <tr
                      key={spec.label}
                      className="border-b border-gray-100 last:border-b-0"
                    >
                      <th className="py-2.5 pr-4 text-left font-medium text-gray-500 w-2/5">
                        {spec.label}
                      </th>
                      <td className="py-2.5 font-semibold text-gray-900">
                        {spec.value}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Fleet Applications */}
            <div className="rounded-xl border border-gray-200 bg-white p-6 sm:p-7">
              <h2 className="text-base font-bold text-gray-900 mb-3.5">
                Approved Fleet Applications
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {product.applications.map((app) => (
                  <li
                    key={app}
                    className="flex items-center gap-2 rounded-lg border border-gray-200/80 bg-[#FAFAFA] px-3.5 py-2.5 text-xs font-medium text-gray-800"
                  >
                    <CheckCircle2 className="h-4 w-4 text-emerald-600 shrink-0" />
                    <span>{app}</span>
                  </li>
                ))}
              </ul>
            </div>

            {product.technicalDocuments?.length ? (
              <div className="rounded-xl border border-gray-200 bg-white p-6 sm:p-7">
                <div className="flex items-center gap-2 mb-4">
                  <FileCheck2 className="h-5 w-5 text-[#EA580C]" />
                  <h2 className="text-base font-bold text-gray-900">
                    Technical Documents
                  </h2>
                </div>
                <div className="space-y-2.5">
                  {product.technicalDocuments.map((document, idx) => (
                    <a
                      key={`${document.url}-${idx}`}
                      href={resolveDocumentUrl(document.url, document.name)}
                      target="_blank"
                      rel="noreferrer"
                      className="flex items-center justify-between gap-3 rounded-lg border border-gray-200 bg-[#FAFAFA] px-4 py-3 text-sm font-medium text-gray-900 hover:border-[#EA580C] hover:text-[#EA580C]"
                    >
                      <span className="truncate">{document.name}</span>
                      <Download className="h-4 w-4 shrink-0" />
                    </a>
                  ))}
                </div>
              </div>
            ) : null}
          </div>

          {/* Right: Sticky E-Commerce Add-to-Quote + Direct Instant RFQ Box */}
          <div id="enquire" className="lg:col-span-5 lg:sticky lg:top-36 space-y-5">
            {/* Add to Quote Basket Card */}
            <div className="rounded-xl border border-gray-200 bg-white p-6 space-y-4">
              <div className="flex items-baseline justify-between">
                <div>
                  <p className="text-xs text-gray-500">Indicative Price</p>
                  <p className="text-xl font-bold text-gray-900">
                    {product.priceRange}
                  </p>
                </div>
                <span className="rounded-md bg-emerald-50 border border-emerald-200 px-2.5 py-1 text-xs font-semibold text-emerald-700">
                  {product.inStock ? "Ready to Ship" : "Lead Time Order"}
                </span>
              </div>

              {/* Quantity Selector + Add to Quote */}
              <div className="flex items-center gap-3 pt-1">
                <div className="inline-flex items-center rounded-lg border border-gray-300 bg-white">
                  <button
                    type="button"
                    onClick={() => setQty((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="px-3 py-2.5 text-gray-600 hover:bg-gray-50 cursor-pointer"
                  >
                    <Minus className="h-3.5 w-3.5" />
                  </button>
                  <span className="px-4 text-sm font-semibold text-gray-900">
                    {qty}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQty((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="px-3 py-2.5 text-gray-600 hover:bg-gray-50 cursor-pointer"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => addToQuote(product, qty)}
                  className={`flex-1 inline-flex items-center justify-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-semibold transition-colors cursor-pointer ${
                    inQuote
                      ? "border-orange-200 bg-orange-50 text-[#EA580C]"
                      : "border-gray-300 bg-white text-gray-900 hover:border-[#EA580C] hover:text-[#EA580C]"
                  }`}
                >
                  {inQuote ? (
                    <>
                      <Check className="h-4 w-4" />
                      <span>In Quote Basket ({inQuote.quantity})</span>
                    </>
                  ) : (
                    <>
                      <Plus className="h-4 w-4" />
                      <span>Add to Quote Basket</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Instant Single-Part Enquiry Form */}
            <div className="rounded-xl border border-gray-200 bg-white p-6">
              <h2 className="text-base font-bold text-gray-900">
                Request Direct Quote for {product.sku}
              </h2>
              <p className="mt-1 text-xs text-gray-500">
                Receive formal commercial quote, FAA 8130-3 / EASA Form 1 trace
                docs, and shipping estimate.
              </p>

              {submittedId ? (
                <div className="mt-5 rounded-xl border border-emerald-200 bg-emerald-50/70 p-5">
                  <div className="flex items-center gap-2 text-sm font-semibold text-gray-900">
                    <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                    <span>Enquiry Submitted ({submittedId})</span>
                  </div>
                  <p className="mt-1.5 text-xs text-gray-600">
                    Our NEXOLITE aviation team has logged your request for{" "}
                    {product.sku} and will respond shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmittedId(null)}
                    className="mt-3 text-xs font-semibold text-[#EA580C] hover:underline cursor-pointer"
                  >
                    Submit another enquiry
                  </button>
                </div>
              ) : (
                <EnquiryAuthGate>
                <form
                  onSubmit={handleEnquirySubmit}
                  className="mt-4 space-y-3"
                >
                  {enquiryError ? (
                    <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
                      {enquiryError}
                    </p>
                  ) : null}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full Name *"
                      className="w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-[#EA580C] focus:outline-none focus:ring-2 focus:ring-[#EA580C]/15"
                    />
                    <input
                      type="text"
                      required
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Airline / MRO *"
                      className="w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-[#EA580C] focus:outline-none focus:ring-2 focus:ring-[#EA580C]/15"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Work Email *"
                      className="w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-[#EA580C] focus:outline-none focus:ring-2 focus:ring-[#EA580C]/15"
                    />
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Phone / WhatsApp"
                      className="w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-[#EA580C] focus:outline-none focus:ring-2 focus:ring-[#EA580C]/15"
                    />
                  </div>
                  <textarea
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Aircraft model, condition preference (FN / OH), or AOG delivery airport..."
                    className="w-full rounded-lg border border-gray-300 bg-white px-3.5 py-2.5 text-sm text-gray-900 placeholder:text-gray-400 focus:border-[#EA580C] focus:outline-none focus:ring-2 focus:ring-[#EA580C]/15"
                  />
                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-lg bg-[#EA580C] hover:bg-[#C2410C] px-5 py-3 text-sm font-semibold text-white transition-colors cursor-pointer"
                  >
                    <Send className="h-4 w-4" />
                    <span>Send Part Enquiry</span>
                  </button>
                </form>
                </EnquiryAuthGate>
              )}
            </div>
          </div>
        </div>

        {/* Related Aircraft Parts */}
        {relatedProducts.length > 0 && (
          <section className="pt-6 border-t border-gray-200">
            <div className="flex items-center justify-between mb-5">
              <h2 className="font-display text-xl font-bold text-gray-900">
                Other Certified Aircraft Parts
              </h2>
              <Link
                href="/products"
                className="text-xs font-semibold text-[#EA580C] hover:underline"
              >
                View All Parts &rarr;
              </Link>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {relatedProducts.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
