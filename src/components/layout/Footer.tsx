import Link from "next/link";
import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { HideOn } from "@/components/site/HideOn";
import { Brand } from "@/components/edition/Brand";

const groups = [
  {
    title: "Work with us",
    links: [
      ["Founders", "/for-startups"],
      ["Fund managers", "/for-fund-managers"],
      ["Investors", "/for-investors"],
      ["Request an introduction", "/request-an-introduction"],
    ],
  },
  {
    title: "Discover",
    links: [
      ["About and team", "/about"],
      ["Our network", "/#network"],
      ["Stories", "/case-studies"],
      ["Events", "/events"],
      ["Insights", "/blog"],
      ["Newsletter", "/newsletter"],
    ],
  },
  {
    title: "Information",
    links: [
      ["FAQs", "/faq"],
      ["Disclosures", "/disclosures"],
      ["Privacy", "/privacy"],
      ["Terms", "/terms"],
      ["Text messages", "/sms-opt-in"],
    ],
  },
];
export function Footer() {
  return (
    <footer className="end">
      <HideOn paths={["/newsletter"]}>
        <section className="letters">
          <div className="wrap letter-row">
            <div>
              <h2 className="display">Investor Signals Weekly</h2>
              <p>What investors are looking for and what it means for your next raise.</p>
            </div>
            <NewsletterForm />
          </div>
        </section>
      </HideOn>
      <div className="wrap">
        <div className="foot-top">
          <div>
            <Brand />
            <p>
              A private investor network.
              <br />
              Miami, New York and London
            </p>
          </div>
          {groups.map(({ title, links }) => (
            <div key={title}>
              <h2>{title}</h2>
              {links.map(([label, href]) => (
                <Link href={href} key={href}>
                  {label}
                </Link>
              ))}
            </div>
          ))}
        </div>
        <div className="legal">
          <p>
            Investor Signals LLC provides introductions and advisory services. It is not a broker-dealer,
            investment adviser or funding portal, and does not solicit, recommend or negotiate investments.
            Firm names identify the affiliations of individual investors in our network and do not imply
            endorsement by those firms.
          </p>
          <p>© {new Date().getFullYear()} Investor Signals LLC</p>
        </div>
      </div>
    </footer>
  );
}
