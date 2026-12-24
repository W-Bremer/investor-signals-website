import type { Metadata } from "next";
import { RawHtml } from "@/components/site/RawHtml";
import { html } from "@/content/home";
import { pageMeta } from "@/lib/meta";

export const metadata: Metadata = pageMeta({
  path: "/",
  title: "Investor Signals | Investor introductions for founders and fund managers",
  description:
    "A private network of individual investors, family offices and funds, personally introduced to the founders and fund managers they want to meet. Miami, New York and London.",
  absoluteTitle: true,
});

export default function HomePage() {
  return <RawHtml html={html} />;
}
