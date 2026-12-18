import { pageMeta } from "@/lib/meta";
import { Close, Questions, Trail } from "@/components/edition/Sections";
export const metadata = pageMeta(
  "/faq",
  "Investor Introductions FAQ",
  "Learn how investor introductions work, which companies and funds qualify, how flat fees work and what to bring to a call with Investor Signals.",
);
export default function Page() {
  return (
    <>
      <Trail name="FAQs" route="/faq" />
      <Questions full />
      <Close />
    </>
  );
}
