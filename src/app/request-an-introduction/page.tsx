import Link from "next/link";
import { pageMeta } from "@/lib/meta";
import { RequestOptions } from "./RequestOptions";
import "./request.css";

export const metadata = pageMeta(
  "/request-an-introduction",
  "Request an introduction",
  "Raising $1M or more? Book a call or tell Investor Signals about your company or fund. We’ll discuss which investors could be a fit for your raise.",
);

export default function RequestPage() {
  return (
    <div className="wrap intro-request">
      <section className="intro-opening">
        <h1 className="display">Discuss your raise.</h1>
        <p>
          We work with founders and fund managers raising $1M or more. In 30 minutes, we’ll explore who you’d
          like to meet and whether our network fits.
        </p>
        <p className="intro-investor">
          Investing capital?{" "}
          <Link href="/for-investors" className="text-link">
            Join the network
          </Link>
        </p>
      </section>
      <RequestOptions />
      <figure className="intro-reference">
        <blockquote>
          “I wasn’t starting from zero every time, and that mattered more than having a volume of calls.”
        </blockquote>
        <figcaption>
          <Link href="/case-studies" className="text-link">
            Todd Bower
          </Link>
          <span>Founder, Bower Software</span>
        </figcaption>
      </figure>
    </div>
  );
}
