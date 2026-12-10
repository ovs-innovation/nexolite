"use client";

import React from "react";
import { usePathname, useRouter } from "next/navigation";
import { useBrand } from "@/context/BrandContext";

export function EnquiryAuthGate({
  children,
  onAuthNavigate,
}: {
  children: React.ReactNode;
  onAuthNavigate?: () => void;
}) {
  const { user, authReady } = useBrand();
  const pathname = usePathname() || "/";
  const router = useRouter();

  const handleSubmitCapture = (e: React.FormEvent<HTMLDivElement>) => {
    const hasToken =
      typeof window !== "undefined" &&
      Boolean(window.localStorage.getItem("nexolite_user_jwt"));

    if (user || (!authReady && hasToken)) {
      return;
    }

    e.preventDefault();
    e.stopPropagation();
    onAuthNavigate?.();

    const currentPath =
      typeof window !== "undefined"
        ? `${window.location.pathname}${window.location.search}`
        : pathname;

    router.push(
      `/login?next=${encodeURIComponent(currentPath)}&reason=enquiry`,
    );
  };

  return <div onSubmitCapture={handleSubmitCapture}>{children}</div>;
}
