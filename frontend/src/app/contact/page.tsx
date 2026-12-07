"use client";

import React, { useState } from "react";
import { CheckCircle2, Clock, Mail, MapPin, Phone } from "lucide-react";
import { useBrand } from "@/context/BrandContext";

export default function ContactPage() {
  const { brand, addEnquiry } = useBrand();
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [quantity, setQuantity] = useState("");
  const [message, setMessage] = useState("");
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const created = await addEnquiry({
      name,
      company,
      email,
      phone,
      productName: "General B2B Enquiry",
      quantity: quantity || "TBD",
      message,
    });
    setSubmittedId(created.id);
    setName("");
    setCompany("");
    setEmail("");
    setPhone("");
    setQuantity("");
    setMessage("");
  };

  return (
    <div className="bg-[#F8FAFC] min-h-screen">
      <section className="bg-[#1F2937] text-white border-b border-[#111827]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
          <p className="text-xs font-semibold uppercase tracking-wider text-[#E50914]">
            B2B Sales &amp; Support
          </p>
          <h1 className="mt-1.5 text-3xl sm:text-4xl font-bold text-white">
            Contact NEXOLITE
          </h1>
          <p className="mt-2 text-base text-[#E5E7EB] max-w-2xl">
            Request a custom bill of materials, volume contract pricing, or
            technical specification support.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-16">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Contact Details */}
          <div className="space-y-6">
            <div className="rounded-lg border border-[#E5E7EB] bg-white p-6 space-y-5">
              <h2 className="text-lg font-semibold text-[#1F2937]">
                Company &amp; Contact Details
              </h2>
              <p className="text-sm font-semibold text-[#1F2937]">
                {brand.companyName}
              </p>
              <div className="flex items-start gap-3 text-sm text-[#4B5563]">
                <MapPin className="h-5 w-5 text-[#E50914] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold text-[#1F2937]">Business Address</p>
                  <p>{brand.address}</p>
                </div>
              </div>
              <div className="flex items-start gap-3 text-sm text-[#4B5563]">
                <MapPin className="h-5 w-5 text-[#E50914] shrink-0 mt-0.5" />
                <div>
                  <p className="text-xs font-semibold text-[#1F2937]">Registered Address</p>
                  <p>{brand.registeredAddress}</p>
                </div>
              </div>
              <div className="flex items-center gap-3 text-sm text-[#4B5563]">
                <Phone className="h-5 w-5 text-[#E50914] shrink-0" />
                <span>{brand.contactPhone} (Phone / WhatsApp)</span>
              </div>
              <div className="flex items-center gap-3 text-sm text-[#4B5563]">
                <Mail className="h-5 w-5 text-[#E50914] shrink-0" />
                <span>{brand.contactEmail}</span>
              </div>
              <div className="flex items-start gap-3 text-sm text-[#4B5563] pt-3 border-t border-[#E5E7EB]">
                <Clock className="h-5 w-5 text-[#1F2937] shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-[#1F2937]">Business Hours</p>
                  <p className="text-xs text-[#6B7280] mt-0.5">
                    Mon – Fri: 7:00 AM – 6:00 PM CST
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-2">
            <div className="rounded-lg border border-[#E5E7EB] bg-white p-6 sm:p-8">
              <h2 className="text-xl font-semibold text-[#1F2937]">
                Send an Enquiry
              </h2>
              <p className="mt-1 text-sm text-[#6B7280]">
                Fill out the form below and our industrial sales team will
                respond within one business day.
              </p>

              {submittedId ? (
                <div className="mt-6 rounded-md border border-[#E5E7EB] bg-[#F8FAFC] p-6">
                  <div className="flex items-center gap-2.5 text-base font-semibold text-[#1F2937]">
                    <CheckCircle2 className="h-5 w-5 text-[#E50914]" />
                    Thank you! Reference #{submittedId}
                  </div>
                  <p className="mt-2 text-sm text-[#4B5563]">
                    Your enquiry has been logged in our system. A NEXOLITE
                    account specialist will contact you shortly.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmittedId(null)}
                    className="mt-4 inline-flex items-center rounded-md bg-[#1F2937] px-4 py-2 text-xs font-semibold text-white hover:bg-[#111827]"
                  >
                    Send Another Message
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-[#1F2937] mb-1.5">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Jane Doe"
                        className="w-full rounded-md border border-[#E5E7EB] px-3.5 py-2.5 text-sm text-[#1F2937] focus:border-[#1F2937] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#1F2937] mb-1.5">
                        Company Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={company}
                        onChange={(e) => setCompany(e.target.value)}
                        placeholder="Industrial Corp"
                        className="w-full rounded-md border border-[#E5E7EB] px-3.5 py-2.5 text-sm text-[#1F2937] focus:border-[#1F2937] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-[#1F2937] mb-1.5">
                        Work Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="procurement@company.com"
                        className="w-full rounded-md border border-[#E5E7EB] px-3.5 py-2.5 text-sm text-[#1F2937] focus:border-[#1F2937] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#1F2937] mb-1.5">
                        Phone Number
                      </label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+1 (555) 012-3456"
                        className="w-full rounded-md border border-[#E5E7EB] px-3.5 py-2.5 text-sm text-[#1F2937] focus:border-[#1F2937] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#1F2937] mb-1.5">
                      Estimated Order Volume / Quantity
                    </label>
                    <input
                      type="text"
                      value={quantity}
                      onChange={(e) => setQuantity(e.target.value)}
                      placeholder="e.g. 50 units, 10 pallets, or annual contract"
                      className="w-full rounded-md border border-[#E5E7EB] px-3.5 py-2.5 text-sm text-[#1F2937] focus:border-[#1F2937] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#1F2937] mb-1.5">
                      Requirements &amp; Message *
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Share your project specifications, target delivery date, or SKU list..."
                      className="w-full rounded-md border border-[#E5E7EB] px-3.5 py-2.5 text-sm text-[#1F2937] focus:border-[#1F2937] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="inline-flex items-center justify-center rounded-md bg-[#E50914] px-6 py-3 text-sm font-semibold text-white hover:bg-[#C80711] transition-colors"
                  >
                    Submit B2B Enquiry
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
