import type { Metadata } from "next";
import { RawHtml } from "@/components/site/RawHtml";
import { html } from "@/content/stories";

export const metadata: Metadata = {
  title: "Stories",
  description:
    "A small selection of the founders we have worked with, in their own words: what the process was like and where it left their raise.",
};

export default function CaseStudiesPage() {
  return <RawHtml html={html} />;
}
