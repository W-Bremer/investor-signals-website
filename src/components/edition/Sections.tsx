import Image from "next/image";
import Link from "next/link";
import { FAQ_PAIRS } from "@/content/faq-items";
import { SIGNAL_NYC } from "@/lib/signal-nyc";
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
export function Process() {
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
          Signal NYC <span>Hudson Yards, New York</span>
        </figcaption>
      </figure>
      <div>
        <h2 className="display">Before the first meeting.</h2>
        <div className="steps">
          <div>
            <h3>Tell us who you’re looking for.</h3>
            <p>
              What are you raising, what will it fund, and what would you like an investor to bring beyond
              capital?
            </p>
          </div>
          <div>
            <h3>The investor reads first.</h3>
            <p>
              With your permission, we share your materials with people investing in your sector, at your
              stage and check size. They choose whether to meet.
            </p>
          </div>
          <div>
            <h3>Know who’s across the table.</h3>
            <p>
              When an investor asks for a conversation, we introduce you and brief you on their portfolio,
              interests and likely questions.
            </p>
          </div>
        </div>
        <div className="pair">
          <Link className="text-link" href="/for-startups">
            For founders
          </Link>
          <Link className="text-link" href="/for-fund-managers">
            For fund managers
          </Link>
        </div>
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
    <section className="wrap section-space gathering">
      <div>
        <h2 className="display">The network in person.</h2>
        <p className="prose-copy">
          At Signal NYC, founders, fund managers and family offices traded introductions over a game of padel
          at Hudson Yards. The next stops are San Francisco and Park City.
        </p>
        <Link className="text-link" href="/events">
          Explore the Signal series
        </Link>
      </div>
      <div className="pair-photos">
        <Image
          src={SIGNAL_NYC.suitPadel.src}
          alt={SIGNAL_NYC.suitPadel.alt}
          width={2000}
          height={1333}
          sizes="(max-width:760px) 43vw, 25vw"
        />
        <Image
          src={SIGNAL_NYC.wellsFargo.src}
          alt={SIGNAL_NYC.wellsFargo.alt}
          width={2000}
          height={1333}
          sizes="(max-width:760px) 45vw, 25vw"
        />
      </div>
    </section>
  );
}
