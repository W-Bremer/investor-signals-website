import { Audience } from "@/components/edition/Audience";
import { pageMeta } from "@/lib/meta";
export const metadata = pageMeta(
  "/for-fund-managers",
  "LP & Family Office Introductions for Fund Managers",
  "Raising a first, second or third fund? Meet limited partners and family offices with a relevant mandate who have reviewed your strategy and asked to talk.",
);
export default function Page() {
  return <Audience kind="funds" />;
}
