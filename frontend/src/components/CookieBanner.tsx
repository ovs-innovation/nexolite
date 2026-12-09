"use client";

import React, { useEffect, useState } from "react";

const STORAGE_KEY = "nexolite-cookies-accepted";

export function CookieBanner() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    try {
      if (!localStorage.getItem(STORAGE_KEY)) setOpen(true);
    } catch {
      setOpen(true);
    }
  }, []);

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-[60] flex items-center justify-center bg-black/35 p-4">
      <div className="w-full max-w-md rounded-2xl bg-[#e8e4f5] px-6 py-7 text-center shadow-xl">
        <p className="text-sm leading-relaxed text-[#333]">
          We use cookies to improve your experience, analyze traffic, and
          personalize content. Click Accept to continue browsing NEXOLITE.
        </p>
        <button
          type="button"
          onClick={() => {
            try {
              localStorage.setItem(STORAGE_KEY, "1");
            } catch {
              /* ignore */
            }
            setOpen(false);
          }}
          className="mt-5 inline-flex min-w-[120px] items-center justify-center rounded-md bg-[#2ecc71] px-6 py-2.5 text-sm font-bold text-white hover:bg-[#27ae60] transition-colors cursor-pointer"
        >
          Accept
        </button>
      </div>
    </div>
  );
}
