import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import localFont from "next/font/local";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { origin, preview } from "@/lib/meta";
import "./globals.css";
import "./edition.css";
import "./network.css";

const serif = localFont({
  src: [
    { path: "../fonts/source-serif.woff2", weight: "200 900", style: "normal" },
    { path: "../fonts/source-italic.woff2", weight: "200 900", style: "italic" },
  ],
  variable: "--font-serif",
  display: "swap",
  adjustFontFallback: "Times New Roman",
});
const sans = localFont({
  src: "../fonts/inter.woff2",
  weight: "100 900",
  variable: "--font-sans",
  display: "swap",
});
export const viewport: Viewport = { themeColor: "#10242d" };
export const metadata: Metadata = {
  metadataBase: new URL(preview && process.env.VERCEL_URL ? "https://" + process.env.VERCEL_URL : origin),
  title: { default: "Investor Signals", template: "%s | Investor Signals" },
  description:
    "Private investor introductions for founders and fund managers. Investors read your materials and ask to meet before a call goes on your calendar.",
  robots: { index: !preview, follow: !preview },
};
const identity = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": origin + "/#firm",
      name: "Investor Signals",
      legalName: "Investor Signals LLC",
      url: origin,
      logo: origin + "/icon.svg",
      description: "Private investor introductions and fundraising advisory for founders and fund managers.",
      address: {
        "@type": "PostalAddress",
        addressLocality: "Miami",
        addressRegion: "FL",
        addressCountry: "US",
      },
    },
    {
      "@type": "WebSite",
      "@id": origin + "/#website",
      url: origin,
      name: "Investor Signals",
      publisher: { "@id": origin + "/#firm" },
    },
  ],
};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" className={serif.variable + " " + sans.variable}>
      <body className="font-sans antialiased">
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(identity) }} />
        <a href="#main" className="skip-site">
          Skip to content
        </a>
        <Header />
        <main id="main">{children}</main>
        <Footer />
        <Analytics />
      </body>
    </html>
  );
}
