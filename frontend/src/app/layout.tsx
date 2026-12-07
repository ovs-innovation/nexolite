import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { BrandProvider } from "@/context/BrandContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { QuoteDrawer } from "@/components/QuoteDrawer";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-display",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "NEXOLITE — Aircraft Parts Store & B2B Enquiry Catalog",
  description:
    "Enquiry-based B2B aircraft parts catalog. Browse certified engine blades, carbon brakes, hydraulic actuators, titanium fasteners, and avionics rotables with FAA 8130-3 & EASA Form 1 traceability.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${inter.variable} ${jetbrainsMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-gray-900 font-sans selection:bg-orange-100 selection:text-gray-900">
        <BrandProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <QuoteDrawer />
        </BrandProvider>
      </body>
    </html>
  );
}
