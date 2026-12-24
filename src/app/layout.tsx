import type { Metadata } from "next";
import { Analytics } from "@vercel/analytics/next";
import { Newsreader, Inter } from "next/font/google";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Enhance } from "@/components/site/Enhance";
import { JsonLd } from "@/components/site/JsonLd";
import { DEFAULT_OG_IMAGE, ORG_ID, SITE_URL, WEBSITE_ID, absoluteUrl } from "@/lib/meta";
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

const HOME_TITLE = "Investor Signals | Investor introductions for founders and fund managers";
const HOME_DESCRIPTION =
  "A private network of individual investors, family offices and funds, personally introduced to the founders and fund managers they want to meet. Miami, New York and London.";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: HOME_TITLE,
    template: "%s | Investor Signals",
  },
  description: HOME_DESCRIPTION,
  // Canonicals are set per page (pageMeta). A layout-level canonical would be
  // inherited by pages that do not set one, such as the unlisted package pages.
  alternates: {
    types: { "application/rss+xml": absoluteUrl("/feed.xml") },
  },
  openGraph: {
    type: "website",
    siteName: "Investor Signals",
    locale: "en_US",
    url: SITE_URL,
    title: HOME_TITLE,
    description:
      "Private capital, personally introduced. Individual investors, family offices and funds, introduced to the founders and fund managers they want to meet.",
    images: [{ ...DEFAULT_OG_IMAGE, url: absoluteUrl(DEFAULT_OG_IMAGE.url) }],
  },
  twitter: {
    card: "summary_large_image",
    title: HOME_TITLE,
    description:
      "Private capital, personally introduced. Individual investors, family offices and funds, introduced to the founders and fund managers they want to meet.",
    images: [absoluteUrl(DEFAULT_OG_IMAGE.url)],
  },
  robots: { index: true, follow: true },
};

const orgJsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "ProfessionalService",
      "@id": ORG_ID,
      name: "Investor Signals LLC",
      alternateName: "Investor Signals",
      url: SITE_URL,
      logo: {
        "@type": "ImageObject",
        url: absoluteUrl("/logo.png"),
      },
      image: absoluteUrl(DEFAULT_OG_IMAGE.url),
      description:
        "Investor introduction and fundraising advisory firm. Every introduction is accepted by the investor before it is booked.",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Miami",
        addressRegion: "FL",
        addressCountry: "US",
      },
      areaServed: "US",
      sameAs: ["https://www.linkedin.com/company/investorsignalsco"],
    },
    {
      "@type": "WebSite",
      "@id": WEBSITE_ID,
      url: SITE_URL,
      name: "Investor Signals",
      publisher: { "@id": ORG_ID },
      inLanguage: "en-US",
    },
  ],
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
        <JsonLd data={orgJsonLd} />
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
