"use client";

import React, { useState } from "react";
import { CheckCircle2, Mail, MapPin, Phone } from "lucide-react";
import { useBrand } from "@/context/BrandContext";

export default function ContactPage() {
  const { brand, addEnquiry } = useBrand();
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [message, setMessage] = useState("");
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const created = await addEnquiry({
      name,
      company,
      email,
      phone,
      productName: "Parts RFQ",
      quantity: "Per Enquiry",
      message,
    });
    setSubmittedId(created.id);
    setName("");
    setCompany("");
    setEmail("");
    setPhone("");
    setMessage("");
  };

  return (
    <div className="bg-white min-h-[75vh] text-gray-900">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-10 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-6">
            <div>
              <h1 className="font-display text-3xl sm:text-4xl font-semibold tracking-tight text-gray-900">
                Contact &amp; RFQ
              </h1>
              <p className="mt-2 text-sm text-gray-500">
                Direct AOG line &amp; B2B commercial pricing desk.
              </p>
            </div>

            <div className="space-y-4 text-sm text-gray-700 pt-2">
              <div className="flex items-center gap-3">
                <Phone className="h-4 w-4 text-[#EA580C] shrink-0" />
                <a
                  href={`tel:${brand.contactPhone}`}
                  className="font-medium hover:text-[#EA580C]"
                >
                  {brand.contactPhone}
                </a>
              </div>
              <div className="flex items-center gap-3">
                <Mail className="h-4 w-4 text-[#EA580C] shrink-0" />
                <a
                  href={`mailto:${brand.contactEmail}`}
                  className="font-medium hover:text-[#EA580C]"
                >
                  {brand.contactEmail}
                </a>
              </div>
              <div className="flex items-start gap-3 text-xs text-gray-500 leading-relaxed pt-2">
                <MapPin className="h-4 w-4 text-[#EA580C] shrink-0 mt-0.5" />
                <div className="space-y-1.5">
                  <p>{brand.address}</p>
                  <p>{brand.registeredAddress}</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-gray-200 bg-white p-6 sm:p-8">
              {submittedId ? (
                <div className="rounded-xl border border-emerald-200 bg-emerald-50/60 p-6">
                  <div className="flex items-center gap-2 text-sm font-semibold text-gray-900">
                    <CheckCircle2 className="h-5 w-5 text-emerald-600" />
                    <span>Enquiry Submitted ({submittedId})</span>
                  </div>
                  <button
                    type="button"
                    onClick={() => setSubmittedId(null)}
                    className="mt-3 text-xs font-semibold text-[#EA580C] hover:underline cursor-pointer"
                  >
                    Send another enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full Name *"
                      className="w-full rounded-lg border border-gray-200 bg-gray-50/60 px-3.5 py-2.5 text-sm text-gray-900 focus:bg-white focus:border-[#EA580C] focus:outline-none"
                    />
                    <input
                      type="text"
                      required
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Company *"
                      className="w-full rounded-lg border border-gray-200 bg-gray-50/60 px-3.5 py-2.5 text-sm text-gray-900 focus:bg-white focus:border-[#EA580C] focus:outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Work Email *"
                      className="w-full rounded-lg border border-gray-200 bg-gray-50/60 px-3.5 py-2.5 text-sm text-gray-900 focus:bg-white focus:border-[#EA580C] focus:outline-none"
                    />
                    <input
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Phone / WhatsApp"
                      className="w-full rounded-lg border border-gray-200 bg-gray-50/60 px-3.5 py-2.5 text-sm text-gray-900 focus:bg-white focus:border-[#EA580C] focus:outline-none"
                    />
                  </div>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Part Numbers (P/N), quantity, aircraft model *"
                    className="w-full rounded-lg border border-gray-200 bg-gray-50/60 px-3.5 py-2.5 text-sm text-gray-900 focus:bg-white focus:border-[#EA580C] focus:outline-none"
                  />
                  <button
                    type="submit"
                    className="rounded-lg bg-[#EA580C] hover:bg-[#C2410C] px-6 py-2.5 text-sm font-semibold text-white transition-colors cursor-pointer"
                  >
                    Send Enquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
