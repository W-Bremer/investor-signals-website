import { Process, Pathways, Gather, Questions, Close } from "@/components/edition/Sections";
import { Network } from "@/components/edition/Network";
import { Stage } from "@/components/edition/Stage";
import { Affiliations } from "@/components/edition/Affiliations";
import { Testimonials } from "@/components/edition/Testimonials";
import { Team } from "@/components/edition/Team";
import { pageMeta } from "@/lib/meta";

export const metadata = pageMeta(
  "/",
  "Investor Introductions for Founders & Funds",
  "Meet investors who have reviewed your raise and asked to speak. Personal introductions to angels, family offices and funds for founders and fund managers.",
);
export default function HomePage() {
  return (
    <>
      <Stage />
      <Affiliations />
      <Process />
      <Network />
      <Testimonials />
      <Gather />
      <Team home />
      <Pathways />
      <Questions />
      <Close />
    </>
  );
}
