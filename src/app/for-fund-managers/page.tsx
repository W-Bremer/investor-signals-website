import type { Metadata } from "next";
import { RawHtml } from "@/components/site/RawHtml";
import { html } from "@/content/funds";

export const metadata: Metadata = {
  title: "For Fund Managers",
  description:
    "For managers raising a first, second or third fund: introductions to family offices and LPs whose mandate fits, confirmed before anything is scheduled.",
};

export default function ForFundManagersPage() {
  return <RawHtml html={html} />;
}
