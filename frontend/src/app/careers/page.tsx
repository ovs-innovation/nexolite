"use client";

import React, { useEffect, useMemo, useState } from "react";
import {
  ArrowRight,
  Award,
  Briefcase,
  CheckCircle2,
  Compass,
  Layers,
  MapPin,
  Send,
  ShieldCheck,
  Users,
} from "lucide-react";
import { useBrand } from "@/context/BrandContext";
import { EnquiryAuthGate } from "@/components/EnquiryAuthGate";
import { Reveal } from "@/components/Reveal";

const CULTURE_PILLARS = [
  {
    icon: Compass,
    bg: "bg-[#FFF6EC]",
    title: "Always Audit Ready",
    desc: "Work inside a precision-driven aerospace environment where documentation, safety, and accuracy come first.",
  },
  {
    icon: Users,
    bg: "bg-[#ECFDF3]",
    title: "Collaborative Culture",
    desc: "We believe great things in business are never done by one person—every voice contributes across teams.",
  },
  {
    icon: Layers,
    bg: "bg-[#EFF6FF]",
    title: "Cross-Functional Growth",
    desc: "Gain hands-on exposure to global OEM sourcing, aviation quality standards, and fast-paced AOG logistics.",
  },
  {
    icon: Award,
    bg: "bg-[#FAF5FF]",
    title: "High Ownership & Impact",
    desc: "Directly support flight readiness for 150+ airline, MRO, and industrial fleet clients across India and beyond.",
  },
];

export default function CareersPage() {
  const { careers, careerPage, addEnquiry } = useBrand();
  const [selectedDept, setSelectedDept] = useState<string>("All");
  const [selectedRole, setSelectedRole] = useState<string>(
    careers[0]?.title || "General Application"
  );

  useEffect(() => {
    if (
      careers.length > 0 &&
      selectedRole !== "General Application" &&
      !careers.some((j) => j.title === selectedRole)
    ) {
      setSelectedRole(careers[0].title);
    }
  }, [careers, selectedRole]);

  const departments = useMemo(() => {
    const unique = Array.from(
      new Set(careers.map((j) => j.department).filter(Boolean))
    );
    return ["All", ...unique];
  }, [careers]);

  useEffect(() => {
    if (selectedDept !== "All" && !departments.includes(selectedDept)) {
      setSelectedDept("All");
    }
  }, [departments, selectedDept]);

  // Application Form state
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [portfolioUrl, setPortfolioUrl] = useState("");
  const [coverNote, setCoverNote] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");
  const [submittedId, setSubmittedId] = useState<string | null>(null);

  const filteredJobs = useMemo(() => {
    if (selectedDept === "All") return careers;
    return careers.filter((j) => j.department === selectedDept);
  }, [careers, selectedDept]);

  const handleApplyClick = (roleTitle: string) => {
    setSelectedRole(roleTitle);
    setSubmittedId(null);
    document
      .getElementById("apply-section")
      ?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const handleApplicationSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitting(true);
    setSubmitError("");
    try {
      const created = await addEnquiry({
        name,
        company: "Candidate Application",
        email,
        phone,
        productName: `[Career Application] ${selectedRole}`,
        quantity: "1 Applicant",
        message: [
          `Role Applied: ${selectedRole}`,
          portfolioUrl ? `Resume / LinkedIn: ${portfolioUrl}` : "",
          `Note: ${coverNote}`,
        ]
          .filter(Boolean)
          .join("\n"),
      });
      setSubmittedId(created.id);
      setName("");
      setEmail("");
      setPhone("");
      setPortfolioUrl("");
      setCoverNote("");
    } catch (err) {
      setSubmitError(
        err instanceof Error ? err.message : "Could not send your application.",
      );
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="bg-white text-[#111317] overflow-x-clip">
      {/* 1. HERO HEADER */}
      <section className="bg-[#F4F5F7] border-b border-black/[0.06]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
            <div className="lg:col-span-7 space-y-5">
              <div className="animate-hero-line-1 inline-flex items-center gap-2 rounded-full bg-white border border-black/[0.08] px-3.5 py-1.5 shadow-xs">
                <span className="h-2 w-2 rounded-full bg-[#EA580C]" />
                <span className="font-tech text-[10.5px] uppercase tracking-[0.18em] text-[#4E535E]">
                  {careerPage.badge}
                </span>
              </div>

              <h1 className="animate-hero-line-1 font-display text-3xl sm:text-5xl font-semibold tracking-[-0.03em] text-[#111317] leading-[1.08]">
                {careerPage.title}{" "}
                <span className="text-[#EA580C]">{careerPage.highlight}</span>
              </h1>

              <p className="animate-hero-line-2 text-base sm:text-lg text-[#4E535E] leading-relaxed max-w-2xl">
                {careerPage.subtitle}
              </p>

              <div className="animate-hero-line-2 pt-2 flex flex-wrap gap-3">
                <a
                  href="#open-positions"
                  className="group inline-flex items-center gap-2 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] px-6 py-3 text-sm font-semibold text-white transition-all duration-200 hover:-translate-y-0.5"
                >
                  <span>View Open Positions</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </a>
                <a
                  href="#apply-section"
                  className="inline-flex items-center rounded-xl border border-black/[0.12] bg-white hover:border-[#111317] px-6 py-3 text-sm font-semibold text-[#111317] transition-colors"
                >
                  Submit General Resume
                </a>
              </div>
            </div>

            <div className="lg:col-span-5">
              <Reveal direction="right" delayMs={100}>
                <div className="group aspect-[16/10] w-full overflow-hidden rounded-2xl border border-black/[0.08] bg-white shadow-lg shadow-black/[0.04]">
                  <img
                    src={careerPage.heroImage || "/images/company-intro.jpg"}
                    alt="NEXOLITE aerospace team operations"
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 2. CULTURE & BENEFITS */}
      <section className="py-14 lg:py-18 bg-white border-b border-black/[0.06]">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
          <Reveal className="text-center max-w-2xl mx-auto mb-10">
            <p className="font-tech text-[11px] uppercase tracking-[0.2em] text-[#EA580C]">
              Life at NEXOLITE
            </p>
            <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[#111317]">
              Why Grow With Our Team
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CULTURE_PILLARS.map((item, idx) => (
              <Reveal key={item.title} delayMs={idx * 75}>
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

      {/* 3. OPEN POSITIONS */}
      <section
        id="open-positions"
        className="scroll-mt-24 py-14 lg:py-20 bg-[#F4F5F7]/60 border-b border-black/[0.06]"
      >
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <Reveal>
              <p className="font-tech text-[11px] uppercase tracking-[0.2em] text-[#EA580C]">
                Current Openings
              </p>
              <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[#111317]">
                Open Roles ({filteredJobs.length})
              </h2>
            </Reveal>

            <div className="flex flex-wrap gap-2">
              {departments.map((dept) => {
                const active = selectedDept === dept;
                return (
                  <button
                    key={dept}
                    type="button"
                    onClick={() => setSelectedDept(dept)}
                    className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors cursor-pointer ${
                      active
                        ? "bg-[#EA580C] text-white"
                        : "bg-white border border-black/[0.08] text-[#4E535E] hover:text-[#111317]"
                    }`}
                  >
                    {dept}
                  </button>
                );
              })}
            </div>
          </div>

          {filteredJobs.length === 0 ? (
            <div className="rounded-2xl border border-dashed border-black/[0.12] bg-white px-6 py-12 text-center">
              <p className="text-base font-semibold text-[#111317]">
                No specific openings listed right now
              </p>
              <p className="mt-1.5 text-sm text-[#4E535E]">
                You can still submit a General Application below — our hiring
                team reviews every profile.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
              {filteredJobs.map((job, idx) => (
              <Reveal key={job.id} delayMs={idx * 70}>
                <div className="flex flex-col justify-between h-full rounded-2xl border border-black/[0.08] bg-white p-6 hover:border-[#EA580C]/50 hover:shadow-md transition-all duration-300">
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="rounded-full bg-[#FFF6EC] px-3 py-1 text-xs font-semibold text-[#EA580C]">
                        {job.department}
                      </span>
                      <div className="flex items-center gap-3 text-xs text-[#7C828E]">
                        <span className="inline-flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5 text-[#EA580C]" />
                          {job.location}
                        </span>
                        <span className="inline-flex items-center gap-1">
                          <Briefcase className="h-3.5 w-3.5 text-[#EA580C]" />
                          {job.type} &bull; {job.experience}
                        </span>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-lg sm:text-xl font-semibold text-[#111317]">
                        {job.title}
                      </h3>
                      <p className="mt-2 text-sm text-[#4E535E] leading-relaxed">
                        {job.summary}
                      </p>
                    </div>

                    <ul className="space-y-1.5 pt-1">
                      {job.requirements.map((req) => (
                        <li
                          key={req}
                          className="flex items-start gap-2 text-xs sm:text-sm text-[#4E535E]"
                        >
                          <CheckCircle2 className="h-4 w-4 text-[#EA580C] shrink-0 mt-0.5" />
                          <span>{req}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="mt-6 pt-4 border-t border-black/[0.06] flex items-center justify-between">
                    <span className="inline-flex items-center gap-1.5 text-xs text-[#7C828E]">
                      <ShieldCheck className="h-4 w-4 text-[#EA580C]" />
                      Immediate Joining Welcome
                    </span>
                    <button
                      type="button"
                      onClick={() => handleApplyClick(job.title)}
                      className="group inline-flex items-center gap-1.5 rounded-xl bg-[#111317] hover:bg-[#EA580C] px-4 py-2 text-xs font-semibold text-white transition-colors cursor-pointer"
                    >
                      <span>Apply Now</span>
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </button>
                  </div>
                </div>
              </Reveal>
            ))}
            </div>
          )}
        </div>
      </section>

      {/* 4. APPLICATION FORM */}
      <section id="apply-section" className="scroll-mt-24 py-14 lg:py-20 bg-white">
        <div className="max-w-[820px] mx-auto px-4 sm:px-6 lg:px-10">
          <Reveal>
            <div className="text-center mb-8">
              <p className="font-tech text-[11px] uppercase tracking-[0.2em] text-[#EA580C]">
                Apply Online
              </p>
              <h2 className="mt-1.5 font-display text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[#111317]">
                Submit Your Application
              </h2>
              <p className="mt-2 text-sm text-[#4E535E]">
                Send your details directly to our hiring desk. Applications are
                logged straight to our team.
              </p>
            </div>

            <div className="rounded-2xl border border-black/[0.08] bg-[#F4F5F7]/50 p-6 sm:p-8">
              {submittedId ? (
                <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-6 text-center space-y-2">
                  <CheckCircle2 className="h-9 w-9 text-emerald-600 mx-auto" />
                  <h3 className="text-base font-semibold text-[#111317]">
                    Application Received ({submittedId})
                  </h3>
                  <p className="text-sm text-[#4E535E]">
                    Thank you for applying to NEXOLITE. Our HR &amp; operations
                    team will review your profile and get in touch.
                  </p>
                  <button
                    type="button"
                    onClick={() => setSubmittedId(null)}
                    className="mt-3 text-xs font-semibold text-[#EA580C] hover:underline cursor-pointer"
                  >
                    Submit another application
                  </button>
                </div>
              ) : (
                <EnquiryAuthGate>
                <form onSubmit={handleApplicationSubmit} className="space-y-4">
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
                        placeholder="Your full name"
                        className="w-full rounded-xl border border-black/[0.1] bg-white px-3.5 py-2.5 text-sm text-[#111317] focus:border-[#EA580C] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#4E535E] mb-1.5">
                        Email Address *
                      </label>
                      <input
                        type="email"
                        required
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="you@example.com"
                        className="w-full rounded-xl border border-black/[0.1] bg-white px-3.5 py-2.5 text-sm text-[#111317] focus:border-[#EA580C] focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-xs font-medium text-[#4E535E] mb-1.5">
                        Phone / WhatsApp *
                      </label>
                      <input
                        type="tel"
                        required
                        value={phone}
                        onChange={(e) => setPhone(e.target.value)}
                        placeholder="+91 ..."
                        className="w-full rounded-xl border border-black/[0.1] bg-white px-3.5 py-2.5 text-sm text-[#111317] focus:border-[#EA580C] focus:outline-none"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-[#4E535E] mb-1.5">
                        Position Applied For *
                      </label>
                      <select
                        value={selectedRole}
                        onChange={(e) => setSelectedRole(e.target.value)}
                        className="w-full rounded-xl border border-black/[0.1] bg-white px-3.5 py-2.5 text-sm text-[#111317] focus:border-[#EA580C] focus:outline-none"
                      >
                        {careers.map((j) => (
                          <option key={j.id} value={j.title}>
                            {j.title}
                          </option>
                        ))}
                        <option value="General Application">
                          General Application
                        </option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#4E535E] mb-1.5">
                      Resume / LinkedIn Profile URL (Optional)
                    </label>
                    <input
                      type="url"
                      value={portfolioUrl}
                      onChange={(e) => setPortfolioUrl(e.target.value)}
                      placeholder="https://linkedin.com/in/..."
                      className="w-full rounded-xl border border-black/[0.1] bg-white px-3.5 py-2.5 text-sm text-[#111317] focus:border-[#EA580C] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-medium text-[#4E535E] mb-1.5">
                      Experience Summary &amp; Cover Note *
                    </label>
                    <textarea
                      rows={4}
                      required
                      value={coverNote}
                      onChange={(e) => setCoverNote(e.target.value)}
                      placeholder="Briefly share your relevant aviation, procurement, QA, or logistics experience..."
                      className="w-full rounded-xl border border-black/[0.1] bg-white px-3.5 py-2.5 text-sm text-[#111317] focus:border-[#EA580C] focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={submitting}
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] px-7 py-3 text-sm font-semibold text-white transition-colors disabled:opacity-60 cursor-pointer"
                  >
                    <Send className="h-4 w-4" />
                    <span>
                      {submitting ? "Submitting..." : "Submit Application"}
                    </span>
                  </button>
                </form>
                </EnquiryAuthGate>
              )}
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
