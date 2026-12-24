import type { Metadata } from "next";
import { RawHtml } from "@/components/site/RawHtml";
import { JsonLd } from "@/components/site/JsonLd";
import { html } from "@/content/funds";
import { breadcrumbJsonLd, pageMeta } from "@/lib/meta";

const TITLE = "LP Introductions for Emerging Fund Managers";
const DESCRIPTION =
  "For managers raising a first, second or third fund: introductions to family offices and LPs whose mandate fits, confirmed before anything is scheduled.";

export const metadata: Metadata = pageMeta({ path: "/for-fund-managers", title: TITLE, description: DESCRIPTION });

export default function ForFundManagersPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "For Fund Managers", path: "/for-fund-managers" }])} />
      <RawHtml html={html} />
    </>
  );
}
