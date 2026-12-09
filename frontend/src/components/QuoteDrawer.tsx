"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  CheckCircle2,
  ClipboardList,
  Minus,
  Plus,
  Send,
  Trash2,
  X,
} from "lucide-react";
import { useBrand } from "@/context/BrandContext";
import { EnquiryAuthGate } from "@/components/EnquiryAuthGate";

export function QuoteDrawer() {
  const {
    user,
    quoteItems,
    isQuoteDrawerOpen,
    setQuoteDrawerOpen,
    updateQuoteQuantity,
    removeFromQuote,
    clearQuote,
    addEnquiry,
  } = useBrand();

  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [aircraftType, setAircraftType] = useState("");
  const [notes, setNotes] = useState("");
  const [isAog, setIsAog] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  useEffect(() => {
    if (!isQuoteDrawerOpen || !user) return;
    setName((prev) => prev || user.name || "");
    setCompany((prev) => prev || user.company || "");
    setEmail((prev) => prev || user.email || "");
    setPhone((prev) => prev || user.phone || "");
  }, [isQuoteDrawerOpen, user]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setQuoteDrawerOpen(false);
    };
    if (isQuoteDrawerOpen) {
      window.addEventListener("keydown", onKeyDown);
      document.body.style.overflow = "hidden";
    }
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      document.body.style.overflow = "";
    };
  }, [isQuoteDrawerOpen, setQuoteDrawerOpen]);

  if (!isQuoteDrawerOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError("");

    const summaryList =
      quoteItems.length > 0
        ? quoteItems
            .map(
              (item) =>
                `${item.product.sku} — ${item.product.name} (Qty: ${item.quantity})`
            )
            .join(" | ")
        : "General Aircraft Parts Enquiry";

    const totalQty =
      quoteItems.length > 0
        ? `${quoteItems.reduce((sum, i) => sum + i.quantity, 0)} units across ${quoteItems.length} SKU(s)`
        : "TBD";

    const fullMessage = [
      isAog ? "[PRIORITY: AOG URGENT]" : "[Standard RFQ]",
      aircraftType ? `Aircraft / Fleet: ${aircraftType}` : "",
      `Items: ${summaryList}`,
      notes ? `Notes: ${notes}` : "",
    ]
      .filter(Boolean)
      .join("\n");

    try {
      const created = await addEnquiry({
        name,
        company,
        email,
        phone,
        productId: quoteItems[0]?.product.id,
        productName:
          quoteItems.length === 1
            ? quoteItems[0].product.name
            : quoteItems.length > 1
              ? `Multi-Part Quote (${quoteItems.length} Parts)`
              : "General Parts Enquiry",
        quantity: totalQty,
        message: fullMessage,
      });

      setSubmittedId(created.id);
      clearQuote();
      setName("");
      setCompany("");
      setEmail("");
      setPhone("");
      setAircraftType("");
      setNotes("");
      setIsAog(false);
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : "Could not send your enquiry.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  const leadItem = quoteItems[0];

  return (
    <div className="fixed inset-0 z-[70] flex items-end sm:items-center justify-center p-0 sm:p-4 lg:p-6">
      {/* Frosted backdrop */}
      <div
        onClick={() => setQuoteDrawerOpen(false)}
        className="fixed inset-0 bg-slate-900/40 backdrop-blur-[3px] transition-opacity"
      />

      {/* Wide Responsive Split Modal */}
      <aside className="relative z-10 flex w-full max-w-[940px] max-h-[94dvh] sm:max-h-[90vh] flex-col overflow-hidden rounded-t-2xl sm:rounded-2xl border border-gray-200 bg-white shadow-2xl animate-nexolite-reveal">
        {/* Top Modal Header */}
        <div className="flex items-center justify-between border-b border-gray-200 px-4 sm:px-6 py-3.5 sm:py-4 shrink-0 bg-white">
          <div className="flex items-center gap-2.5">
            <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#FFF6EC] text-[#EA580C]">
              <ClipboardList className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-semibold text-gray-900">
                Quote Enquiry Basket
              </h2>
              <p className="text-[11px] sm:text-xs text-gray-500">
                {quoteItems.length}{" "}
                {quoteItems.length === 1 ? "part selected" : "parts selected"}
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setQuoteDrawerOpen(false)}
            aria-label="Close quote basket"
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-gray-200 bg-white text-gray-600 hover:bg-gray-50 hover:text-gray-900 transition-colors cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Scrollable Content Body */}
        <div className="flex-1 overflow-y-auto">
          {submittedId ? (
            <div className="p-6 sm:p-10">
              <div className="max-w-md mx-auto rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6 sm:p-8 text-center space-y-3">
                <CheckCircle2 className="h-11 w-11 text-emerald-600 mx-auto" />
                <h3 className="text-lg font-semibold text-gray-900">
                  Enquiry Sent Successfully
                </h3>
                <p className="text-xs font-mono font-semibold text-emerald-700">
                  Reference ID: {submittedId}
                </p>
                <p className="text-sm text-gray-600 leading-relaxed">
                  Our NEXOLITE aviation sales team has received your part list
                  and will reply shortly with formal pricing, FAA 8130-3 / EASA
                  Form 1 availability, and dispatch timing.
                </p>
                <div className="pt-2 flex justify-center">
                  <button
                    type="button"
                    onClick={() => {
                      setSubmittedId(null);
                      setQuoteDrawerOpen(false);
                    }}
                    className="rounded-lg bg-[#EA580C] px-5 py-2.5 text-xs font-semibold text-white hover:bg-[#C2410C] transition-colors cursor-pointer"
                  >
                    Continue Browsing Parts
                  </button>
                </div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-12 md:min-h-[520px]">
              {/* LEFT SIDE: Prominent Product Image & Selected Parts */}
              <div className="md:col-span-5 bg-[#F4F5F7]/70 border-b md:border-b-0 md:border-r border-gray-200 p-4 sm:p-6 flex flex-col justify-between gap-4">
                {quoteItems.length === 0 ? (
                  <div className="flex flex-col justify-between h-full gap-3.5">
                    <div className="h-44 sm:h-52 md:h-auto md:flex-1 w-full overflow-hidden rounded-xl border border-gray-200 bg-[#FAF7F2]">
                      <img
                        src="/images/promo-aog-engineer.jpg"
                        alt="NEXOLITE Aviation Parts Desk"
                        className="h-full w-full object-contain md:object-cover md:object-top"
                      />
                    </div>
                    <div className="rounded-xl border border-dashed border-gray-300 bg-white p-4 text-center">
                      <p className="text-sm font-medium text-gray-900">
                        Your quote basket is empty
                      </p>
                      <p className="mt-1 text-xs text-gray-500">
                        Browse parts or submit a custom Part Number enquiry
                        using the form.
                      </p>
                      <Link
                        href="/products"
                        onClick={() => setQuoteDrawerOpen(false)}
                        className="mt-3 inline-flex items-center rounded-lg border border-gray-300 bg-white px-3.5 py-2 text-xs font-medium text-gray-700 hover:border-[#EA580C] hover:text-[#EA580C] transition-colors"
                      >
                        Browse Parts Catalog
                      </Link>
                    </div>
                  </div>
                ) : quoteItems.length === 1 && leadItem ? (
                  /* Single Selected Product: Full-size visual showcase matching form height */
                  <div className="flex flex-col h-full justify-between gap-3.5">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-gray-500">
                        Selected Part
                      </span>
                      <button
                        type="button"
                        onClick={clearQuote}
                        className="text-xs font-medium text-gray-500 hover:text-red-600 transition-colors cursor-pointer"
                      >
                        Clear
                      </button>
                    </div>

                    <div className="h-44 sm:h-52 md:h-auto md:flex-1 md:min-h-[210px] w-full overflow-hidden rounded-xl border border-gray-200 bg-white shadow-xs p-2 flex items-center justify-center">
                      <img
                        src={leadItem.product.image}
                        alt={leadItem.product.name}
                        className="max-h-full max-w-full object-contain rounded-lg"
                      />
                    </div>

                    <div className="rounded-xl border border-gray-200 bg-white p-4 space-y-3">
                      <div>
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-mono text-[11px] font-semibold text-[#EA580C]">
                            {leadItem.product.sku}
                          </span>
                          <span className="text-[11px] font-medium text-gray-500">
                            {leadItem.product.category}
                          </span>
                        </div>
                        <Link
                          href={`/products/${leadItem.product.id}`}
                          onClick={() => setQuoteDrawerOpen(false)}
                          className="mt-1 block text-sm sm:text-base font-semibold text-gray-900 hover:text-[#EA580C] transition-colors"
                        >
                          {leadItem.product.name}
                        </Link>
                        <p className="mt-0.5 text-xs font-medium text-gray-500">
                          {leadItem.product.priceRange}
                        </p>
                      </div>

                      <div className="pt-2.5 border-t border-gray-100 flex items-center justify-between">
                        <div className="inline-flex items-center rounded-lg border border-gray-200 bg-white">
                          <button
                            type="button"
                            onClick={() =>
                              updateQuoteQuantity(
                                leadItem.product.id,
                                leadItem.quantity - 1
                              )
                            }
                            aria-label="Decrease quantity"
                            className="px-2.5 py-1.5 text-gray-600 hover:bg-gray-50 cursor-pointer"
                          >
                            <Minus className="h-3.5 w-3.5" />
                          </button>
                          <span className="px-3 text-xs font-semibold text-gray-900">
                            {leadItem.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() =>
                              updateQuoteQuantity(
                                leadItem.product.id,
                                leadItem.quantity + 1
                              )
                            }
                            aria-label="Increase quantity"
                            className="px-2.5 py-1.5 text-gray-600 hover:bg-gray-50 cursor-pointer"
                          >
                            <Plus className="h-3.5 w-3.5" />
                          </button>
                        </div>

                        <button
                          type="button"
                          onClick={() => removeFromQuote(leadItem.product.id)}
                          className="inline-flex items-center gap-1 text-xs font-medium text-gray-400 hover:text-red-600 cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                ) : (
                  /* Multiple Selected Products */
                  <div className="flex flex-col h-full gap-3">
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-gray-500">
                        Selected Aircraft Parts ({quoteItems.length})
                      </span>
                      <button
                        type="button"
                        onClick={clearQuote}
                        className="text-xs font-medium text-gray-500 hover:text-red-600 transition-colors cursor-pointer"
                      >
                        Clear all
                      </button>
                    </div>

                    {leadItem && (
                      <div className="h-36 sm:h-40 w-full overflow-hidden rounded-xl border border-gray-200 bg-white p-2 flex items-center justify-center shrink-0">
                        <img
                          src={leadItem.product.image}
                          alt={leadItem.product.name}
                          className="max-h-full max-w-full object-contain rounded-lg"
                        />
                      </div>
                    )}

                    <div className="divide-y divide-gray-100 rounded-xl border border-gray-200 bg-white overflow-y-auto max-h-[260px] md:max-h-none md:flex-1">
                      {quoteItems.map(({ product, quantity }) => (
                        <div
                          key={product.id}
                          className="flex items-center gap-3 p-3"
                        >
                          <img
                            src={product.image}
                            alt={product.name}
                            className="h-14 w-14 rounded-lg object-cover border border-gray-100 bg-gray-50 shrink-0"
                          />
                          <div className="min-w-0 flex-1">
                            <p className="font-mono text-[10.5px] font-semibold text-[#EA580C]">
                              {product.sku}
                            </p>
                            <Link
                              href={`/products/${product.id}`}
                              onClick={() => setQuoteDrawerOpen(false)}
                              className="block truncate text-xs sm:text-sm font-medium text-gray-900 hover:text-[#EA580C]"
                            >
                              {product.name}
                            </Link>
                            <p className="text-[11px] text-gray-500">
                              {product.priceRange}
                            </p>
                          </div>
                          <div className="flex flex-col items-end gap-1">
                            <div className="inline-flex items-center rounded-lg border border-gray-200 bg-white">
                              <button
                                type="button"
                                onClick={() =>
                                  updateQuoteQuantity(product.id, quantity - 1)
                                }
                                aria-label="Decrease quantity"
                                className="px-2 py-1 text-gray-600 hover:bg-gray-50 cursor-pointer"
                              >
                                <Minus className="h-3 w-3" />
                              </button>
                              <span className="px-2 text-xs font-semibold text-gray-900">
                                {quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() =>
                                  updateQuoteQuantity(product.id, quantity + 1)
                                }
                                aria-label="Increase quantity"
                                className="px-2 py-1 text-gray-600 hover:bg-gray-50 cursor-pointer"
                              >
                                <Plus className="h-3 w-3" />
                              </button>
                            </div>
                            <button
                              type="button"
                              onClick={() => removeFromQuote(product.id)}
                              className="inline-flex items-center gap-1 text-[11px] text-gray-400 hover:text-red-600 cursor-pointer"
                            >
                              <Trash2 className="h-3 w-3" />
                              Remove
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* RIGHT SIDE: Buyer & Dispatch Details Form */}
              <div className="md:col-span-7 flex flex-col justify-between p-4 sm:p-6">
                <EnquiryAuthGate
                  onAuthNavigate={() => setQuoteDrawerOpen(false)}
                >
                <form
                  id="quote-drawer-form"
                  onSubmit={handleSubmit}
                  className="space-y-3.5"
                >
                  {submitError ? (
                    <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
                      {submitError}
                    </p>
                  ) : null}
                  <div>
                    <h3 className="text-sm sm:text-base font-semibold text-gray-900">
                      Buyer &amp; Dispatch Details
                    </h3>
                    <p className="text-xs text-gray-500 mt-0.5">
                      Complete your contact info for formal B2B pricing &amp;
                      trace documentation.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="e.g. Rajesh Verma"
                        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:border-[#EA580C] focus:outline-none focus:ring-2 focus:ring-[#EA580C]/15"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        Airline / MRO Company *
                      </label>
                      <input
                        type="text"
                        required
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="e.g. Air India MRO"
                        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:border-[#EA580C] focus:outline-none focus:ring-2 focus:ring-[#EA580C]/15"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        Work Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="procurement@airline.com"
                        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:border-[#EA580C] focus:outline-none focus:ring-2 focus:ring-[#EA580C]/15"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-gray-700 mb-1">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 98..."
                        className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:border-[#EA580C] focus:outline-none focus:ring-2 focus:ring-[#EA580C]/15"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      Aircraft Model / Engine Type (Optional)
                    </label>
                    <input
                      type="text"
                      value={aircraftType}
                      onChange={(e) => setAircraftType(e.target.value)}
                      placeholder="e.g. Airbus A320neo / CFM56-5B / Boeing 737 NG"
                      className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:border-[#EA580C] focus:outline-none focus:ring-2 focus:ring-[#EA580C]/15"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-gray-700 mb-1">
                      Additional Part Numbers or Delivery Notes
                    </label>
                    <textarea
                      rows={3}
                      value={notes}
                      onChange={(e) => setNotes(e.target.value)}
                      placeholder="Required cert (FAA 8130-3 / EASA Form 1), delivery airport, or additional P/Ns..."
                      className="w-full rounded-lg border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:border-[#EA580C] focus:outline-none focus:ring-2 focus:ring-[#EA580C]/15"
                    />
                  </div>

                  <label className="flex items-center gap-2.5 rounded-lg border border-orange-200 bg-orange-50/70 px-3.5 py-2.5 cursor-pointer">
                    <input
                      type="checkbox"
                      checked={isAog}
                      onChange={(e) => setIsAog(e.target.checked)}
                      className="h-4 w-4 rounded border-orange-300 text-[#EA580C] focus:ring-[#EA580C]"
                    />
                    <span className="text-xs font-medium text-gray-900">
                      Mark as{" "}
                      <span className="text-[#EA580C] font-semibold">
                        AOG Urgent
                      </span>{" "}
                      (Priority 24/7 air-freight dispatch)
                    </span>
                  </label>

                  <div className="pt-2">
                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] disabled:opacity-60 px-5 py-3 text-sm font-semibold text-white shadow-xs transition-colors cursor-pointer"
                    >
                      <Send className="h-4 w-4" />
                      <span>
                        {submitting
                          ? "Submitting Enquiry..."
                          : quoteItems.length > 0
                            ? `Submit Quote Request (${quoteItems.length} ${
                                quoteItems.length === 1 ? "Part" : "Parts"
                              })`
                            : "Submit Parts Enquiry"}
                      </span>
                    </button>
                    <p className="mt-2 text-center text-[11px] text-gray-500">
                      No online payment required &mdash; formal commercial quote
                      sent to your email.
                    </p>
                  </div>
                </form>
                </EnquiryAuthGate>
              </div>
            </div>
          )}
        </div>
      </aside>
    </div>
  );
}
