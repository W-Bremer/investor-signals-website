import type { Metadata } from "next";
import { breadcrumbJsonLd, pageMeta } from "@/lib/meta";
import { RawHtml } from "@/components/site/RawHtml";
import { JsonLd } from "@/components/site/JsonLd";
import { IntroductionForm } from "@/components/forms/IntroductionForm";
import { BookingCalendar } from "@/components/forms/BookingCalendar";
import { html as intro } from "@/content/request_intro";

export const metadata: Metadata = pageMeta({
  path: "/request-an-introduction",
  title: "Request an Introduction",
  description:
    "Book a call with the team, or tell us about your raise in writing. We take on raises of $1M and up, and you will hear from us within one business day.",
});

const eyebrow = {
  margin: "0 0 22px",
  fontSize: 12,
  letterSpacing: "3px",
  textTransform: "uppercase" as const,
  color: "#8A6E45",
};

export default function RequestIntroductionPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Request an Introduction", path: "/request-an-introduction" }])} />
      <section
        className="ns"
        style={{
          maxWidth: 1320,
          margin: "0 auto",
          padding: "120px 40px 100px",
          display: "flex",
          flexWrap: "wrap",
          gap: 80,
          alignItems: "flex-start",
        }}
      >
        <RawHtml html={intro} className="ns-req-intro" />
        <div id="book" style={{ flex: "1 1 620px", minWidth: 0 }}>
          <p style={eyebrow}>Book a call with the team</p>
          <BookingCalendar />
        </div>
      </section>

      <section style={{ background: "#EFECE5" }}>
        <div className="ns" style={{ maxWidth: 1320, margin: "0 auto", padding: "100px 40px 120px" }}>
          <div style={{ maxWidth: 760 }}>
            <p style={eyebrow}>Prefer to write first?</p>
            <h2
              style={{
                margin: "0 0 40px",
                fontFamily: "var(--font-serif), Georgia, serif",
                fontWeight: 400,
                fontSize: 40,
                lineHeight: 1.1,
              }}
            >
              Tell us about your raise.
            </h2>
            <IntroductionForm />
          </div>
        </div>
      </section>
    </>
  );
}
