"use client";

import React, { useState } from "react";
import {
  ArrowRight,
  CheckCircle2,
  ChevronDown,
  Clock,
  FileCheck2,
  Globe2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Plane,
  Send,
  ShieldCheck,
} from "lucide-react";
import { useBrand } from "@/context/BrandContext";
import { EnquiryAuthGate } from "@/components/EnquiryAuthGate";
import { Reveal } from "@/components/Reveal";

const ENQUIRY_TYPES = [
  { id: "Standard RFQ", label: "Standard RFQ" },
  { id: "AOG Urgent", label: "AOG Urgent" },
  { id: "Fleet Contract", label: "Fleet / MRO Bulk" },
] as const;

const CONTACT_FAQS = [
  {
    q: "How fast do you respond to AOG & urgent part requests?",
    a: "Urgent AOG enquiries submitted via our priority toggle, phone, or WhatsApp desk are reviewed immediately by our duty team, with availability and dispatch options shared within hours.",
  },
  {
    q: "What traceability documentation is included with shipments?",
    a: "Depending on part condition (NE, OH, SV), shipments include FAA 8130-3, EASA Form 1, OEM Certificate of Conformance (CoC), or back-to-birth trace logs.",
  },
  {
    q: "Can we submit a multi-line Bill of Materials (BOM)?",
    a: "Yes. Paste your part numbers, quantities, and target aircraft platform in the RFQ form or email our sales desk directly for a consolidated line-item quotation.",
  },
  {
    q: "Where do you dispatch orders from?",
    a: "Orders are picked, inspected, and packed to ATA Spec 300 / ESD standards from our Sonipat Aviation Parts Division and New Delhi hubs for domestic and international delivery.",
  },
];

export default function ContactPage() {
  const { brand, addEnquiry } = useBrand();

  const [enquiryType, setEnquiryType] = useState<string>("Standard RFQ");
  const [partNumbers, setPartNumbers] = useState("");
  const [quantity, setQuantity] = useState("");
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submittedId, setSubmittedId] = useState<string | null>(null);
  const [openFaq, setOpenFaq] = useState<number | null>(0);

  const rawDigits = brand.whatsapp.replace(/[^0-9]/g, "");
  const whatsappDigits =
    rawDigits.length === 10 ? `91${rawDigits}` : rawDigits;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError("");
    try {
      const created = await addEnquiry({
        name,
        company,
        email,
        phone,
        productName: partNumbers
          ? `[${enquiryType}] ${partNumbers}`
          : `${enquiryType} — Parts RFQ`,
        quantity: quantity || "Per Enquiry",
        message,
      });
      setSubmittedId(created.id);
      setPartNumbers("");
      setQuantity("");
      setName("");
      setCompany("");
      setEmail("");
      setPhone("");
      setMessage("");
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : "Could not send your enquiry.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white text-[#111317] overflow-x-clip">
      {/* 1. ARCHITECTURAL HEADER */}
      <section className="bg-[#F4F5F7] border-b border-black/[0.06]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 py-14 lg:py-18">
          <div className="max-w-3xl space-y-5">
            <div className="animate-hero-line-1 inline-flex items-center gap-2 rounded-full bg-white border border-black/[0.08] px-3.5 py-1.5 shadow-xs">
              <span className="h-2 w-2 rounded-full bg-[#EA580C] animate-pulse-orange" />
              <span className="font-tech text-[10.5px] uppercase tracking-[0.18em] text-[#4E535E]">
                24/7 AOG Desk &amp; Commercial RFQ
              </span>
            </div>

            <h1 className="animate-hero-line-1 font-display text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#111317] leading-[1.08]">
              Direct Line to Certified{" "}
              <span className="text-[#EA580C]">Aerospace Supply.</span>
            </h1>

            <p className="animate-hero-line-2 text-base sm:text-lg text-[#4E535E] leading-relaxed max-w-2xl">
              Submit part numbers for rapid pricing, verify FAA 8130-3 / EASA
              Form 1 tag availability, or escalate an urgent AOG requirement
              directly to our {brand.companyName} team.
            </p>

            <div className="animate-hero-line-2 pt-2 flex flex-wrap gap-2.5">
              {[
                "Rapid AOG Turnaround",
                "FAA 8130-3 & EASA Form 1 Trace",
                "Direct WhatsApp & Phone Desk",
              ].map((badge) => (
                <span
                  key={badge}
                  className="inline-flex items-center gap-1.5 rounded-lg bg-white border border-black/[0.07] px-3 py-1.5 text-xs font-medium text-[#111317]"
                >
                  <CheckCircle2 className="h-3.5 w-3.5 text-[#EA580C]" />
                  {badge}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. MAIN CONTACT CHANNELS + RFQ FORM */}
      <section className="py-12 lg:py-18 bg-white border-b border-black/[0.06]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Left: Contact Channels & Addresses */}
            <div className="lg:col-span-5 space-y-5">
              <Reveal direction="left" className="space-y-3.5">
                <a
                  href={`tel:${brand.contactPhone}`}
                  className="group flex items-center justify-between rounded-2xl border border-black/[0.07] bg-[#F4F5F7]/60 p-5 hover:bg-white hover:border-[#EA580C]/50 hover:shadow-md transition-all duration-300"
                >
                  <div className="flex items-center gap-4">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#111317] text-white group-hover:bg-[#EA580C] transition-colors">
                      <Phone className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-tech text-[10px] uppercase tracking-[0.16em] text-[#7C828E]">
                        Direct Phone / AOG Line
                      </p>
                      <p className="mt-0.5 text-base font-semibold text-[#111317]">
                        {brand.contactPhone}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-[#7C828E] group-hover:text-[#EA580C] group-hover:translate-x-1 transition-all" />
                </a>

                <a
                  href={`https://wa.me/${whatsappDigits}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group flex items-center justify-between rounded-2xl border border-black/[0.07] bg-[#F4F5F7]/60 p-5 hover:bg-white hover:border-[#EA580C]/50 hover:shadow-md transition-all duration-300"
                >
                  <div className="flex items-center gap-4">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#111317] text-white group-hover:bg-[#EA580C] transition-colors">
                      <MessageCircle className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-tech text-[10px] uppercase tracking-[0.16em] text-[#7C828E]">
                        WhatsApp Quick Desk &bull;{" "}
                        {brand.contactPerson || "Rajeev Kumar"}
                      </p>
                      <p className="mt-0.5 text-base font-semibold text-[#111317]">
                        {brand.whatsapp}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-[#7C828E] group-hover:text-[#EA580C] group-hover:translate-x-1 transition-all" />
                </a>

                <a
                  href={`mailto:${brand.contactEmail}`}
                  className="group flex items-center justify-between rounded-2xl border border-black/[0.07] bg-[#F4F5F7]/60 p-5 hover:bg-white hover:border-[#EA580C]/50 hover:shadow-md transition-all duration-300"
                >
                  <div className="flex items-center gap-4">
                    <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#111317] text-white group-hover:bg-[#EA580C] transition-colors">
                      <Mail className="h-5 w-5" />
                    </div>
                    <div>
                      <p className="font-tech text-[10px] uppercase tracking-[0.16em] text-[#7C828E]">
                        Commercial RFQ Email
                      </p>
                      <p className="mt-0.5 text-base font-semibold text-[#111317]">
                        {brand.contactEmail}
                      </p>
                    </div>
                  </div>
                  <ArrowRight className="h-4 w-4 text-[#7C828E] group-hover:text-[#EA580C] group-hover:translate-x-1 transition-all" />
                </a>
              </Reveal>

              <Reveal direction="left" delayMs={120}>
                <div className="rounded-2xl border border-black/[0.07] bg-[#111317] text-white p-6 space-y-5">
                  <div className="flex items-center justify-between border-b border-white/10 pb-4">
                    <div>
                      <p className="font-tech text-[10px] uppercase tracking-[0.16em] text-white/60">
                        Corporate Entity
                      </p>
                      <p className="mt-0.5 text-sm font-semibold text-white">
                        {brand.companyName}
                      </p>
                    </div>
                    <Plane className="h-5 w-5 text-[#EA580C] shrink-0" />
                  </div>

                  <div className="flex items-start gap-3 text-xs sm:text-sm">
                    <MapPin className="h-4 w-4 text-[#EA580C] shrink-0 mt-1" />
                    <div>
                      <p className="font-tech text-[10px] uppercase tracking-[0.14em] text-white/60">
                        Parts Division
                      </p>
                      <p className="mt-0.5 text-white/90 leading-relaxed">
                        {brand.address}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3 text-xs sm:text-sm">
                    <MapPin className="h-4 w-4 text-[#EA580C] shrink-0 mt-1" />
                    <div>
                      <p className="font-tech text-[10px] uppercase tracking-[0.14em] text-white/60">
                        Registered Office
                      </p>
                      <p className="mt-0.5 text-white/90 leading-relaxed">
                        {brand.registeredAddress}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 pt-3 border-t border-white/10 text-xs text-white/80">
                    <Clock className="h-4 w-4 text-[#EA580C] shrink-0" />
                    <span>
                      Mon – Sat: 8:00 AM – 8:00 PM IST &bull; 24/7 AOG Priority
                    </span>
                  </div>
                </div>
              </Reveal>
            </div>

            {/* Right: Interactive RFQ Form */}
            <div className="lg:col-span-7">
              <Reveal direction="right" delayMs={80}>
                <div className="rounded-2xl border border-black/[0.08] bg-white p-6 sm:p-8 shadow-lg shadow-black/[0.03]">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-black/[0.06]">
                    <div>
                      <p className="font-tech text-[10.5px] uppercase tracking-[0.18em] text-[#EA580C]">
                        Submit Request
                      </p>
                      <h2 className="mt-1 font-display text-2xl font-semibold text-[#111317]">
                        Parts RFQ &amp; General Enquiry
                      </h2>
                    </div>

                    {/* Enquiry Priority Selector */}
                    <div className="inline-flex rounded-xl bg-[#F4F5F7] p-1 border border-black/[0.06]">
                      {ENQUIRY_TYPES.map((type) => {
                        const active = enquiryType === type.id;
                        return (
                          <button
                            key={type.id}
                            type="button"
                            onClick={() => setEnquiryType(type.id)}
                            className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                              active
                                ? "bg-[#111317] text-white shadow-xs"
                                : "text-[#4E535E] hover:text-[#111317]"
                            }`}
                          >
                            {type.label}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  {submittedId ? (
                    <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50/70 p-6 sm:p-8 animate-nexolite-reveal">
                      <div className="flex items-center gap-2.5 text-base font-semibold text-[#111317]">
                        <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                        <span>RFQ Logged Successfully ({submittedId})</span>
                      </div>
                      <p className="mt-2 text-sm text-[#4E535E] leading-relaxed">
                        Your {enquiryType} request has been assigned to our
                        commercial desk. Expect availability and pricing shortly.
                      </p>
                      <button
                        type="button"
                        onClick={() => setSubmittedId(null)}
                        className="mt-5 inline-flex items-center gap-1.5 rounded-lg bg-[#111317] px-4 py-2 text-xs font-semibold text-white hover:bg-[#EA580C] transition-colors cursor-pointer"
                      >
                        Send Another Enquiry
                      </button>
                    </div>
                  ) : (
                    <EnquiryAuthGate>
                    <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                      {submitError ? (
                        <p role="alert" className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
                          {submitError}
                        </p>
                      ) : null}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-medium text-[#4E535E] mb-1.5">
                            Full Name *
                          </label>
                          <input
                            type="text"
                            required
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Capt. / Eng. Name"
                            className="w-full rounded-xl border border-black/[0.1] bg-[#F4F5F7]/60 px-3.5 py-2.5 text-sm text-[#111317] focus:bg-white focus:border-[#EA580C] focus:outline-none transition-colors"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-[#4E535E] mb-1.5">
                            Airline / MRO / Company *
                          </label>
                          <input
                            type="text"
                            required
                            value={company}
                            onChange={(e) => setCompany(e.target.value)}
                            placeholder="Organization Name"
                            className="w-full rounded-xl border border-black/[0.1] bg-[#F4F5F7]/60 px-3.5 py-2.5 text-sm text-[#111317] focus:bg-white focus:border-[#EA580C] focus:outline-none transition-colors"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-medium text-[#4E535E] mb-1.5">
                            Work Email *
                          </label>
                          <input
                            type="email"
                            required
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="procurement@airline.com"
                            className="w-full rounded-xl border border-black/[0.1] bg-[#F4F5F7]/60 px-3.5 py-2.5 text-sm text-[#111317] focus:bg-white focus:border-[#EA580C] focus:outline-none transition-colors"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-[#4E535E] mb-1.5">
                            Phone / WhatsApp
                          </label>
                          <input
                            type="tel"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="+91 92204 42292"
                            className="w-full rounded-xl border border-black/[0.1] bg-[#F4F5F7]/60 px-3.5 py-2.5 text-sm text-[#111317] focus:bg-white focus:border-[#EA580C] focus:outline-none transition-colors"
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="block text-xs font-medium text-[#4E535E] mb-1.5">
                            Part Number(s) / Aircraft Platform
                          </label>
                          <input
                            type="text"
                            value={partNumbers}
                            onChange={(e) => setPartNumbers(e.target.value)}
                            placeholder="e.g. A320 / 737NG / P/N"
                            className="w-full rounded-xl border border-black/[0.1] bg-[#F4F5F7]/60 px-3.5 py-2.5 text-sm text-[#111317] focus:bg-white focus:border-[#EA580C] focus:outline-none transition-colors"
                          />
                        </div>
                        <div>
                          <label className="block text-xs font-medium text-[#4E535E] mb-1.5">
                            Estimated Quantity
                          </label>
                          <input
                            type="text"
                            value={quantity}
                            onChange={(e) => setQuantity(e.target.value)}
                            placeholder="e.g. 4 units / 20 kits"
                            className="w-full rounded-xl border border-black/[0.1] bg-[#F4F5F7]/60 px-3.5 py-2.5 text-sm text-[#111317] focus:bg-white focus:border-[#EA580C] focus:outline-none transition-colors"
                          />
                        </div>
                      </div>

                      <div>
                        <label className="block text-xs font-medium text-[#4E535E] mb-1.5">
                          Technical Notes &amp; Delivery Timeline *
                        </label>
                        <textarea
                          rows={4}
                          required
                          value={message}
                          onChange={(e) => setMessage(e.target.value)}
                          placeholder="Required condition (NE / OH / SV), release tag requirement (8130-3 / Form 1), and destination..."
                          className="w-full rounded-xl border border-black/[0.1] bg-[#F4F5F7]/60 px-3.5 py-2.5 text-sm text-[#111317] focus:bg-white focus:border-[#EA580C] focus:outline-none transition-colors"
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={submitting}
                        className="group inline-flex items-center justify-center gap-2 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] px-7 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5 active:translate-y-0 disabled:opacity-60 cursor-pointer"
                      >
                        <Send className="h-4 w-4" />
                        <span>
                          {submitting ? "Submitting RFQ..." : "Send Enquiry"}
                        </span>
                      </button>
                    </form>
                    </EnquiryAuthGate>
                  )}
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 3. SUPPORTING DESK HIGHLIGHTS */}
      <section className="py-12 lg:py-16 bg-[#F4F5F7]/60 border-b border-black/[0.06]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                icon: ShieldCheck,
                bg: "bg-[#FFF6EC]",
                title: "Verified Tag & Trace",
                desc: "Every quotation clearly confirms condition codes and FAA 8130-3 / EASA Form 1 availability upfront.",
              },
              {
                icon: FileCheck2,
                bg: "bg-[#ECFDF3]",
                title: "Fast BOM Quoting",
                desc: "Send multi-line procurement lists for consolidated pricing and scheduled dispatch planning.",
              },
              {
                icon: Globe2,
                bg: "bg-[#EFF6FF]",
                title: "Global Courier Ready",
                desc: "ATA Spec 300 and ESD-safe packing from our Sonipat & New Delhi warehouses to your hangar.",
              },
            ].map((item, idx) => (
              <Reveal key={item.title} delayMs={idx * 80}>
                <div
                  className={`rounded-2xl border border-black/[0.06] ${item.bg} p-6 h-full hover:-translate-y-1 hover:shadow-md transition-all duration-300`}
                >
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white border border-black/[0.06] text-[#EA580C] mb-4">
                    <item.icon className="h-5 w-5" />
                  </div>
                  <h3 className="text-base font-semibold text-[#111317]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm text-[#4E535E] leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. FAQ SECTION */}
      <section className="py-16 lg:py-20 bg-white">
        <div className="max-w-[900px] mx-auto px-4 sm:px-6 lg:px-10">
          <Reveal>
            <div className="text-center mb-8">
              <p className="font-tech text-[11px] uppercase tracking-[0.2em] text-[#EA580C]">
                Common Questions
              </p>
              <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[#111317]">
                Procurement &amp; Dispatch FAQs
              </h2>
            </div>

            <div className="space-y-3">
                {CONTACT_FAQS.map((faq, idx) => {
                  const isOpen = openFaq === idx;
                  return (
                    <div
                      key={faq.q}
                      className="rounded-xl border border-black/[0.08] bg-[#F4F5F7]/40 overflow-hidden transition-colors hover:border-black/[0.16]"
                    >
                      <button
                        type="button"
                        onClick={() => setOpenFaq(isOpen ? null : idx)}
                        className="w-full flex items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
                      >
                        <span className="text-sm font-semibold text-[#111317]">
                          {faq.q}
                        </span>
                        <ChevronDown
                          className={`h-4 w-4 text-[#7C828E] shrink-0 transition-transform duration-300 ${
                            isOpen ? "rotate-180 text-[#EA580C]" : ""
                          }`}
                        />
                      </button>
                      <div
                        className={`grid transition-all duration-300 ease-out ${
                          isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                        }`}
                      >
                        <div className="overflow-hidden">
                          <p className="px-5 pb-4 text-sm text-[#4E535E] leading-relaxed">
                            {faq.a}
                          </p>
                        </div>
                      </div>
                    </div>
                  );
                })}
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
