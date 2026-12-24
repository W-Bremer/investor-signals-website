import type { Metadata } from "next";
import { RawHtml } from "@/components/site/RawHtml";
import { JsonLd } from "@/components/site/JsonLd";
import { html } from "@/content/startups";
import { breadcrumbJsonLd, pageMeta } from "@/lib/meta";

const TITLE = "Investor Introductions for Founders Raising $1M+";
const DESCRIPTION =
  "For companies raising $1M and up, early stage through growth: introductions to investors in market for your raise, confirmed before anything is scheduled.";

export const metadata: Metadata = pageMeta({ path: "/for-startups", title: TITLE, description: DESCRIPTION });

export default function ForStartupsPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "For Founders", path: "/for-startups" }])} />
      <RawHtml html={html} />
    </>
  );
}
