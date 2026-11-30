import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Newsreader, Inter } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Enhance } from "@/components/site/Enhance";
import "./globals.css";

const serif = Newsreader({
  subsets: ["latin"],
  style: ["normal", "italic"],
  axes: ["opsz"],
  adjustFontFallback: false,
  variable: "--font-serif",
  display: "swap",
});

const sans = Inter({
  subsets: ["latin"],
  variable: "--font-sans",
  display: "swap",
});

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://investorsignals.co";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "Investor Signals | A private investor network",
    template: "%s | Investor Signals",
  },
  description:
    "A private network of individual investors, family offices and funds, personally introduced to the founders and fund managers they want to meet. Miami, New York and London.",
  openGraph: {
    type: "website",
    siteName: "Investor Signals",
    url: SITE_URL,
    title: "Investor Signals | A private investor network",
    description:
      "Private capital, personally introduced. Individual investors, family offices and funds, introduced to the founders and fund managers they want to meet.",
    images: [{ url: "/og.jpg", width: 1200, height: 630, alt: "Investor Signals" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Investor Signals | A private investor network",
    description:
      "Private capital, personally introduced. Individual investors, family offices and funds, introduced to the founders and fund managers they want to meet.",
    images: ["/og.jpg"],
  },
  robots: { index: true, follow: true },
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: "Investor Signals LLC",
  url: SITE_URL,
  description:
    "Investor introduction and fundraising advisory firm. Every introduction is accepted by the investor before it is booked.",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Miami",
    addressRegion: "FL",
    addressCountry: "US",
  },
  areaServed: "US",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={`no-js ${serif.variable} ${sans.variable}`}>
      <body className="grain min-h-screen font-sans antialiased">
        <script
          dangerouslySetInnerHTML={{
            __html: "document.documentElement.classList.replace('no-js','js');",
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
        <a
          href="#main"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:bg-navy focus:px-4 focus:py-2 focus:text-paper"
        >
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Enhance />
        <Analytics />
      </body>
    </html>
  );
}
