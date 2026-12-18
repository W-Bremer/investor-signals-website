import Image from "next/image";
import Link from "next/link";
import { Close, Process, Schema, Trail, request, fundRequest, join } from "./Sections";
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
    section: "What’s included for founders",
    note: "We work with early-stage and growth companies raising $1 million or more. That includes mission-driven ventures, scientific businesses and companies in new categories. Bring a clear ask and tell us what you want an investor to understand about your work.",
    steps: [
      [
        "Meet investors who have already said yes to a call.",
        "We confirm that each investor’s interests fit your round and that they’ve asked to speak before anything reaches your calendar.",
      ],
      [
        "Get a briefing with sources.",
        "Read about the investor, their portfolio and relevant past decisions. We cite our sources so you can follow up on the details that matter.",
      ],
      [
        "Refine the story and the deck.",
        "An operator and a behavioral scientist work with you on the order of your pitch, the evidence behind it and the decisions you want the investor to understand.",
      ],
      [
        "Map the competition.",
        "We research competitors and the alternatives your customers use today, then work through how you’ll explain the difference.",
      ],
      [
        "Rehearse the hard questions.",
        "We practice answering the questions investors in your category are asking right now.",
      ],
      [
        "Compare recent rounds.",
        "We look at what comparable companies have raised recently to help you assess the pricing of your round.",
      ],
      [
        "Debrief after every meeting.",
        "We compare notes on what landed, what needs work and what to follow up on before the next call.",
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
    section: "What’s included for fund managers",
    note: "We work with managers raising Fund I, II or III, as well as independent sponsors raising capital for a specific transaction. Our work spans venture, real estate and special situations.",
    steps: [
      [
        "Check each allocator’s mandate.",
        "We ask family offices and LPs about their allocation plans each quarter. We schedule a meeting only when your fund fits and the allocator has agreed to speak.",
      ],
      [
        "Know the portfolio before the call.",
        "We brief you on each allocator’s investments, preferences and priorities for the year.",
      ],
      [
        "Prepare your materials for LPs.",
        "We work through your fund story, investment thesis and portfolio construction from an allocator’s perspective.",
      ],
      [
        "Compare terms and track records.",
        "We review how your terms and performance compare with similar funds so you can put your record in context.",
      ],
      [
        "Get support between meetings.",
        "We debrief after each conversation and help you prepare responses to open questions and plan the next follow-up.",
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
            <Link className="text-link" href={investor ? request + "#book" : a.url + "#write"}>
              {investor ? "Book a call" : "Write to us"}
            </Link>
          </div>
          {investor && <p className="note investor-mail">bryce@investorsignals.co</p>}
        </div>
        <div className={"portrait-view " + a.picture}>
          <Image unoptimized priority fill src={"/art/" + a.picture + ".webp"} alt="" />
        </div>
      </section>
      <section className="network">
        <div className="wrap section-space network-grid engagement">
          <div>
            <h2 className="display">{a.section}</h2>
            <p className="prose-copy">{a.note}</p>
            <div className="pair">
              <Link href={investor ? "/#network" : "/faq"} className="text-link">
                {investor ? "Explore the network" : "Read the FAQs"}
              </Link>
              {investor && (
                <Link className="text-link" href="/events">
                  See private events
                </Link>
              )}
              {kind === "founders" && (
                <Link className="text-link" href="/blog/the-investor-relations-playbook#services">
                  Our outreach playbook
                </Link>
              )}
              {kind === "funds" && (
                <Link className="text-link" href="/#network">
                  Explore the network
                </Link>
              )}
            </div>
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
        <>
          <Process audience={kind} />
          <Stories initial={kind === "funds" ? 2 : 1} />
        </>
      )}
      <Close title={a.closing} copy={a.end} href={a.url} label={a.action} />
    </>
  );
}
