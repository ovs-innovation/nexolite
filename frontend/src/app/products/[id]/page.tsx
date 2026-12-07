"use client";

import React, { useState } from "react";
import Link from "next/link";
import { useParams } from "next/navigation";
import { ArrowLeft, CheckCircle2, Clock, Package } from "lucide-react";
import { useBrand } from "@/context/BrandContext";

export default function ProductDetailsPage() {
  const params = useParams<{ id: string }>();
  const { products, addEnquiry } = useBrand();
  const product = products.find((p) => p.id === params.id);

  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [quantity, setQuantity] = useState("");
  const [message, setMessage] = useState("");
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  if (!product) {
    return (
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 text-center">
        <h1 className="text-2xl font-bold text-[#1F2937]">Product Not Found</h1>
        <p className="mt-2 text-sm text-[#6B7280]">
          The requested SKU could not be located in the NEXOLITE catalog.
        </p>
        <Link
          href="/products"
          className="mt-6 inline-flex items-center gap-2 rounded-md bg-[#E50914] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#C80711]"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Products
        </Link>
      </div>
    );
  }

  const handleEnquirySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const created = await addEnquiry({
      name,
      company,
      email,
      phone,
      productId: product.id,
      productName: product.name,
      quantity: quantity || product.moq,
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
    <div className="bg-[#F8FAFC] min-h-screen py-10 lg:py-14">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <Link
          href="/products"
          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#4B5563] hover:text-[#1F2937] mb-6"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Products
        </Link>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left: Product Info & Specs */}
          <div className="lg:col-span-2 space-y-6">
            <div className="rounded-lg border border-[#E5E7EB] bg-white overflow-hidden">
              <div className="aspect-[16/9] w-full overflow-hidden bg-[#F8FAFC] border-b border-[#E5E7EB]">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover"
                />
              </div>
              <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-3 mb-4">
                <span className="inline-flex items-center rounded bg-[#F8FAFC] border border-[#E5E7EB] px-2.5 py-1 text-xs font-medium text-[#4B5563]">
                  {product.category}
                </span>
                <span className="text-xs font-semibold text-[#6B7280]">
                  SKU: {product.sku}
                </span>
                <span className="text-xs font-semibold text-[#1F2937]">
                  &bull; {product.inStock ? "In Stock" : "Made to Order"}
                </span>
              </div>

              <h1 className="text-2xl sm:text-3xl font-bold text-[#1F2937]">
                {product.name}
              </h1>
              <p className="mt-4 text-base text-[#4B5563] leading-relaxed">
                {product.description}
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-3 gap-4 pt-6 border-t border-[#E5E7EB]">
                <div>
                  <p className="text-xs text-[#6B7280]">Est. B2B Pricing</p>
                  <p className="mt-0.5 text-base font-semibold text-[#1F2937]">
                    {product.priceRange}
                  </p>
                </div>
                <div className="flex items-start gap-2">
                  <Package className="h-4 w-4 text-[#E50914] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs text-[#6B7280]">Minimum Order</p>
                    <p className="mt-0.5 text-sm font-semibold text-[#1F2937]">
                      {product.moq}
                    </p>
                  </div>
                </div>
                <div className="flex items-start gap-2">
                  <Clock className="h-4 w-4 text-[#E50914] mt-0.5 shrink-0" />
                  <div>
                    <p className="text-xs text-[#6B7280]">Lead Time</p>
                    <p className="mt-0.5 text-sm font-semibold text-[#1F2937]">
                      {product.leadTime}
                    </p>
                  </div>
                </div>
              </div>
              </div>
            </div>

            {/* Technical Specifications */}
            <div className="rounded-lg border border-[#E5E7EB] bg-white p-6 sm:p-8">
              <h2 className="text-lg font-semibold text-[#1F2937] mb-4">
                Technical Specifications
              </h2>
              <div className="overflow-x-auto">
                <table className="w-full text-sm border-collapse">
                  <tbody>
                    {product.specs.map((spec) => (
                      <tr
                        key={spec.label}
                        className="border-b border-[#E5E7EB] last:border-b-0"
                      >
                        <th className="py-3 pr-4 text-left font-medium text-[#6B7280] w-1/3">
                          {spec.label}
                        </th>
                        <td className="py-3 font-medium text-[#1F2937]">
                          {spec.value}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>

            {/* Applications */}
            <div className="rounded-lg border border-[#E5E7EB] bg-white p-6 sm:p-8">
              <h2 className="text-lg font-semibold text-[#1F2937] mb-4">
                Industrial Applications
              </h2>
              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {product.applications.map((app) => (
                  <li
                    key={app}
                    className="flex items-center gap-2 text-sm text-[#4B5563]"
                  >
                    <CheckCircle2 className="h-4 w-4 text-[#E50914] shrink-0" />
                    <span>{app}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Right: Enquiry Form */}
          <div className="lg:col-span-1">
            <div className="sticky top-24 rounded-lg border border-[#E5E7EB] bg-white p-6">
              <h2 className="text-lg font-semibold text-[#1F2937]">
                Request Product Enquiry
              </h2>
              <p className="mt-1 text-xs text-[#6B7280]">
                Get volume pricing and formal lead time for {product.sku}.
              </p>

              {submittedId ? (
                <div className="mt-6 rounded-md border border-[#E5E7EB] bg-[#F8FAFC] p-4">
                  <div className="flex items-center gap-2 text-sm font-semibold text-[#1F2937]">
                    <CheckCircle2 className="h-5 w-5 text-[#E50914]" />
                    Enquiry Submitted ({submittedId})
                  </div>
                  <p className="mt-2 text-xs text-[#4B5563]">
                    Our B2B sales engineering team will respond within 24
                    business hours.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmittedId(null)}
                    className="mt-4 text-xs font-semibold text-[#E50914] hover:underline"
                  >
                    Submit another enquiry
                  </button>
                </div>
              ) : (
                <form onSubmit={handleEnquirySubmit} className="mt-5 space-y-4">
                  <div>
                    <label className="block text-xs font-medium text-[#1F2937] mb-1">
                      Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="John Carter"
                      className="w-full rounded-md border border-[#E5E7EB] px-3 py-2 text-sm text-[#1F2937] focus:border-[#1F2937] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#1F2937] mb-1">
                      Company Name *
                    </label>
                    <input
                      type="text"
                      required
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Apex Manufacturing LLC"
                      className="w-full rounded-md border border-[#E5E7EB] px-3 py-2 text-sm text-[#1F2937] focus:border-[#1F2937] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#1F2937] mb-1">
                      Work Email *
                    </label>
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="j.carter@company.com"
                      className="w-full rounded-md border border-[#E5E7EB] px-3 py-2 text-sm text-[#1F2937] focus:border-[#1F2937] focus:outline-none"
                    />
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-medium text-[#1F2937] mb-1">
                        Phone
                      </label>
                      <input
                        type="tel"
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+1 (555) 019-2834"
                        className="w-full rounded-md border border-[#E5E7EB] px-3 py-2 text-sm text-[#1F2937] focus:border-[#1F2937] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#1F2937] mb-1">
                        Quantity *
                      </label>
                      <input
                        type="text"
                        required
                        value={quantity}
                        onChange={(e) => setQuantity(e.target.value)}
                        placeholder={product.moq}
                        className="w-full rounded-md border border-[#E5E7EB] px-3 py-2 text-sm text-[#1F2937] focus:border-[#1F2937] focus:outline-none"
                      />
                    </div>
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-[#1F2937] mb-1">
                      Project Notes
                    </label>
                    <textarea
                      rows={3}
                      value={message}
                      onChange={(e) => setMessage(e.target.value)}
                      placeholder="Delivery timeline, voltage specs, or site requirements..."
                      className="w-full rounded-md border border-[#E5E7EB] px-3 py-2 text-sm text-[#1F2937] focus:border-[#1F2937] focus:outline-none"
                    />
                  </div>
                  <button
                    type="submit"
                    className="w-full rounded-md bg-[#E50914] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#C80711] transition-colors"
                  >
                    Submit Enquiry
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
