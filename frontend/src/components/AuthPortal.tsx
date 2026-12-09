"use client";

import React, { useState } from "react";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  CheckCircle2,
  ClipboardList,
  Eye,
  EyeOff,
  Lock,
  LogIn,
  LogOut,
  Mail,
  Phone,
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
    loginUser,
    registerUser,
    logoutUser,
    setQuoteDrawerOpen,
  } = useBrand();

  const [mode, setMode] = useState<"login" | "register">(initialMode);
  const [showPassword, setShowPassword] = useState(false);

  // Login fields
  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");

  // Register fields
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState("");

  const switchMode = (next: "login" | "register") => {
    setMode(next);
    setError("");
    setShowPassword(false);
  };

  const handleLoginSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!loginEmail.trim() || !loginPassword) {
      setError("Please enter your email and password.");
      return;
    }
    setSubmitting(true);
    try {
      await loginUser(loginEmail.trim(), loginPassword);
      setLoginPassword("");
      redirectAfterAuth();
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to sign in");
    } finally {
      setSubmitting(false);
    }
  };

  const handleRegisterSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    if (!name.trim() || !email.trim() || !password) {
      setError("Full name, email, and password are required.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }
    setSubmitting(true);
    try {
      await registerUser({
        name: name.trim(),
        company: company.trim(),
        email: email.trim(),
        phone: phone.trim(),
        password,
      });
      setPassword("");
      setConfirmPassword("");
      redirectAfterAuth();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to create account"
      );
    } finally {
      setSubmitting(false);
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

                {error ? (
                  <div className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-xs sm:text-sm font-medium text-red-700">
                    {error}
                  </div>
                ) : null}

                {mode === "login" ? (
                  <form onSubmit={handleLoginSubmit} className="space-y-4">
                    <div>
                      <label className="block text-xs font-semibold text-[#4E535E] mb-1.5">
                        Email Address *
                      </label>
                      <div className="relative">
                        <Mail className="h-4 w-4 text-[#7C828E] absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type="email"
                          required
                          autoComplete="email"
                          value={loginEmail}
                          onChange={(e) => setLoginEmail(e.target.value)}
                          placeholder="procurement@company.com"
                          className="w-full rounded-xl border border-black/[0.12] bg-[#F4F5F7]/50 focus:bg-white pl-10 pr-4 py-2.5 text-sm text-[#111317] focus:border-[#EA580C] focus:outline-none"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-[#4E535E] mb-1.5">
                        Password *
                      </label>
                      <div className="relative">
                        <Lock className="h-4 w-4 text-[#7C828E] absolute left-3.5 top-1/2 -translate-y-1/2" />
                        <input
                          type={showPassword ? "text" : "password"}
                          required
                          autoComplete="current-password"
                          value={loginPassword}
                          onChange={(e) => setLoginPassword(e.target.value)}
                          placeholder="Enter your password"
                          className="w-full rounded-xl border border-black/[0.12] bg-[#F4F5F7]/50 focus:bg-white pl-10 pr-11 py-2.5 text-sm text-[#111317] focus:border-[#EA580C] focus:outline-none"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword((v) => !v)}
                          aria-label={
                            showPassword ? "Hide password" : "Show password"
                          }
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-[#7C828E] hover:text-[#111317] cursor-pointer"
                        >
                          {showPassword ? (
                            <EyeOff className="h-4 w-4" />
                          ) : (
                            <Eye className="h-4 w-4" />
                          )}
                        </button>
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] px-6 py-3 text-sm font-semibold text-white transition-colors disabled:opacity-60 cursor-pointer"
                    >
                      <LogIn className="h-4 w-4" />
                      <span>{submitting ? "Signing in..." : "Sign In"}</span>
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
                            autoComplete="name"
                            value={name}
                            onChange={(e) => setName(e.target.value)}
                            placeholder="Rajesh Verma"
                            className="w-full rounded-xl border border-black/[0.12] bg-[#F4F5F7]/50 focus:bg-white pl-10 pr-4 py-2.5 text-sm text-[#111317] focus:border-[#EA580C] focus:outline-none"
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
                            autoComplete="organization"
                            value={company}
                            onChange={(e) => setCompany(e.target.value)}
                            placeholder="Organization name"
                            className="w-full rounded-xl border border-black/[0.12] bg-[#F4F5F7]/50 focus:bg-white pl-10 pr-4 py-2.5 text-sm text-[#111317] focus:border-[#EA580C] focus:outline-none"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-[#4E535E] mb-1.5">
                          Work Email *
                        </label>
                        <div className="relative">
                          <Mail className="h-4 w-4 text-[#7C828E] absolute left-3.5 top-1/2 -translate-y-1/2" />
                          <input
                            type="email"
                            required
                            autoComplete="email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            placeholder="you@company.com"
                            className="w-full rounded-xl border border-black/[0.12] bg-[#F4F5F7]/50 focus:bg-white pl-10 pr-4 py-2.5 text-sm text-[#111317] focus:border-[#EA580C] focus:outline-none"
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
                            autoComplete="tel"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="+91 ..."
                            className="w-full rounded-xl border border-black/[0.12] bg-[#F4F5F7]/50 focus:bg-white pl-10 pr-4 py-2.5 text-sm text-[#111317] focus:border-[#EA580C] focus:outline-none"
                          />
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-[#4E535E] mb-1.5">
                          Password * (min. 6 characters)
                        </label>
                        <div className="relative">
                          <Lock className="h-4 w-4 text-[#7C828E] absolute left-3.5 top-1/2 -translate-y-1/2" />
                          <input
                            type={showPassword ? "text" : "password"}
                            required
                            minLength={6}
                            autoComplete="new-password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Create password"
                            className="w-full rounded-xl border border-black/[0.12] bg-[#F4F5F7]/50 focus:bg-white pl-10 pr-11 py-2.5 text-sm text-[#111317] focus:border-[#EA580C] focus:outline-none"
                          />
                          <button
                            type="button"
                            onClick={() => setShowPassword((v) => !v)}
                            aria-label={
                              showPassword ? "Hide password" : "Show password"
                            }
                            className="absolute right-3 top-1/2 -translate-y-1/2 text-[#7C828E] hover:text-[#111317] cursor-pointer"
                          >
                            {showPassword ? (
                              <EyeOff className="h-4 w-4" />
                            ) : (
                              <Eye className="h-4 w-4" />
                            )}
                          </button>
                        </div>
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-[#4E535E] mb-1.5">
                          Confirm Password *
                        </label>
                        <div className="relative">
                          <Lock className="h-4 w-4 text-[#7C828E] absolute left-3.5 top-1/2 -translate-y-1/2" />
                          <input
                            type={showPassword ? "text" : "password"}
                            required
                            minLength={6}
                            autoComplete="new-password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            placeholder="Re-enter password"
                            className="w-full rounded-xl border border-black/[0.12] bg-[#F4F5F7]/50 focus:bg-white pl-10 pr-4 py-2.5 text-sm text-[#111317] focus:border-[#EA580C] focus:outline-none"
                          />
                        </div>
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={submitting}
                      className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#EA580C] hover:bg-[#C2410C] px-6 py-3 text-sm font-semibold text-white transition-colors disabled:opacity-60 cursor-pointer"
                    >
                      <UserPlus className="h-4 w-4" />
                      <span>
                        {submitting ? "Creating account..." : "Create Account"}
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
