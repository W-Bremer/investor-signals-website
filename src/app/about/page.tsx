import type { Metadata } from "next";
import { RawHtml } from "@/components/site/RawHtml";
import { html } from "@/content/about";

export const metadata: Metadata = {
  title: "The Firm",
  description:
    "The people behind Investor Signals: a private investor network that personally introduces founders and fund managers to the individual investors, family offices and funds who want to meet them.",
};

export default function AboutPage() {
  return <RawHtml html={html} />;
}
