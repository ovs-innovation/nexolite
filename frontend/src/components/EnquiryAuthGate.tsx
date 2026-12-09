"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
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
  const returnTo = encodeURIComponent(pathname);

  if (!authReady) {
    return (
      <p className="rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-600">
        Checking your account...
      </p>
    );
  }

  if (user) return <>{children}</>;

  return (
    <div className="rounded-xl border border-orange-200 bg-orange-50/70 p-5">
      <p className="text-sm font-semibold text-gray-900">
        Sign in or register before sending an enquiry.
      </p>
      <p className="mt-1 text-xs text-gray-600">
        Your account helps us identify and follow up on your request.
      </p>
      <div className="mt-4 flex flex-wrap gap-3">
        <Link
          href={`/login?next=${returnTo}`}
          onClick={onAuthNavigate}
          className="inline-flex items-center justify-center rounded-lg bg-[#EA580C] px-4 py-2 text-sm font-semibold text-white hover:bg-[#C2410C]"
        >
          Sign in
        </Link>
        <Link
          href={`/register?next=${returnTo}`}
          onClick={onAuthNavigate}
          className="inline-flex items-center justify-center rounded-lg border border-gray-300 bg-white px-4 py-2 text-sm font-semibold text-gray-900 hover:border-[#EA580C] hover:text-[#EA580C]"
        >
          Create account
        </Link>
      </div>
    </div>
  );
}
