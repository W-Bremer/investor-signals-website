import { getPost } from "@/lib/posts";
import type { ReactNode } from "react";
import { Check } from "@/components/ui/icons";
import { REQUEST_INVITE_URL } from "@/lib/signal-nyc";
import { Article, articleMeta, Ext, P, ArticleLink, Section, B } from "../publication";

const post = getPost("investors-never-stop-looking")!;
export const metadata = articleMeta(post);

const GOMPERS_URL = "https://www.nber.org/papers/w22587";
const PITCHBOOK_URL =
  "https://pitchbook.brightspotcdn.com/08/99/054b9fa74bf8b54581807f394575/2026-us-venture-capital-outlook-midyear-update.pdf";
const XAI_URL = "https://x.ai/news/series-c";

function H3({ children }: { children: ReactNode }) {
  return <h3 className="mb-4 mt-10 font-serif text-[1.35rem] font-semibold leading-snug text-navy">{children}</h3>;
}

function CheckList({ items }: { items: ReactNode[] }) {
  return (
    <ul className="mb-5 space-y-2">
      {items.map((item, i) => (
        <li key={i} className="flex items-start gap-3 font-sans text-[1.0625rem] leading-[1.7] text-navy/75">
          <Check className="mt-[0.45em] h-[0.8em] w-[0.8em] shrink-0 text-gold-600" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

const TOOLS: { name: string; href: string; body: string }[] = [
  {
    name: "Carta’s Round Benchmarking Tool",
    href: "https://carta.com/data/explore/round-benchmarking/",
    body: "free round size, valuation, and dilution benchmarks from thousands of real rounds.",
  },
  {
    name: "SEC EDGAR full-text search",
    href: "https://www.sec.gov/edgar/search/#/category=custom&forms=D",
    body: "search Form D filings to see which companies in your space just raised and who’s active.",
  },
  {
    name: "Y Combinator’s SAFE documents",
    href: "https://www.ycombinator.com/documents",
    body: "the standard templates most pre-seed and seed rounds use, free.",
  },
  {
    name: "OpenVC",
    href: "https://www.openvc.app/",
    body: "a free database of investors you can filter by stage, check size, and sector.",
  },
];

export default function IssueThreePage() {
  return (
    <Article post={post}>
      <Section id="meetings" title="The January rush">
        <P>
          Every founder has the same plan. Wait until after the holidays.
          Polish the deck in December. Launch the raise in January, when
          investors are back and rested.
        </P>
        <P>
          It’s a reasonable plan. Thousands of founders make it every
          year. <B>That’s the problem.</B>
        </P>

        <H3>What’s happening in our inbox right now</H3>
        <P>
          From October 19 to November 4, 2026, we booked 36 investor meetings for our
          clients. Investors aren’t winding down for the year. They’re
          asking for more.
        </P>
        <P>
          Here’s one from last week. We introduced a VC partner at a
          deep-tech fund to an AI infrastructure startup. He said yes to
          the intro within half an hour. After the first call he wrote back
          that it was “a very interesting solution” and that he was digging
          in. He spent the next week doing exactly that: going through the
          technology, the market, and how it fit his portfolio.
        </P>
        <P>
          Then he found the problem. The company overlapped too closely
          with a startup his fund had already backed. Funds almost never
          invest in two companies competing for the same customers, so he
          passed.
        </P>
        <p className="mb-5 border-l-2 border-gold-500 pl-5 font-serif text-[1.2rem] italic leading-relaxed text-navy">
          His next line: keep sending high-quality opportunities.
        </p>
        <P>
          That’s what investor activity looks like in November. Real
          diligence, real interest, and an appetite for the next deal. And
          a few investors in our network have told us they’d like to put
          capital to work before the year closes.
        </P>

        <H3>Sourcing never pauses</H3>
        <P>
          Sourcing deals is a full-time job. In a survey of 885 VCs,
          investors reported spending an average of 22 hours a week
          networking and sourcing new deals (
          <Ext href={GOMPERS_URL}>Gompers et al., Journal of Financial Economics</Ext>).
          That doesn’t pause for Thanksgiving.
        </P>
        <P>
          And the first check isn’t drying up. US first financings were on
          pace to pass 7,000 this year, according to{" "}
          <Ext href={PITCHBOOK_URL}>PitchBook’s 2026 midyear outlook</Ext>.
        </P>
      </Section>

      <Section id="timing" title="The math behind starting now">
        <P>
          Investors don’t write checks after one meeting. In that same
          survey, the average deal took 83 days to close.
        </P>

        <div className="my-8 grid gap-4 border-l-2 border-gold-500 bg-paper-tint px-7 py-7 sm:grid-cols-[auto_1fr] sm:items-center sm:gap-8">
          <span className="font-serif text-[4rem] font-semibold leading-none text-gold-600 sm:text-[4.5rem]">83</span>
          <p className="font-sans text-[1.0625rem] leading-[1.6] text-navy/75">
            days, on average, from first meeting to a closed deal.
          </p>
        </div>

        <P>
          Count forward from a first meeting in mid-November. You land in
          early February.
        </P>
        <P>
          A conversation this quarter could turn into a check next quarter. Founders who wait until January to start are
          planning to close in April or May.{" "}
          <B>If your runway can’t wait until April, your raise can’t wait until January.</B>
        </P>

        <H3>Why January is crowded</H3>
        <P>
          Everyone who followed the “after the holidays” plan launches in
          the same three weeks. Investor inboxes fill up, and your deck
          lands in a pile of founders who all had the same idea.
        </P>
        <P>
          In November and early December, fewer founders are pitching.
          Investors still taking meetings have more room on their
          calendars, and you’re one of a few names, not one of hundreds.
        </P>

        <H3>Even if you’re not raising yet</H3>
        <P>
          Investors back people they already know. If your raise is six
          months away, use this window to get on their radar: a short
          intro, a first conversation, then a monthly update. When you’re
          ready, it isn’t a cold pitch. It’s the next chapter of a story
          they’ve already been following.
        </P>

        <H3>The honest catch</H3>
        <P>
          The last two weeks of December do slow down. Partners travel,
          families come first, and a term sheet on December 23rd is rare.
        </P>
        <P>
          Unless you’re Elon Musk. On December 23, 2024, xAI announced it
          had <Ext href={XAI_URL}>closed a $6 billion Series C</Ext>, two
          days before Christmas.
        </P>
        <P>
          You are probably not Elon Musk. So don’t wait for December. Get
          first meetings done before mid-December, send follow-ups before
          the break, and walk into January with conversations already
          moving.
        </P>
      </Section>

      <Section id="toolkit" title="Your Q4 fundraising toolkit">
        <ol className="divide-y divide-navy/10">
          <li className="flex gap-6 py-7 first:pt-0">
            <span className="w-8 shrink-0 font-serif text-[1.9rem] font-semibold leading-none text-gold-600">1</span>
            <div className="min-w-0 flex-1">
              <h3 className="mb-3 font-serif text-[1.25rem] font-semibold leading-snug text-navy">
                A monthly investor update you can send tonight
              </h3>
              <P>Keep it to five lines:</P>
              <CheckList
                items={[
                  "One win since last month",
                  "Three numbers (revenue, growth, runway)",
                  "One challenge, stated honestly",
                  "One specific ask (“an intro to a fintech CFO”)",
                  "One line on what’s next",
                ]}
              />
              <p className="font-sans text-[1.0625rem] leading-[1.8] text-navy/75">
                Investors remember founders who show up consistently. This
                takes 15 minutes a month.
              </p>
            </div>
          </li>
          <li className="flex gap-6 py-7">
            <span className="w-8 shrink-0 font-serif text-[1.9rem] font-semibold leading-none text-gold-600">2</span>
            <div className="min-w-0 flex-1">
              <h3 className="mb-3 font-serif text-[1.25rem] font-semibold leading-snug text-navy">
                The pre-holiday follow-up
              </h3>
              <P>Try this with someone you’ve met before the holiday break.</P>
              <p className="mb-5 border-l-2 border-gold-500 pl-5 font-serif text-[1.15rem] italic leading-relaxed text-navy">
                “Thanks again for the conversation. Quick update before the
                holidays: [one new milestone]. We’re planning to finalize
                the round in Q1. Do you have 20 minutes in the first full week of January?”
              </p>
              <p className="font-sans text-[1.0625rem] leading-[1.8] text-navy/75">
                It gives investors a chance to set a date before the January rush.
              </p>
            </div>
          </li>
          <li className="flex gap-6 py-7">
            <span className="w-8 shrink-0 font-serif text-[1.9rem] font-semibold leading-none text-gold-600">3</span>
            <div className="min-w-0 flex-1">
              <h3 className="mb-3 font-serif text-[1.25rem] font-semibold leading-snug text-navy">
                Free tools worth bookmarking
              </h3>
              <ul className="space-y-3">
                {TOOLS.map((t) => (
                  <li key={t.name} className="font-sans text-[1.0625rem] leading-[1.7] text-navy/75">
                    <Ext href={t.href}>{t.name}</Ext>: {t.body}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        </ol>
      </Section>

      <Section id="introductions" title="Where we come in">
        <P>
          This is what we do every week: put founders in front of investors
          who are actively looking at deals right now, through warm,
          pre-confirmed introductions.
        </P>
        <div className="my-8 grid grid-cols-3 divide-x divide-navy/10 border border-navy/10 bg-white/60">
          {[
            ["100+", "engagements in 2026"],
            ["0%", "success fees"],
            ["0", "equity taken"],
          ].map(([n, l]) => (
            <div key={l} className="px-4 py-5 text-center">
              <span className="block font-serif text-[1.9rem] font-semibold text-navy">{n}</span>
              <span className="mt-1 block font-sans text-[0.8125rem] leading-snug text-navy/75">{l}</span>
            </div>
          ))}
        </div>
        <div className="my-8 border-l-2 border-gold-500 bg-paper-tint px-7 py-6">
          <p className="mb-3 font-serif text-[1.3rem] font-semibold text-navy">Planning your next raise?</p>
          <ArticleLink href="/request-an-introduction">Talk to our team</ArticleLink>
        </div>
        <P>More next week.</P>
        <p className="font-serif text-[1.1rem] italic text-navy">The Investor Signals team</p>
      </Section>

      <Section title="Synapse Network">
        <P>
          Our sister company, <Ext href="https://synapsenetwork.co/">Synapse Network</Ext>, is
          an invitation-only network for fund managers, LPs, family
          offices and lenders.
        </P>
        <ArticleLink href={REQUEST_INVITE_URL} external>
          Request an invitation
        </ArticleLink>
      </Section>

      <p className="edition-disclosure">
        Investor Signals and Synapse Network arrange introductions and are
        not broker-dealers or investment advisers. Nothing here is
        investment advice. All investment decisions are made solely by
        the parties involved.
      </p>
    </Article>
  );
}
