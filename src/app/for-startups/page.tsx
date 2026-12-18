import { Audience } from "@/components/edition/Audience";
import { pageMeta } from "@/lib/meta";
export const metadata = pageMeta(
  "/for-startups",
  "Warm Investor Introductions for Startup Founders",
  "Raising $1M or more? Meet angels, family offices and venture funds who have reviewed your deck. Prepare with investor briefings and pitch feedback.",
);
export default function Page() {
  return <Audience kind="founders" />;
}
