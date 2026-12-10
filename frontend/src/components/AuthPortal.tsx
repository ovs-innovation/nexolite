"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ClipboardList,
  KeyRound,
  LogIn,
  LogOut,
  Mail,
  Phone,
  RefreshCw,
  ShieldCheck,
  User,
  UserPlus,
} from "lucide-react";
import { useBrand } from "@/context/BrandContext";
import { NexoliteLogo } from "@/components/NexoliteLogo";

function redirectAfterAuth() {
  const next = new URLSearchParams(window.location.search).get("next");
  if (next?.startsWith("/") && !next.startsWith("//")) {
    window.location.assign(next);
  }
}

export function AuthPortal({
  initialMode = "login",
}: {
  initialMode?: "login" | "register";
}) {
  const {
    brand,
    user,
    authReady,
    requestUserOtp,
    verifyUserOtp,
    logoutUser,
    setQuoteDrawerOpen,
  } = useBrand();

  const [mode, setMode] = useState<"login" | "register">(initialMode);

  // Login fields (Email OTP)
  const [loginEmail, setLoginEmail] = useState("");
  const [loginOtp, setLoginOtp] = useState("");
  const [loginOtpSent, setLoginOtpSent] = useState(false);

  // Register fields (Email OTP)
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [registerOtp, setRegisterOtp] = useState("");
  const [registerOtpSent, setRegisterOtpSent] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [resending, setResending] = useState(false);
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");
  const [enquiryNotice, setEnquiryNotice] = useState(false);

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    if (params.get("reason") === "enquiry") {
      setEnquiryNotice(true);
    }
  }, []);

  const switchMode = (next: "login" | "register") => {
    setMode(next);
    setError("");
    setInfo("");
    setLoginOtpSent(false);
    setLoginOtp("");
    setRegisterOtpSent(false);
    setRegisterOtp("");
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setInfo("");
    if (!loginEmail.trim()) {
      setError("Please enter your registered email address.");
      return;
    }

    setSubmitting(true);
    try {
      if (!loginOtpSent) {
        const res = await requestUserOtp({
          email: loginEmail.trim(),
          purpose: "login",
        });
        setLoginOtpSent(true);
        setInfo(res.message);
      } else {
        if (loginOtp.trim().length !== 6) {
          setError("Please enter the 6-digit OTP sent to your email.");
          setSubmitting(false);
          return;
        }
        await verifyUserOtp({
          email: loginEmail.trim(),
          otp: loginOtp.trim(),
          purpose: "login",
        });
        setLoginOtp("");
        redirectAfterAuth();
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to sign in");
    } finally {
      setSubmitting(false);
    }
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setInfo("");
    if (!name.trim() || !email.trim()) {
      setError("Full name and email address are required.");
      return;
    }

    setSubmitting(true);
    try {
      if (!registerOtpSent) {
        const res = await requestUserOtp({
          email: email.trim(),
          purpose: "register",
        });
        setRegisterOtpSent(true);
        setInfo(res.message);
      } else {
        if (registerOtp.trim().length !== 6) {
          setError("Please enter the 6-digit OTP sent to your email.");
          setSubmitting(false);
          return;
        }
        await verifyUserOtp({
          email: email.trim(),
          otp: registerOtp.trim(),
          purpose: "register",
          name: name.trim(),
          company: company.trim(),
          phone: phone.trim(),
        });
        setRegisterOtp("");
        redirectAfterAuth();
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to create account"
      );
    } finally {
      setSubmitting(false);
    }
  };

  const handleResendOtp = async (purpose: "login" | "register") => {
    const targetEmail = (purpose === "login" ? loginEmail : email).trim();
    if (!targetEmail) return;
    setError("");
    setInfo("");
    setResending(true);
    try {
      const res = await requestUserOtp({ email: targetEmail, purpose });
      setInfo(res.message);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to resend OTP");
    } finally {
      setResending(false);
    }
  };

  return (
    <section className="bg-[#F4F5F7] py-12 sm:py-16 lg:py-20 min-h-[calc(100vh-180px)] flex items-center">
      <div className="max-w-[1120px] mx-auto w-full px-4 sm:px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 rounded-3xl overflow-hidden border border-black/[0.08] bg-white shadow-xl shadow-black/[0.04]">
          {/* Left brand panel */}
          <div className="lg:col-span-5 bg-[#111317] text-white p-7 sm:p-10 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              <NexoliteLogo variant="dark" size="md" />

              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1">
                <span className="h-2 w-2 rounded-full bg-[#EA580C]" />
                <span className="font-tech text-[10px] uppercase tracking-[0.18em] text-[#E2E5EC]">
                  One Step Shop &bull; Buyer Portal
                </span>
              </div>

              <div className="space-y-2.5">
                <h1 className="font-display text-2xl sm:text-3xl font-semibold tracking-[-0.02em] leading-tight">
                  {user
                    ? `Welcome back, ${user.name.split(" ")[0]}.`
                    : mode === "login"
                      ? "Sign in to your NEXOLITE account."
                      : "Register your B2B procurement account."}
                </h1>
                <p className="text-sm text-[#9CA3AF] leading-relaxed">
                  {user
                    ? "Your buyer details are ready for instant RFQs and multi-part quote requests."
                    : "Access streamlined aviation & industrial RFQ checkout with saved company and dispatch details."}
                </p>
              </div>

              <ul className="space-y-3 pt-2 text-sm text-[#D1D5DB]">
                {[
                  "Auto-fill buyer & dispatch details in Quote Basket",
                  "Faster Part-145 MRO & fleet consumable enquiries",
                  "Direct access to FAA 8130-3 / EASA Form 1 quotes",
                ].map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <CheckCircle2 className="h-4 w-4 text-[#EA580C] shrink-0 mt-0.5" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="pt-6 border-t border-white/10 text-xs text-[#9CA3AF] space-y-1.5">
              <p className="font-semibold text-white/90">{brand.companyName}</p>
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

          {/* Right auth / account panel */}
          <div className="lg:col-span-7 p-6 sm:p-10 lg:p-12 flex flex-col justify-center">
            {!authReady ? (
              <div className="py-12 text-center text-sm text-[#7C828E]">
                Checking session...
              </div>
            ) : user ? (
              <div className="space-y-6">
                <div className="flex items-center gap-4">
                  <div className="h-14 w-14 rounded-2xl bg-[#FFF6EC] border border-[#FDBA74]/60 flex items-center justify-center text-xl font-bold text-[#EA580C] shrink-0">
                    {user.name.charAt(0).toUpperCase()}
                  </div>
                  <div className="min-w-0">
                    <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-2.5 py-0.5 text-[11px] font-semibold text-emerald-700">
                      <ShieldCheck className="h-3.5 w-3.5" />
                      Signed In
                    </span>
                    <h2 className="mt-1 font-display text-2xl font-semibold text-[#111317] truncate">
                      {user.name}
                    </h2>
                    {user.company ? (
                      <p className="text-sm text-[#4E535E] truncate">
                        {user.company}
                      </p>
                    ) : null}
                  </div>
                </div>

                <div className="rounded-2xl border border-black/[0.08] bg-[#F4F5F7]/60 p-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-sm">
                  <div>
                    <p className="text-xs text-[#7C828E]">Email</p>
                    <p className="mt-0.5 font-medium text-[#111317] break-all">
                      {user.email}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#7C828E]">Phone / WhatsApp</p>
                    <p className="mt-0.5 font-medium text-[#111317]">
                      {user.phone || "Not provided"}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#7C828E]">Organization</p>
                    <p className="mt-0.5 font-medium text-[#111317]">
                      {user.company || "Individual Buyer"}
                    </p>
                  </div>
                  <div>
                    <p className="text-xs text-[#7C828E]">Member Since</p>
                    <p className="mt-0.5 font-medium text-[#111317]">
                      {user.createdAt}
                    </p>
                  </div>
                </div>

                <div className="flex flex-wrap gap-3">
                  <Link
                    href="/products"
                    className="inline-flex items-center gap-2 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] px-5 py-2.5 text-sm font-semibold text-white transition-colors"
                  >
                    <span>Browse Products</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <button
                    type="button"
                    onClick={() => setQuoteDrawerOpen(true)}
                    className="inline-flex items-center gap-2 rounded-xl border border-black/[0.12] bg-white hover:border-[#111317] px-5 py-2.5 text-sm font-semibold text-[#111317] transition-colors cursor-pointer"
                  >
                    <ClipboardList className="h-4 w-4 text-[#EA580C]" />
                    <span>Open Quote Basket</span>
                  </button>
                  <button
                    type="button"
                    onClick={logoutUser}
                    className="inline-flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 hover:bg-red-100 px-4 py-2.5 text-sm font-semibold text-red-700 transition-colors cursor-pointer"
                  >
                    <LogOut className="h-4 w-4" />
                    <span>Sign Out</span>
                  </button>
                </div>
              </div>
            ) : (
              <div>
                {/* Tab switcher */}
                <div className="inline-grid grid-cols-2 rounded-xl bg-[#F4F5F7] p-1 border border-black/[0.06] mb-6 w-full sm:w-auto">
                  <button
                    type="button"
                    onClick={() => switchMode("login")}
                    className={`inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2 text-sm font-semibold transition-all cursor-pointer ${
                      mode === "login"
                        ? "bg-white text-[#111317] shadow-xs"
                        : "text-[#4E535E] hover:text-[#111317]"
                    }`}
                  >
                    <LogIn className="h-4 w-4 text-[#EA580C]" />
                    <span>Sign In</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => switchMode("register")}
                    className={`inline-flex items-center justify-center gap-2 rounded-lg px-5 py-2 text-sm font-semibold transition-all cursor-pointer ${
                      mode === "register"
                        ? "bg-white text-[#111317] shadow-xs"
                        : "text-[#4E535E] hover:text-[#111317]"
                    }`}
                  >
                    <UserPlus className="h-4 w-4 text-[#EA580C]" />
                    <span>Register</span>
                  </button>
                </div>

                {enquiryNotice ? (
                  <div className="mb-5 rounded-xl border border-orange-200 bg-orange-50 px-4 py-3 text-xs sm:text-sm font-medium text-[#C2410C]">
                    Sign in or create a buyer account to finish sending your
                    enquiry.
                  </div>
                ) : null}

                {error ? (
                  <div className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs sm:text-sm font-medium text-red-700">
                    {error}
                  </div>
                ) : null}

                {info ? (
                  <div className="mb-5 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs sm:text-sm font-medium text-emerald-700">
                    {info}
                  </div>
                ) : null}

                {mode === "login" ? (
                  <form onSubmit={handleLoginSubmit} className="space-y-4">
                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <label className="block text-xs font-semibold text-[#4E535E]">
                          Email Address *
                        </label>
                        {loginOtpSent ? (
                          <button
                            type="button"
                            onClick={() => {
                              setLoginOtpSent(false);
                              setLoginOtp("");
                              setError("");
                              setInfo("");
                            }}
                            className="text-xs font-semibold text-[#EA580C] hover:underline cursor-pointer"
                          >
                            Change email
                          </button>
                        ) : null}
                      </div>
                      <div className="relative">
                        <Mail className="h-4 w-4 text-[#7C828E] absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="email"
                          required
                          readOnly={loginOtpSent}
                          autoComplete="email"
                          value={loginEmail}
                          onChange={(e) => setLoginEmail(e.target.value)}
                          placeholder="procurement@company.com"
                          className={`w-full rounded-xl border border-black/[0.12] pl-10 pr-4 py-2.5 text-sm text-[#111317] focus:border-[#EA580C] focus:outline-none ${
                            loginOtpSent
                              ? "bg-[#F4F5F7] text-[#4E535E]"
                              : "bg-[#F4F5F7]/50 focus:bg-white"
                          }`}
                        />
                      </div>
                    </div>

                    {loginOtpSent ? (
                      <div>
                        <div className="flex items-center justify-between mb-1.5">
                          <label className="block text-xs font-semibold text-[#4E535E]">
                            6-Digit Email OTP *
                          </label>
                          <button
                            type="button"
                            disabled={resending}
                            onClick={() => handleResendOtp("login")}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#EA580C] hover:underline disabled:opacity-60 cursor-pointer"
                          >
                            <RefreshCw
                              className={`h-3 w-3 ${resending ? "animate-spin" : ""}`}
                            />
                            <span>
                              {resending ? "Sending..." : "Resend OTP"}
                            </span>
                          </button>
                        </div>
                        <div className="relative">
                          <KeyRound className="h-4 w-4 text-[#7C828E] absolute left-3.5 top-1/2 -translate-y-1/2" />
                          <input
                            type="text"
                            inputMode="numeric"
                            pattern="[0-9]{6}"
                            maxLength={6}
                            required
                            autoFocus
                            autoComplete="one-time-code"
                            value={loginOtp}
                            onChange={(e) =>
                              setLoginOtp(
                                e.target.value.replace(/\D/g, "").slice(0, 6)
                              )
                            }
                            placeholder="Enter 6-digit OTP"
                            className="w-full rounded-xl border border-black/[0.12] bg-[#F4F5F7]/50 focus:bg-white pl-10 pr-4 py-2.5 text-sm font-mono tracking-[0.25em] text-[#111317] focus:border-[#EA580C] focus:outline-none"
                          />
                        </div>
                      </div>
                    ) : (
                      <p className="text-xs text-[#7C828E]">
                        We will send a one-time 6-digit verification code to
                        your email. No password needed.
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] px-6 py-3 text-sm font-semibold text-white transition-colors disabled:opacity-60 cursor-pointer"
                    >
                      <LogIn className="h-4 w-4" />
                      <span>
                        {submitting
                          ? loginOtpSent
                            ? "Verifying OTP..."
                            : "Sending OTP..."
                          : loginOtpSent
                            ? "Verify & Sign In"
                            : "Send OTP to Email"}
                      </span>
                    </button>

                    <p className="text-center text-xs text-[#7C828E] pt-2">
                      New to NEXOLITE?{" "}
                      <button
                        type="button"
                        onClick={() => switchMode("register")}
                        className="font-semibold text-[#EA580C] hover:underline cursor-pointer"
                      >
                        Create a buyer account
                      </button>
                    </p>
                  </form>
                ) : (
                  <form onSubmit={handleRegisterSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-[#4E535E] mb-1.5">
                          Full Name *
                        </label>
                        <div className="relative">
                          <User className="h-4 w-4 text-[#7C828E] absolute left-3.5 top-1/2 -translate-y-1/2" />
                          <input
                            type="text"
                            required
                            readOnly={registerOtpSent}
                            autoComplete="name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Rajesh Verma"
                            className={`w-full rounded-xl border border-black/[0.12] pl-10 pr-4 py-2.5 text-sm text-[#111317] focus:border-[#EA580C] focus:outline-none ${
                              registerOtpSent
                                ? "bg-[#F4F5F7] text-[#4E535E]"
                                : "bg-[#F4F5F7]/50 focus:bg-white"
                            }`}
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#4E535E] mb-1.5">
                          Company / Airline / MRO
                        </label>
                        <div className="relative">
                          <Building2 className="h-4 w-4 text-[#7C828E] absolute left-3.5 top-1/2 -translate-y-1/2" />
                          <input
                            type="text"
                            readOnly={registerOtpSent}
                            autoComplete="organization"
                            value={company}
                            onChange={(e) => setCompany(e.target.value)}
                            placeholder="Organization name"
                            className={`w-full rounded-xl border border-black/[0.12] pl-10 pr-4 py-2.5 text-sm text-[#111317] focus:border-[#EA580C] focus:outline-none ${
                              registerOtpSent
                                ? "bg-[#F4F5F7] text-[#4E535E]"
                                : "bg-[#F4F5F7]/50 focus:bg-white"
                            }`}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <div className="flex items-center justify-between mb-1.5">
                          <label className="block text-xs font-semibold text-[#4E535E]">
                            Work Email *
                          </label>
                          {registerOtpSent ? (
                            <button
                              type="button"
                              onClick={() => {
                                setRegisterOtpSent(false);
                                setRegisterOtp("");
                                setError("");
                                setInfo("");
                              }}
                              className="text-xs font-semibold text-[#EA580C] hover:underline cursor-pointer"
                            >
                              Edit details
                            </button>
                          ) : null}
                        </div>
                        <div className="relative">
                          <Mail className="h-4 w-4 text-[#7C828E] absolute left-3.5 top-1/2 -translate-y-1/2" />
                          <input
                            type="email"
                            required
                            readOnly={registerOtpSent}
                            autoComplete="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@company.com"
                            className={`w-full rounded-xl border border-black/[0.12] pl-10 pr-4 py-2.5 text-sm text-[#111317] focus:border-[#EA580C] focus:outline-none ${
                              registerOtpSent
                                ? "bg-[#F4F5F7] text-[#4E535E]"
                                : "bg-[#F4F5F7]/50 focus:bg-white"
                            }`}
                          />
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#4E535E] mb-1.5">
                          Phone / WhatsApp
                        </label>
                        <div className="relative">
                          <Phone className="h-4 w-4 text-[#7C828E] absolute left-3.5 top-1/2 -translate-y-1/2" />
                          <input
                            type="tel"
                            readOnly={registerOtpSent}
                            autoComplete="tel"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="+91 ..."
                            className={`w-full rounded-xl border border-black/[0.12] pl-10 pr-4 py-2.5 text-sm text-[#111317] focus:border-[#EA580C] focus:outline-none ${
                              registerOtpSent
                                ? "bg-[#F4F5F7] text-[#4E535E]"
                                : "bg-[#F4F5F7]/50 focus:bg-white"
                            }`}
                          />
                        </div>
                      </div>
                    </div>

                    {registerOtpSent ? (
                      <div>
                        <div className="flex items-center justify-between mb-1.5">
                          <label className="block text-xs font-semibold text-[#4E535E]">
                            6-Digit Email OTP *
                          </label>
                          <button
                            type="button"
                            disabled={resending}
                            onClick={() => handleResendOtp("register")}
                            className="inline-flex items-center gap-1 text-xs font-semibold text-[#EA580C] hover:underline disabled:opacity-60 cursor-pointer"
                          >
                            <RefreshCw
                              className={`h-3 w-3 ${resending ? "animate-spin" : ""}`}
                            />
                            <span>
                              {resending ? "Sending..." : "Resend OTP"}
                            </span>
                          </button>
                        </div>
                        <div className="relative">
                          <KeyRound className="h-4 w-4 text-[#7C828E] absolute left-3.5 top-1/2 -translate-y-1/2" />
                          <input
                            type="text"
                            inputMode="numeric"
                            pattern="[0-9]{6}"
                            maxLength={6}
                            required
                            autoFocus
                            autoComplete="one-time-code"
                            value={registerOtp}
                            onChange={(e) =>
                              setRegisterOtp(
                                e.target.value.replace(/\D/g, "").slice(0, 6)
                              )
                            }
                            placeholder="Enter 6-digit OTP"
                            className="w-full rounded-xl border border-black/[0.12] bg-[#F4F5F7]/50 focus:bg-white pl-10 pr-4 py-2.5 text-sm font-mono tracking-[0.25em] text-[#111317] focus:border-[#EA580C] focus:outline-none"
                          />
                        </div>
                      </div>
                    ) : (
                      <p className="text-xs text-[#7C828E]">
                        We will email a 6-digit verification OTP to confirm your
                        account. No password required.
                      </p>
                    )}

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] px-6 py-3 text-sm font-semibold text-white transition-colors disabled:opacity-60 cursor-pointer"
                    >
                      <UserPlus className="h-4 w-4" />
                      <span>
                        {submitting
                          ? registerOtpSent
                            ? "Verifying OTP..."
                            : "Sending OTP..."
                          : registerOtpSent
                            ? "Verify OTP & Create Account"
                            : "Send Verification OTP"}
                      </span>
                    </button>

                    <p className="text-center text-xs text-[#7C828E] pt-2">
                      Already registered?{" "}
                      <button
                        type="button"
                        onClick={() => switchMode("login")}
                        className="font-semibold text-[#EA580C] hover:underline cursor-pointer"
                      >
                        Sign in here
                      </button>
                    </p>
                  </form>
                )}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
