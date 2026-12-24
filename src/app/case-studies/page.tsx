import type { Metadata } from "next";
import { RawHtml } from "@/components/site/RawHtml";
import { JsonLd } from "@/components/site/JsonLd";
import { html } from "@/content/stories";
import { breadcrumbJsonLd, pageMeta } from "@/lib/meta";

const DESCRIPTION =
  "A small selection of the founders we have worked with, in their own words: what the process was like and where it left their raise.";

export const metadata: Metadata = pageMeta({ path: "/case-studies", title: "Client Stories", description: DESCRIPTION });

export default function CaseStudiesPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Client Stories", path: "/case-studies" }])} />
      <RawHtml html={html} />
    </>
  );
}
