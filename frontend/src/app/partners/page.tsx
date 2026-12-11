"use client";

import React, { useEffect, useRef, useState } from "react";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  Handshake,
  Mail,
  MapPin,
  Phone,
  Send,
  ShieldCheck,
  Store,
  User,
} from "lucide-react";
import { useBrand } from "@/context/BrandContext";

type PartnerType = "Distributorship" | "Dealership";

interface RegisteredPartner {
  id: string;
  name: string;
  partnerType: PartnerType;
  address?: string;
  mobile?: string;
  createdAt: string;
}

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:4000";

export default function PartnersPage() {
  const { brand } = useBrand();
  const formRef = useRef<HTMLDivElement | null>(null);
  const nameInputRef = useRef<HTMLInputElement | null>(null);

  const [registeredPartners, setRegisteredPartners] = useState<
    RegisteredPartner[]
  >([]);

  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [mobile, setMobile] = useState("");
  const [email, setEmail] = useState("");
  const [notes, setNotes] = useState("");
  const [partnerType, setPartnerType] =
    useState<PartnerType>("Distributorship");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");
  const [submitted, setSubmitted] = useState<{
    id: string;
    partnerType: PartnerType;
  } | null>(null);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const t = params.get("type");
    if (t === "Distributorship" || t === "Dealership") {
      setPartnerType(t);
    }

    fetch(`${API_URL}/api/registered-partners`)
      .then((res) => (res.ok ? res.json() : []))
      .then((data) => {
        if (Array.isArray(data)) {
          setRegisteredPartners(data as RegisteredPartner[]);
        }
      })
      .catch(() => {});
  }, []);

  const selectAndFocusForm = (type: PartnerType) => {
    setPartnerType(type);
    setSubmitted(null);
    setError("");
    formRef.current?.scrollIntoView({ behavior: "smooth", block: "center" });
    setTimeout(() => {
      nameInputRef.current?.focus();
    }, 350);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!name.trim() || !address.trim() || !mobile.trim()) {
      setError("Please enter your name, mobile number, and address.");
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch(`${API_URL}/api/partners/apply`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          address: address.trim(),
          mobile: mobile.trim(),
          partnerType,
          email: email.trim(),
          notes: notes.trim(),
        }),
      });
      const data = (await res.json().catch(() => ({}))) as {
        id?: string;
        partnerType?: PartnerType;
        error?: string;
      };
      if (!res.ok) {
        throw new Error(data.error || "Unable to submit partnership form.");
      }

      setSubmitted({
        id: data.id || "Submitted",
        partnerType: data.partnerType || partnerType,
      });
      setName("");
      setAddress("");
      setMobile("");
      setEmail("");
      setNotes("");
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Could not submit your application. Please try again.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-[#F4F5F7] text-[#111317] overflow-x-clip">
      {/* Split Onboarding Card + Application Form */}
      <section
        id="apply-partnership"
        ref={formRef}
        className="py-10 sm:py-14 lg:py-16 border-b border-black/[0.06]"
      >
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 rounded-3xl overflow-hidden border border-black/[0.08] bg-white shadow-xl shadow-black/[0.04]">
            {/* Left Dark Info Panel */}
            <div className="lg:col-span-5 bg-[#111317] text-white p-7 sm:p-10 flex flex-col justify-between gap-8">
              <div className="space-y-6">
                <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1">
                  <Handshake className="h-3.5 w-3.5 text-[#EA580C]" />
                  <span className="font-tech text-[10px] uppercase tracking-[0.18em] text-[#E2E5EC]">
                    NEXOLITE Partner Network
                  </span>
                </div>

                <div className="space-y-2.5">
                  <h1 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.02em] leading-tight">
                    Apply for NEXOLITE Partnership
                  </h1>
                  <p className="text-sm text-[#9CA3AF] leading-relaxed">
                    Every application submitted here goes directly to our
                    official admin email for fast territory review and
                    onboarding.
                  </p>
                </div>

                <div className="space-y-4 pt-2">
                  {[
                    {
                      step: "01",
                      title: "Select Type & Enter Details",
                      desc: "Choose Distributorship or Dealership and provide your name, mobile number, and address.",
                    },
                    {
                      step: "02",
                      title: "Sent Straight to Admin Mail",
                      desc: `Dispatched instantly to ${brand.contactEmail} for immediate review.`,
                    },
                    {
                      step: "03",
                      title: "Onboarding & Territory Setup",
                      desc: "Our partner desk connects with you on pricing, catalog & stock.",
                    },
                  ].map((item) => (
                    <div key={item.step} className="flex items-start gap-3">
                      <span className="font-mono text-xs font-bold text-[#EA580C] bg-white/5 border border-white/10 rounded-lg px-2 py-1 shrink-0">
                        {item.step}
                      </span>
                      <div>
                        <p className="text-sm font-semibold text-white">
                          {item.title}
                        </p>
                        <p className="text-xs text-[#9CA3AF] mt-0.5 leading-relaxed">
                          {item.desc}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-6 border-t border-white/10 text-xs text-[#9CA3AF] space-y-2">
                <div className="flex items-center gap-2 text-white font-semibold">
                  <ShieldCheck className="h-4 w-4 text-[#EA580C]" />
                  <span>{brand.companyName}</span>
                </div>
                <p className="flex items-center gap-2">
                  <Mail className="h-3.5 w-3.5 text-[#EA580C]" />
                  <span>{brand.contactEmail}</span>
                </p>
                <p className="flex items-center gap-2">
                  <Phone className="h-3.5 w-3.5 text-[#EA580C]" />
                  <span>{brand.contactPhone}</span>
                </p>
              </div>
            </div>

            {/* Right Clean Form */}
            <div className="lg:col-span-7 p-6 sm:p-10 lg:p-11">
              {submitted ? (
                <div className="h-full flex flex-col items-center justify-center text-center py-8 space-y-5">
                  <div className="inline-flex h-14 w-14 items-center justify-center rounded-full bg-emerald-100 text-emerald-700">
                    <CheckCircle2 className="h-7 w-7" />
                  </div>
                  <div className="space-y-2 max-w-md">
                    <h3 className="font-display text-2xl font-semibold text-[#111317]">
                      Partnership Application Sent!
                    </h3>
                    <p className="text-sm text-[#4E535E] leading-relaxed">
                      Thank you for applying for a{" "}
                      <strong className="text-[#111317]">
                        {submitted.partnerType}
                      </strong>{" "}
                      with NEXOLITE (Ref:{" "}
                      <span className="font-mono font-semibold text-[#111317]">
                        {submitted.id}
                      </span>
                      ). Your details have been sent directly to our admin mail
                      and our team will contact you shortly.
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSubmitted(null)}
                    className="inline-flex items-center gap-2 rounded-xl bg-[#111317] hover:bg-[#EA580C] px-6 py-3 text-sm font-semibold text-white transition-colors cursor-pointer"
                  >
                    <span>Submit Another Application</span>
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div>
                    <span className="font-tech text-[10px] uppercase tracking-[0.18em] text-[#EA580C]">
                      Partnership Form
                    </span>
                    <h3 className="mt-1 font-display text-2xl font-semibold text-[#111317]">
                      Partner Application Details
                    </h3>
                  </div>

                  {error ? (
                    <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs sm:text-sm font-medium text-red-700">
                      {error}
                    </div>
                  ) : null}

                  {/* Type of Partner */}
                  <div>
                    <label className="block text-xs font-semibold text-[#4E535E] mb-2">
                      Type of Partner *
                    </label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {(["Distributorship", "Dealership"] as PartnerType[]).map(
                        (type) => {
                          const selected = partnerType === type;
                          return (
                            <button
                              key={type}
                              type="button"
                              onClick={() => setPartnerType(type)}
                              className={`flex items-center justify-between rounded-xl border px-4 py-3 text-left transition-all cursor-pointer ${
                                selected
                                  ? "border-[#EA580C] bg-[#FFF6EC] text-[#111317] ring-1 ring-[#EA580C]"
                                  : "border-black/[0.12] bg-[#F4F5F7]/50 text-[#4E535E] hover:bg-white"
                              }`}
                            >
                              <div className="flex items-center gap-2.5">
                                {type === "Distributorship" ? (
                                  <Building2
                                    className={`h-4 w-4 ${selected ? "text-[#EA580C]" : "text-[#7C828E]"}`}
                                  />
                                ) : (
                                  <Store
                                    className={`h-4 w-4 ${selected ? "text-[#EA580C]" : "text-[#7C828E]"}`}
                                  />
                                )}
                                <span className="text-sm font-semibold">
                                  {type}
                                </span>
                              </div>
                              <span
                                className={`h-4 w-4 rounded-full border flex items-center justify-center ${
                                  selected
                                    ? "border-[#EA580C]"
                                    : "border-black/25"
                                }`}
                              >
                                {selected ? (
                                  <span className="h-2 w-2 rounded-full bg-[#EA580C]" />
                                ) : null}
                              </span>
                            </button>
                          );
                        },
                      )}
                    </div>
                  </div>

                  {/* Name & Mobile */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#4E535E] mb-1.5">
                        Full Name / Firm Name *
                      </label>
                      <div className="relative">
                        <User className="h-4 w-4 text-[#7C828E] absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          ref={nameInputRef}
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your full name or company"
                          className="w-full rounded-xl border border-black/[0.12] bg-[#F4F5F7]/50 focus:bg-white pl-10 pr-4 py-2.5 text-sm text-[#111317] focus:border-[#EA580C] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#4E535E] mb-1.5">
                        Mobile Number *
                      </label>
                      <div className="relative">
                        <Phone className="h-4 w-4 text-[#7C828E] absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="tel"
                          required
                          value={mobile}
                          onChange={(e) => setMobile(e.target.value)}
                          placeholder="+91 98XXXXXXXX"
                          className="w-full rounded-xl border border-black/[0.12] bg-[#F4F5F7]/50 focus:bg-white pl-10 pr-4 py-2.5 text-sm text-[#111317] focus:border-[#EA580C] focus:outline-none"
                        />
                      </div>
                    </div>
                  </div>

                  {/* Address */}
                  <div>
                    <label className="block text-xs font-semibold text-[#4E535E] mb-1.5">
                      Address *
                    </label>
                    <div className="relative">
                      <MapPin className="h-4 w-4 text-[#7C828E] absolute left-3.5 top-3.5" />
                      <textarea
                        required
                        rows={3}
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="Full business address, city, state, and PIN code"
                        className="w-full rounded-xl border border-black/[0.12] bg-[#F4F5F7]/50 focus:bg-white pl-10 pr-4 py-2.5 text-sm text-[#111317] focus:border-[#EA580C] focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Optional Email & Notes */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#4E535E] mb-1.5">
                        Email Address (Optional)
                      </label>
                      <div className="relative">
                        <Mail className="h-4 w-4 text-[#7C828E] absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="email"
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="partner@company.com"
                          className="w-full rounded-xl border border-black/[0.12] bg-[#F4F5F7]/50 focus:bg-white pl-10 pr-4 py-2.5 text-sm text-[#111317] focus:border-[#EA580C] focus:outline-none"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-semibold text-[#4E535E] mb-1.5">
                        Additional Notes (Optional)
                      </label>
                      <input
                        type="text"
                        value={notes}
                        onChange={(e) => setNotes(e.target.value)}
                        placeholder="Territory / experience / GST"
                        className="w-full rounded-xl border border-black/[0.12] bg-[#F4F5F7]/50 focus:bg-white px-4 py-2.5 text-sm text-[#111317] focus:border-[#EA580C] focus:outline-none"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] px-6 py-3.5 text-sm font-semibold text-white transition-colors disabled:opacity-60 cursor-pointer"
                  >
                    <Send className="h-4 w-4" />
                    <span>
                      {submitting
                        ? "Submitting Application..."
                        : `Apply for ${partnerType}`}
                    </span>
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* Registered Distributors & Dealers */}
      {registeredPartners.length > 0 && (
        <section className="py-10 lg:py-12 bg-white border-b border-black/[0.06]">
          <div className="max-w-[1200px] mx-auto px-4 sm:px-6 space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-2">
              <div>
                <span className="font-tech text-[10.5px] uppercase tracking-[0.18em] text-[#EA580C]">
                  Authorized Network
                </span>
                <h2 className="mt-1 font-display text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[#111317]">
                  Registered Distributors &amp; Dealers
                </h2>
              </div>
              <p className="text-xs sm:text-sm text-[#4E535E]">
                Verified NEXOLITE distribution &amp; dealership partners.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {registeredPartners.map((partner) => (
                <div
                  key={partner.id}
                  className="rounded-2xl border border-black/[0.08] bg-[#F4F5F7]/50 p-5 space-y-3 hover:bg-white hover:border-[#EA580C]/40 transition-colors"
                >
                  <div className="flex items-start justify-between gap-3">
                    <h3 className="font-display text-base font-semibold text-[#111317] leading-snug">
                      {partner.name}
                    </h3>
                    <span className="inline-flex items-center gap-1 rounded-full bg-[#FFF6EC] border border-[#FDBA74]/60 px-2.5 py-0.5 text-[11px] font-semibold text-[#C2410C] shrink-0">
                      {partner.partnerType === "Distributorship" ? (
                        <Building2 className="h-3 w-3" />
                      ) : (
                        <Store className="h-3 w-3" />
                      )}
                      {partner.partnerType}
                    </span>
                  </div>

                  {partner.address || partner.mobile ? (
                    <div className="space-y-1 text-xs text-[#4E535E]">
                      {partner.address ? (
                        <p className="flex items-start gap-1.5">
                          <MapPin className="h-3.5 w-3.5 text-[#EA580C] shrink-0 mt-0.5" />
                          <span>{partner.address}</span>
                        </p>
                      ) : null}
                      {partner.mobile ? (
                        <p className="flex items-center gap-1.5">
                          <Phone className="h-3.5 w-3.5 text-[#EA580C] shrink-0" />
                          <span>{partner.mobile}</span>
                        </p>
                      ) : null}
                    </div>
                  ) : null}
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Bottom Single-Line Apply Link */}
      <section className="bg-[#181B22] text-white border-b border-white/10">
        <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-2 text-sm text-center">
          <span className="text-[#D1D5DB] font-medium">
            Apply for Partnership:
          </span>
          <div className="inline-flex items-center gap-3">
            <button
              type="button"
              onClick={() => selectAndFocusForm("Distributorship")}
              className="inline-flex items-center gap-1 font-semibold text-[#EA580C] hover:underline cursor-pointer"
            >
              <span>Distributorship</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
            <span className="text-white/25">|</span>
            <button
              type="button"
              onClick={() => selectAndFocusForm("Dealership")}
              className="inline-flex items-center gap-1 font-semibold text-[#EA580C] hover:underline cursor-pointer"
            >
              <span>Dealership</span>
              <ArrowRight className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}
