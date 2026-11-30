import type { Metadata } from "next";
import { RawHtml } from "@/components/site/RawHtml";
import { html } from "@/content/startups";

export const metadata: Metadata = {
  title: "For Founders",
  description:
    "For companies raising $1M and up, early stage through growth: introductions to investors in market for your raise, confirmed before anything is scheduled.",
};

export default function ForStartupsPage() {
  return <RawHtml html={html} />;
}
