import Image from "next/image";
import Link from "next/link";
import { Close, Schema, Trail, request, fundRequest, join } from "./Sections";
import { Stories } from "./Stories";
import { origin } from "@/lib/meta";

const audiences = {
  founders: {
    name: "Founders",
    route: "/for-startups",
    service: "Startup investor introductions",
    picture: "miami",
    title: "Meet investors who know your sector.",
    summary:
      "Raising $1 million or more? We introduce early-stage and growth companies to angels, family offices and funds investing in their sector.",
    action: "Discuss your round",
    url: request,
    section: "How we prepare for your round.",
    note: "Bring your deck and tell us where the round stands. We’ll start with who you want at the table and what you need from them.",
    steps: [
      [
        "Give investors a clear reason to look.",
        "We work through your pitch and deck together. We look at recent comparable raises, how you explain the market and which milestones the round will fund.",
      ],
      [
        "Meet people who have done the reading.",
        "We share your materials with selected investors after you give us permission. If an investor wants to meet, we send a briefing on their background and portfolio.",
      ],
      [
        "Use each meeting to improve the next.",
        "We rehearse the questions investors in your category are asking. After each call, we talk through what landed, what needs work and how to follow up.",
      ],
    ],
    closing: "What are you building?",
    end: "Tell us about your company, your round and the investors you hope to meet.",
  },
  funds: {
    name: "Fund managers",
    route: "/for-fund-managers",
    service: "LP introductions for fund managers",
    picture: "london",
    title: "Find LPs with a mandate for your fund.",
    summary:
      "We introduce emerging managers and independent sponsors to family offices and limited partners who have reviewed their strategy and asked to meet.",
    action: "Discuss your fund",
    url: fundRequest,
    section: "Raising Fund I, II or III?",
    note: "Our work spans venture, real estate and special situations. We also work with independent sponsors raising capital for a specific transaction.",
    steps: [
      [
        "Present your track record in context.",
        "We review your thesis, portfolio construction and materials through an allocator’s eyes. Together we compare your terms and track record with similar funds.",
      ],
      [
        "Check each allocator’s mandate.",
        "Every quarter we ask LPs and family offices about their allocation plans. We share your materials only with your permission and where there’s a fit.",
      ],
      [
        "Start with the LP’s priorities.",
        "When an allocator requests a conversation, you receive a briefing on their investments and preferences. We help you prepare and debrief with you afterward.",
      ],
    ],
    closing: "Tell us about your fund.",
    end: "We’ll talk through your strategy, the size of the raise and which allocators might be a fit.",
  },
  investors: {
    name: "Investors",
    route: "/for-investors",
    service: "Private investor network",
    picture: "manhattan",
    title: "Choose who you meet.",
    summary:
      "Tell us what you invest in. We’ll bring you companies and funds that fit your interests. Review their materials privately and ask to meet the founders or managers you want to know.",
    action: "Email the team to join",
    url: join,
    section: "How membership works.",
    note: "We work with individual investors, family offices, angel groups, syndicates and funds. Network members join by signed agreement.",
    steps: [
      [
        "Share your investment preferences.",
        "Tell us which stages, sectors and geographies you cover, your typical check size and when you plan to invest. We revisit those preferences with you each quarter.",
      ],
      [
        "Review the materials privately.",
        "When an opportunity matches your interests, we share the background and explain why we thought of you. You can read the material on your own time.",
      ],
      [
        "Request the introductions you want.",
        "If you would like to meet, we brief both parties and arrange the call. Passing on an opportunity is always an option. Every investment decision is yours.",
      ],
    ],
    closing: "What are you looking for?",
    end: "Send your focus, stage and typical check size to bryce@investorsignals.co to start a membership conversation.",
  },
};
export function Audience({ kind }: { kind: keyof typeof audiences }) {
  const a = audiences[kind];
  const investor = kind === "investors";
  return (
    <>
      <Trail route={a.route} name={a.name} />
      <Schema
        data={{
          "@type": "Service",
          name: a.service,
          url: origin + a.route,
          description: a.summary,
          provider: { "@id": origin + "/#firm" },
          audience: { "@type": "Audience", audienceType: a.name },
        }}
      />
      <section className="wrap audience-cover">
        <div>
          <p className="category">For {a.name.toLowerCase()}</p>
          <h1 className="display">{a.title}</h1>
          <p className="prose-copy">{a.summary}</p>
          <div className="pair">
            <a href={a.url} className="btn">
              {a.action}
            </a>
            <Link className="text-link" href={investor ? "/events" : a.url + "#write"}>
              {investor ? "See private events" : "Write to us"}
            </Link>
          </div>
          {investor && <p className="note investor-mail">bryce@investorsignals.co</p>}
        </div>
        <div className={"portrait-view " + a.picture}>
          <Image unoptimized priority fill src={"/art/" + a.picture + ".webp"} alt="" />
        </div>
      </section>
      <section className="network">
        <div className="wrap section-space network-grid">
          <div>
            <h2 className="display">{a.section}</h2>
            <p className="prose-copy">{a.note}</p>
            <Link href={investor ? "/#network" : "/faq"} className="text-link">
              {investor ? "Explore the network" : "Read the FAQs"}
            </Link>
          </div>
          <div className="steps integrated">
            {a.steps.map(([title, body]) => (
              <div key={title}>
                <h3>{title}</h3>
                <p>{body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>
      {investor ? (
        <section className="wrap section-space gathering">
          <div>
            <h2 className="display">Meet the people behind the introductions.</h2>
            <p className="prose-copy">
              Our team works across Miami, New York and London. We get to know your priorities before bringing
              you an opportunity.
            </p>
            <Link className="text-link" href="/about">
              About the firm
            </Link>
          </div>
          <Image
            width={2000}
            height={1333}
            sizes="(max-width:760px) 90vw, 48vw"
            className="wide-event"
            alt="The team at Signal NYC"
            src="/signal-nyc/signal-nyc-team.jpg"
          />
        </section>
      ) : (
        <Stories initial={kind === "funds" ? 2 : 1} />
      )}
      <Close title={a.closing} copy={a.end} href={a.url} label={a.action} />
    </>
  );
}
