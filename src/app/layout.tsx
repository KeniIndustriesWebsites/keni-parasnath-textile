import type { Metadata, Viewport } from "next";
import { Fraunces, Hanken_Grotesk } from "next/font/google";
import "./globals.css";

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { TopBar } from "@/components/TopBar";
import {
  company,
  siteUrl,
  canonical,
  localBusinessJsonLd,
} from "@/lib/data";

// Distinctive pairing (not the over-used Playfair/Inter/Poppins default):
// Fraunces — a characterful optical serif for headings/accents,
// Hanken Grotesk — a warm, readable grotesk for body text.
const fraunces = Fraunces({
  subsets: ["latin"],
  style: ["normal", "italic"],
  variable: "--font-display",
  display: "swap",
});

const hanken = Hanken_Grotesk({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0a1f44",
};

const ogImage = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: `${company.name} — ${company.tagline}, Shahdara, Delhi`,
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: `${company.name} — Fabric Wholesaler & Trader | ${company.tagline}`,
    template: `%s · ${company.name}`,
  },
  description: company.description,
  applicationName: company.name,
  keywords: [
    "fabric wholesaler Delhi",
    "fabric trader Shahdara",
    "wholesale cotton fabric",
    "suiting shirting wholesale",
    "polyester fabric wholesale",
    "Parasnath Textile",
    "textile wholesale North East Delhi",
  ],
  authors: [{ name: company.name }],
  creator: company.name,
  publisher: company.name,
  alternates: { canonical: canonical("/") },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: canonical("/"),
    siteName: company.name,
    title: `${company.name} — ${company.tagline}`,
    description: company.description,
    images: [ogImage],
  },
  twitter: {
    card: "summary_large_image",
    title: `${company.name} — ${company.tagline}`,
    description: company.description,
    images: ["/opengraph-image"],
  },
  robots: { index: true, follow: true },
  category: "business",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const ldJson = localBusinessJsonLd();

  return (
    <html lang="en" className={`${fraunces.variable} ${hanken.variable}`}>
      <head>
        {/* Reveal content stays visible even if JS fails to load. */}
        <noscript>
          <style>{`.reveal{opacity:1 !important;transform:none !important}`}</style>
        </noscript>
      </head>
      <body>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(ldJson) }}
        />
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <TopBar />
        <Header />
        <main id="main" tabIndex={-1}>
          {children}
        </main>
        <Footer />
      </body>
    </html>
  );
}
