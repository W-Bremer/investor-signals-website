import { Audience } from "@/components/edition/Audience";
import { pageMeta } from "@/lib/meta";
export const metadata = pageMeta(
  "/for-investors",
  "Join the Private Investor Network",
  "Join Investor Signals as an angel, family office, syndicate or fund. Review companies and funds that match your interests and choose whom to meet.",
);
export default function Page() {
  return <Audience kind="investors" />;
}
