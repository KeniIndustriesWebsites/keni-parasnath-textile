import type { Metadata } from "next";
import { Playfair_Display, Poppins } from "next/font/google";
import "./globals.css";

import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { TopBar } from "@/components/TopBar";
import { company } from "@/lib/data";

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
  variable: "--font-sans",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://parasnath-textile.vercel.app"),
  title: {
    default: `${company.name} — Fabric Wholesaler & Trader | ${company.tagline}`,
    template: `%s · ${company.name}`,
  },
  description: company.description,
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
  openGraph: {
    type: "website",
    locale: "en_IN",
    title: `${company.name} — ${company.tagline}`,
    description: company.description,
    siteName: company.name,
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${playfair.variable} ${poppins.variable}`}>
      <body>
        <TopBar />
        <Header />
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}
