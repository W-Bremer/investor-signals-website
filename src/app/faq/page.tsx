import type { Metadata } from "next";
import { RawHtml } from "@/components/site/RawHtml";
import { html } from "@/content/faq";
import { FAQ_PAIRS } from "@/content/faq-items";

export const metadata: Metadata = {
  title: "Questions",
  description:
    "How the Investor Signals network works, who is in it, what size raises we take on, and what happens before an introduction is made.",
};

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
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }} />
      <RawHtml html={html} />
    </>
  );
}
