import type { Metadata } from "next";
import { Inter, JetBrains_Mono, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { BrandProvider } from "@/context/BrandContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";
import { QuoteDrawer } from "@/components/QuoteDrawer";
import { ScrollToTop } from "@/components/ScrollToTop";
import { CookieBanner } from "@/components/CookieBanner";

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
  title: "NEXOLITE Automotive Tape Division — Industrial & Aviation Consumables",
  description:
    "NEXOLITE Automotive Tape Division — Industrial tapes, adhesives, sealants, lubricants, and certified aviation & automotive consumables. Sonipat & New Delhi operations.",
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
      <body className="min-h-full flex flex-col bg-white text-[#111317] font-sans selection:bg-orange-100 selection:text-[#111317]">
        <BrandProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <QuoteDrawer />
          <ScrollToTop />
          <CookieBanner />
        </BrandProvider>
      </body>
    </html>
  );
}
