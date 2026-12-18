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
          like to meet and whether our network fits. If you write to us and there’s a fit, someone on our team
          will respond within one business day.
        </p>
        <p className="intro-investor">
          Investing capital?{" "}
          <Link href="/for-investors" className="text-link">
            Join the network
          </Link>
        </p>
      </section>
      <RequestOptions />
      <div>
        <section className="next-steps">
          <h2 className="display">What happens next?</h2>
          <ol>
            <li>
              <strong>A short call.</strong> We discuss your raise, its structure and what you need to close.
            </li>
            <li>
              <strong>Investor review.</strong> With your permission, we share your materials with investors
              who are actively looking for opportunities like yours.
            </li>
            <li>
              <strong>A personal introduction.</strong> You get a briefing on each investor who asks to meet.
            </li>
          </ol>
        </section>
        <figure className="intro-reference">
          <blockquote>
            “I wasn’t starting from zero every time, and that mattered more than having a volume of calls.”
          </blockquote>
          <figcaption>
            <Link href="/case-studies#bower" className="text-link">
              Todd Bower
            </Link>
            <span>Founder, Bower Software</span>
          </figcaption>
        </figure>
      </div>
    </div>
  );
}
