import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";
import { BrandProvider } from "@/context/BrandContext";
import { Navbar } from "@/components/Navbar";
import { Footer } from "@/components/Footer";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "NEXOLITE | One step shop — Industrial B2B Supply",
  description:
    "NEXOLITE is your one step shop for industrial lighting, electrical distribution, certified PPE, tools, and material handling equipment.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} h-full antialiased`}>
      <body className="min-h-full flex flex-col bg-white text-[#1F2937] font-sans">
        <BrandProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
        </BrandProvider>
      </body>
    </html>
  );
}
