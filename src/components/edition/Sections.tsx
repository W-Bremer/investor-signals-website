import Image from "next/image";
import Link from "next/link";
import { FAQ_PAIRS } from "@/content/faq-items";
import { SIGNAL_NYC, TOUR_EVENTS, REQUEST_INVITE_URL, FLICKR_ALBUM_URL } from "@/lib/signal-nyc";
import { origin } from "@/lib/meta";
export const request = "/request-an-introduction";
export const fundRequest = request + "?about=fund-manager";
export const join =
  "mailto:bryce@investorsignals.co?subject=Joining%20the%20Investor%20Signals%20network&body=Hi%20Bryce%2C%0A%0AI%E2%80%99d%20like%20to%20discuss%20joining%20the%20investor%20network.%0A%0AInvestment%20focus%3A%20%0AStage%3A%20%0ATypical%20check%20size%3A%20%0A";
export function Schema({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c"),
      }}
    />
  );
}
export function Trail({ name, route }: { name: string; route: string }) {
  return (
    <Schema
      data={{
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Investor Signals", item: origin + "/" },
          { "@type": "ListItem", position: 2, name, item: origin + route },
        ],
      }}
    />
  );
}
export function Process({ audience }: { audience?: "funds" | "founders" }) {
  const fund = audience === "funds";
  return (
    <section className="wrap section-space process" id="process">
      <figure className="reportage">
        <Image
          src={SIGNAL_NYC.talkingShop.src}
          width={2000}
          height={1333}
          sizes="(max-width:760px) 92vw, 44vw"
          alt={SIGNAL_NYC.talkingShop.alt}
        />
        <figcaption>
          Signal NYC <span>October 15, 2026 · Hudson Yards</span>
        </figcaption>
      </figure>
      <div>
        <h2 className="display">Before the first meeting.</h2>
        <div className="steps">
          <div>
            <h3>Start with a working session.</h3>
            <p>
              {fund
                ? "We discuss the size and structure of your fund, your strategy and the allocators you want to meet."
                : "We discuss the structure of your raise, what it will fund and what you’d like an investor to bring beyond capital."}
            </p>
          </div>
          <div>
            <h3>The investor reads first.</h3>
            <p>
              {fund
                ? "With your permission, we share your materials individually with family offices and LPs whose current mandates match your fund."
                : "With your permission, we share your materials individually with a handful of people investing in your sector, at your stage and check size."}{" "}
              They choose whether to meet.
            </p>
          </div>
          <div>
            <h3>Know who’s across the table.</h3>
            <p>
              We introduce you only when the investor asks to meet. Both sides get a briefing, so you can
              start with specific questions about the opportunity.
            </p>
          </div>
        </div>
        {audience ? (
          <Link className="text-link" href={fund ? fundRequest : request}>
            {fund ? "Tell us about your fund" : "Tell us about your round"}
          </Link>
        ) : (
          <div className="pair">
            <Link className="text-link" href="/for-startups">
              For founders
            </Link>
            <Link className="text-link" href="/for-fund-managers">
              For fund managers
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
export function Questions({ full = false }: { full?: boolean }) {
  const items = full ? FAQ_PAIRS : FAQ_PAIRS.slice(0, 5);
  return (
    <section className="section-space wrap questions">
      <div>
        {full ? (
          <h1 className="display">Frequently asked questions</h1>
        ) : (
          <h2 className="display">Common questions</h2>
        )}
        <p className="prose-copy">
          {full
            ? "Have a question about your own raise? Send us a note."
            : "We work with founders and fund managers raising $1 million or more."}
        </p>
        {full ? (
          <Link className="text-link" href={request + "#write"}>
            Write to us
          </Link>
        ) : (
          <Link className="text-link" href="/faq">
            View all questions
          </Link>
        )}
      </div>
      <div>
        {items.map(({ q, a }) => (
          <details key={q}>
            <summary>
              {q}
              <span aria-hidden />
            </summary>
            <p>{a}</p>
          </details>
        ))}
      </div>
      {full && (
        <Schema
          data={{
            "@type": "FAQPage",
            mainEntity: items.map(({ q, a }) => ({
              "@type": "Question",
              name: q,
              acceptedAnswer: { "@type": "Answer", text: a },
            })),
          }}
        />
      )}
    </section>
  );
}
export function Close({
  title = "Tell us about your raise.",
  href = request,
  label = "Request an introduction",
  copy = "In one conversation, we’ll explore who you want to meet and where we see a fit.",
}) {
  return (
    <section className="close-band">
      <Image src="/art/london.webp" unoptimized alt="" fill />
      <div className="wrap section-space">
        <h2 className="display">{title}</h2>
        <p>{copy}</p>
        <Link href={href} className="btn light">
          {label}
        </Link>
      </div>
    </section>
  );
}
export function Gather() {
  return (
    <section className="wrap section-space" id="events">
      <div className="gathering">
        <div>
          <h2 className="display">The Signal series</h2>
          <p className="prose-copy">
            On October 15, 2026, we brought our clients together with general partners, LPs, angel group leads
            and family offices at Reserve Padel in Hudson Yards, New York. We left the pitches off the agenda
            and made introductions between games.
          </p>
          <div className="pair">
            <Link className="text-link" href="/events#signal-nyc">
              See Signal NYC
            </Link>
            <a className="text-link" href={FLICKR_ALBUM_URL} target="_blank" rel="noopener">
              Full photo album
            </a>
          </div>
        </div>
        <div className="pair-photos">
          <Image
            src={SIGNAL_NYC.suitPadel.src}
            alt={SIGNAL_NYC.suitPadel.alt}
            width={2000}
            height={1333}
            sizes="(max-width:760px) 43vw, 25vw"
          />
          <div>
            <Image {...SIGNAL_NYC.crowd} alt={SIGNAL_NYC.crowd.alt} sizes="(max-width:760px) 45vw, 25vw" />
            <Image {...SIGNAL_NYC.toast} alt={SIGNAL_NYC.toast.alt} sizes="(max-width:760px) 45vw, 25vw" />
          </div>
        </div>
      </div>
      <div className="tour-preview">
        <div>
          <h3 className="display">Coming up</h3>
          <Link href="/events" className="text-link">
            Explore the tour
          </Link>
        </div>
        {TOUR_EVENTS.filter((e) => e.status === "Confirmed").map((e) => (
          <div key={e.name}>
            <p>{e.date}</p>
            <h3 className="display">{e.name}</h3>
            <p>
              {e.city} · {e.format}
            </p>
            <a
              href={REQUEST_INVITE_URL}
              className="text-link"
              target="_blank"
              rel="noopener"
              aria-label={"Request an invitation to " + e.name}
            >
              Request an invitation
            </a>
          </div>
        ))}
      </div>
      <p className="note">Upcoming events are exclusive to Synapse Network members.</p>
    </section>
  );
}

const paths = [
  [
    "Founders",
    "Companies raising $1M and up",
    "Meet investors who back businesses like yours, from early stage through growth.",
    "For founders",
    "/for-startups",
  ],
  [
    "Fund managers",
    "First, second and third funds",
    "Meet family offices and limited partners whose allocation plans fit your strategy.",
    "For fund managers",
    "/for-fund-managers",
  ],
  [
    "Investors",
    "Join the network",
    "Tell us what you’re looking for and when you plan to invest. You decide which introductions to accept.",
    "Apply to join",
    "/for-investors",
  ],
];
export function Pathways() {
  return (
    <section aria-label="Work with us" className="network">
      <div className="wrap paths">
        {paths.map(([group, title, description, cta, url]) => (
          <div key={group}>
            <h2>{group}</h2>
            <h3 className="display">{title}</h3>
            <p>{description}</p>
            <Link className="text-link" href={url}>
              {cta}
            </Link>
          </div>
        ))}
      </div>
    </section>
  );
}
