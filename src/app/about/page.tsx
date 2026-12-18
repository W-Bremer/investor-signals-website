import Image from "next/image";
import Link from "next/link";
import { Close, Trail } from "@/components/edition/Sections";
import { pageMeta } from "@/lib/meta";
import { TEAM } from "@/lib/team";

const people = [
  {
    key: 2,
    role: "Senior Advisor",
    bio: "Jordan co-founded stickK and leads Frago Investments, an angel group. An applied behavioral scientist and early-stage investor, he lectures in MBA programs at NYU and Wharton.",
  },
  {
    key: 0,
    role: "Chief Executive Officer",
    bio: "Bryce began in biotech and wearables, helping startups speak to investors who understood the science. He now leads the firm and its relationships with founders and investors.",
  },
  {
    key: 1,
    role: "Co-Founder",
    bio: "Zain has founded and exited four companies. He has built fundraising infrastructure for more than 500 companies and works with early-stage investors.",
  },
  {
    key: 5,
    role: "Managing Director, Thomas Capital Holdings",
    bio: "Chayce leads the equity practice at Thomas Capital Holdings. He founded Synapse Network, our partner network for fund managers, LPs and family offices.",
  },
];
export const metadata = pageMeta(
  "/about",
  "About Our Investor Relations Team",
  "Meet the Investor Signals team in Miami, New York and London. Learn who reviews each opportunity and makes introductions for founders and fund managers.",
);
export default function Page() {
  return (
    <>
      <Trail route="/about" name="Our firm" />
      <div className="wrap">
        <header className="page-opening">
          <h1 className="display">The firm behind each introduction.</h1>
          <p className="prose-copy">
            From our headquarters in Miami and offices in New York and London, we get to know both sides of a
            raise. The person making your introduction can tell you why you should meet.
          </p>
        </header>
        <Image
          priority
          className="wide-event firm-photo"
          src="/signal-nyc/signal-nyc-team.jpg"
          alt="The Investor Signals team at Reserve Padel in New York"
          width={2000}
          height={1333}
          sizes="90vw"
        />
        <section className="section-space">
          <h2 className="display">Meet the team</h2>
          <div className="portraits">
            {people.map(({ key, role, bio }) => {
              const { name, photo, linkedin } = TEAM[key];
              return (
                <article key={key}>
                  <Image
                    src={photo}
                    alt={name}
                    width={600}
                    height={600}
                    sizes="(max-width:560px) 90vw, (max-width:950px) 42vw, 21vw"
                  />
                  <h3>{name}</h3>
                  <p>{role}</p>
                  <p>{bio}</p>
                  {linkedin && (
                    <a
                      className="text-link"
                      href={linkedin}
                      aria-label={name + " on LinkedIn"}
                      target="_blank"
                      rel="noopener"
                    >
                      LinkedIn
                    </a>
                  )}
                </article>
              );
            })}
          </div>
        </section>
        <section className="firm-note">
          <h2 className="display">Our role in a raise</h2>
          <div>
            <p className="body-type">
              We review your materials, make introductions and help you prepare for the meetings. You handle
              investment decisions and negotiations directly. Our fee stays fixed regardless of whether an
              investment takes place.
            </p>
            <div className="pair">
              <Link href="/disclosures" className="text-link">
                Read our disclosures
              </Link>
              <Link href="/events" className="text-link">
                Our events
              </Link>
            </div>
          </div>
        </section>
      </div>
      <Close />
    </>
  );
}
