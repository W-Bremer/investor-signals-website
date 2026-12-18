import Image from "next/image";
import Link from "next/link";
import { Close, Trail } from "@/components/edition/Sections";
import { pageMeta } from "@/lib/meta";
import { Team } from "@/components/edition/Team";
import { Offices } from "@/components/edition/LocalTime";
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
        <Offices />
        <Team />
        <section className="firm-note">
          <h2 className="display">Our role in a raise</h2>
          <div>
            <p className="body-type">
              A member of our team reads your materials and decides who should see them. We make each
              introduction individually. We never send a mass pitch or put your raise in a public deal
              directory.
            </p>
            <p className="body-type">
              Investors join by signed agreement. Every quarter we ask what they want to see and where they’ve
              finished investing. We only share your materials with your permission.
            </p>
            <p className="body-type">
              We help you prepare for the meetings. You handle investment decisions and negotiations directly.
              Our fee stays fixed regardless of whether an investment takes place.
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
