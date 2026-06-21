import type { Metadata } from "next";
import { Fraunces, Inter } from "next/font/google";
import "./globals.css";
import SmoothScroll from "@/components/layout/SmoothScroll";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  style: ["normal", "italic"],
  axes: ["opsz", "SOFT", "WONK"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://aevia-ebon.vercel.app"),
  title: {
    default: "Aevia — Physician-Guided Longevity",
    template: "%s · Aevia",
  },
  description:
    "Aevia is a physician-guided longevity practice. Personalized peptide and metabolic protocols, formulated by doctors and dispensed by U.S. pharmacies — delivered to your door.",
  keywords: [
    "longevity",
    "peptide therapy",
    "GLP-1",
    "metabolic health",
    "telehealth",
    "physician guided",
  ],
  openGraph: {
    title: "Aevia — The science of living well, longer.",
    description:
      "Physician-guided longevity protocols, personalized to your biology and delivered to your door.",
    type: "website",
    siteName: "Aevia",
  },
  icons: {
    icon: [{ url: "/favicon.svg", type: "image/svg+xml" }],
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${inter.variable} h-full`}
    >
      <body className="min-h-full grain">
        <SmoothScroll>
          <Header />
          <main>{children}</main>
          <Footer />
        </SmoothScroll>
      </body>
    </html>
  );
}
