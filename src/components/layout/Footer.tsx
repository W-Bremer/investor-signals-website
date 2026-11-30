import Link from "next/link";
import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { HideOn } from "@/components/site/HideOn";

const WORK = [
  { href: "/for-startups", label: "Founders" },
  { href: "/for-fund-managers", label: "Fund Managers" },
  { href: "/request-an-introduction", label: "Request an introduction" },
];

const FIRM = [
  { href: "/about", label: "About and team" },
  { href: "/case-studies", label: "Stories" },
  { href: "/blog", label: "Insights" },
  { href: "/events", label: "Events" },
  { href: "/faq", label: "Questions" },
];

const LEGAL = [
  { href: "/newsletter", label: "Newsletter" },
  { href: "/sms-opt-in", label: "Text messages" },
  { href: "/disclosures", label: "Disclosures" },
  { href: "/privacy", label: "Privacy" },
  { href: "/terms", label: "Terms" },
];

export function Footer() {
  return (
    <footer className="ns">
      <HideOn paths={["/newsletter"]}>
      <section className="ns-newsband">
        <div className="ns-newsband-in">
          <div className="ns-newsband-copy">
            <p className="ns-eyebrow">The newsletter</p>
            <h2>Every week, in your inbox.</h2>
            <p>What investors are telling us, where capital is moving, and what it means for your next raise.</p>
          </div>
          <div className="ns-newsband-form">
            <NewsletterForm variant="inline" />
          </div>
        </div>
      </section>
      </HideOn>

      <div className="ns-foot">
        <div className="ns-foot-in">
          <div className="ns-foot-top">
            <div className="ns-foot-brand">
              <div className="ns-foot-name">Investor Signals</div>
              <div>A private investor network.</div>
              <div className="ns-foot-cities">
                <span>Miami</span>
                <span>New York</span>
                <span>London</span>
              </div>
            </div>
            <div className="ns-foot-cols">
              <div className="ns-foot-col">
                <span>Work with us</span>
                {WORK.map((l) => (
                  <Link key={l.href} href={l.href}>
                    {l.label}
                  </Link>
                ))}
              </div>
              <div className="ns-foot-col">
                <span>The firm</span>
                {FIRM.map((l) => (
                  <Link key={l.href} href={l.href}>
                    {l.label}
                  </Link>
                ))}
              </div>
              <div className="ns-foot-col">
                <span>More</span>
                {LEGAL.map((l) => (
                  <Link key={l.href} href={l.href}>
                    {l.label}
                  </Link>
                ))}
              </div>
            </div>
          </div>
          <p className="ns-foot-legal">
            Investor Signals LLC provides introductions and advisory services. It is not a
            broker-dealer, investment adviser or funding portal, and does not solicit, recommend or
            negotiate investments. Firm names identify the affiliations of individual investors in
            our network and do not imply endorsement by those firms.
          </p>
          <p className="ns-foot-copy">© {new Date().getFullYear()} Investor Signals LLC</p>
        </div>
      </div>
    </footer>
  );
}
