import type { Metadata } from "next";
import { RawHtml } from "@/components/site/RawHtml";
import { JsonLd } from "@/components/site/JsonLd";
import { html } from "@/content/about";
import { ORG_ID, absoluteUrl, breadcrumbJsonLd, pageMeta } from "@/lib/meta";
import { TEAM } from "@/lib/team";

const DESCRIPTION =
  "The people behind Investor Signals: a private investor network that personally introduces founders and fund managers to the individual investors, family offices and funds who want to meet them.";

export const metadata: Metadata = pageMeta({ path: "/about", title: "About", description: DESCRIPTION });

/**
 * People shown on the live About page, with the titles the page gives them.
 * LinkedIn URLs come from src/lib/team.ts (already in the repo).
 */
const ABOUT_PEOPLE: { name: string; jobTitle: string }[] = [
  { name: "Jordan Goldberg", jobTitle: "Senior Advisor" },
  { name: "Bryce Holloway", jobTitle: "Chief Executive Officer" },
  { name: "Zain Yaqub", jobTitle: "Co-Founder" },
  { name: "Chayce Lucca", jobTitle: "Managing Director, Thomas Capital Holdings" },
];

const peopleJsonLd = {
  "@context": "https://schema.org",
  "@type": "AboutPage",
  "@id": absoluteUrl("/about"),
  url: absoluteUrl("/about"),
  name: "About Investor Signals",
  about: { "@id": ORG_ID },
  mainEntity: ABOUT_PEOPLE.map(({ name, jobTitle }) => {
    const member = TEAM.find((t) => t.name === name);
    return {
      "@type": "Person",
      name,
      jobTitle,
      ...(member?.photo ? { image: absoluteUrl(member.photo) } : {}),
      ...(member?.linkedin ? { sameAs: [member.linkedin] } : {}),
      worksFor: { "@id": ORG_ID },
    };
  }),
};

export default function AboutPage() {
  return (
    <>
      <JsonLd data={peopleJsonLd} />
      <JsonLd data={breadcrumbJsonLd([{ name: "About", path: "/about" }])} />
      <RawHtml html={html} />
    </>
  );
}
