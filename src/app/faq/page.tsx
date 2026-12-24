import type { Metadata } from "next";
import { RawHtml } from "@/components/site/RawHtml";
import { JsonLd } from "@/components/site/JsonLd";
import { html } from "@/content/faq";
import { FAQ_PAIRS } from "@/content/faq-items";
import { breadcrumbJsonLd, pageMeta } from "@/lib/meta";

const DESCRIPTION =
  "How the Investor Signals network works, who is in it, what size raises we take on, and what happens before an introduction is made.";

export const metadata: Metadata = pageMeta({
  path: "/faq",
  title: "FAQ: How Our Investor Introductions Work",
  description: DESCRIPTION,
});

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ_PAIRS.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

export default function FaqPage() {
  return (
    <>
      <JsonLd data={faqJsonLd} />
      <JsonLd data={breadcrumbJsonLd([{ name: "FAQ", path: "/faq" }])} />
      <RawHtml html={html} />
    </>
  );
}
