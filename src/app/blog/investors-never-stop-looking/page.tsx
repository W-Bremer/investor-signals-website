import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { Reveal } from "@/components/motion/Reveal";
import { NewsletterCta } from "@/components/sections/NewsletterCta";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { ArrowRight, Check } from "@/components/ui/icons";
import { getPost } from "@/lib/posts";
import { articleJsonLd as articleJsonLdFor, breadcrumbJsonLd, pageMeta } from "@/lib/meta";
import { JsonLd } from "@/components/site/JsonLd";
import { RelatedReading } from "@/components/blog/RelatedReading";
import { REQUEST_INVITE_URL } from "@/lib/signal-nyc";

/*
 * Newsletter Issue 03 as a blog post. The body is the text of the GHL
 * campaign "Newsletter #3 - The Worst Time to Pitch Is January" word for
 * word, minus the email-only masthead and footer address line. The web
 * title differs from the email subject.
 */

const post = getPost("investors-never-stop-looking")!;

const GOMPERS_URL = "https://www.nber.org/papers/22587";
const PITCHBOOK_URL =
  "https://pitchbook.brightspotcdn.com/08/99/054b9fa74bf8b54581807f394575/2026-us-venture-capital-outlook-midyear-update.pdf";
const XAI_URL = "https://x.ai/news/series-c";

export const metadata: Metadata = pageMeta({
  path: "/blog/investors-never-stop-looking",
  title: post.title,
  description: post.seoDescription ?? post.description,
  type: "article",
  publishedTime: post.date,
  modifiedTime: post.modified ?? post.date,
});

/* ------------------------------------------------------------------ */
/* Local article primitives (shared style with the other posts)        */
/* ------------------------------------------------------------------ */

function Section({ label, title, children }: { label?: string; title: string; children: ReactNode }) {
  return (
    <section className="mt-14 border-t border-navy/10 pt-10">
      <Reveal>
        {label && <p className="eyebrow mb-4">{label}</p>}
        <h2 className="mb-6 font-serif text-display-sm font-semibold text-navy">{title}</h2>
      </Reveal>
      <Reveal delay={80}>{children}</Reveal>
    </section>
  );
}

function H3({ children }: { children: ReactNode }) {
  return <h3 className="mb-4 mt-10 font-serif text-[1.35rem] font-semibold leading-snug text-navy">{children}</h3>;
}

function P({ children }: { children: ReactNode }) {
  return <p className="mb-5 font-sans text-[1.0625rem] leading-[1.8] text-navy/75">{children}</p>;
}

function B({ children }: { children: ReactNode }) {
  return <strong className="font-semibold text-navy">{children}</strong>;
}

const linkCls =
  "text-navy underline decoration-gold-500/60 decoration-1 underline-offset-4 transition-colors duration-300 hover:decoration-gold-600";

function Ext({ href, children }: { href: string; children: ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={linkCls}>
      {children}
    </a>
  );
}

function ArrowLink({ href, external = false, children }: { href: string; external?: boolean; children: ReactNode }) {
  const cls =
    "link-arrow group inline-flex items-center gap-2.5 font-sans text-[0.9375rem] font-semibold text-navy transition-colors duration-300 hover:text-navy-600";
  const inner = (
    <>
      <span className="link-quiet">{children}</span>
      <ArrowRight className="arrow-slide h-[0.8em] w-[0.8em] text-gold-600" />
    </>
  );
  return external ? (
    <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
      {inner}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {inner}
    </Link>
  );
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

function formatDate(iso: string) {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

const articleJsonLd = articleJsonLdFor(post);

const TOOLS: { name: string; href: string; body: string }[] = [
  {
    name: "Carta’s Round Benchmarking Tool",
    href: "https://carta.com/data/round-benchmarking-tool/",
    body: "free round size, valuation, and dilution benchmarks from thousands of real rounds.",
  },
  {
    name: "SEC EDGAR full-text search",
    href: "https://efts.sec.gov/LATEST/search-index?forms=D",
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
    <>
      <JsonLd data={articleJsonLd} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Insights", path: "/blog" },
          { name: post.title, path: "/blog/investors-never-stop-looking" },
        ])}
      />

      <PageHero label={post.tag} title={post.title}>
        <p className="font-sans text-[0.875rem] text-navy/55">
          By the Investor Signals team · {formatDate(post.date)} · {post.readingTime}
        </p>
      </PageHero>

      <article>
        <div className="container-edge py-12 md:py-16">
          <div className="mx-auto max-w-[46rem]">
            {/* Stat hero */}
            <div className="hero-fade rounded-[3px] bg-navy px-8 py-10 text-paper md:px-12 md:py-12" style={{ "--hf-delay": "520ms" } as React.CSSProperties}>
              <p className="eyebrow !text-gold-400">Since October 19</p>
              <p className="mt-5 font-serif text-[4.5rem] font-semibold leading-none text-ivory md:text-[5.5rem]">36</p>
              <p className="mt-4 max-w-[30rem] font-sans text-[1.0625rem] leading-[1.7] text-paper/75">
                investor meetings booked for our clients. Investors aren’t winding down for the year.
              </p>
            </div>

            <Section label="This week" title="Investors never stop looking">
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
                Since October 19, we’ve booked 36 investor meetings for our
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

            <Section label="The math" title="The math behind starting now">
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
                The conversations you have this quarter are the checks you close
                next quarter. Founders who wait until January to start are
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

            <Section label="Free" title="Your Q4 fundraising toolkit">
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
                    <P>Send this the week of December 8 to anyone you’ve met:</P>
                    <p className="mb-5 border-l-2 border-gold-500 pl-5 font-serif text-[1.15rem] italic leading-relaxed text-navy">
                      “Thanks again for the conversation. Quick update before the
                      holidays: [one new milestone]. We’re planning to finalize
                      the round in Q1. Would it make sense to find 20 minutes the
                      week of January 5?”
                    </p>
                    <p className="font-sans text-[1.0625rem] leading-[1.8] text-navy/75">
                      It lands your next meeting before the January rush starts.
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

            <Section label="Investor Signals" title="Where we come in">
              <P>
                This is what we do every week: put founders in front of investors
                who are actively looking at deals right now, through warm,
                pre-confirmed introductions.
              </P>
              <div className="my-8 grid grid-cols-3 divide-x divide-navy/10 border border-navy/10 bg-white/60">
                {[
                  ["100+", "successful engagements this year"],
                  ["0%", "success fees"],
                  ["0", "equity taken"],
                ].map(([n, l]) => (
                  <div key={l} className="px-4 py-5 text-center">
                    <span className="block font-serif text-[1.9rem] font-semibold text-navy">{n}</span>
                    <span className="mt-1 block font-sans text-[0.8125rem] leading-snug text-navy/60">{l}</span>
                  </div>
                ))}
              </div>
              <div className="my-8 border-l-2 border-gold-500 bg-paper-tint px-7 py-6">
                <p className="mb-3 font-serif text-[1.3rem] font-semibold text-navy">Raising now or in Q1?</p>
                <ArrowLink href="/request-an-introduction">Talk to our team</ArrowLink>
              </div>
              <P>More next week.</P>
              <p className="font-serif text-[1.1rem] italic text-navy">The Investor Signals team</p>
            </Section>

            <Section label="Sister company" title="Synapse Network">
              <P>
                Our sister company, <Ext href="https://synapsenetwork.co/">Synapse Network</Ext>, is
                an invitation-only network for fund managers, LPs, family
                offices and lenders.
              </P>
              <ArrowLink href={REQUEST_INVITE_URL} external>
                Request an invitation
              </ArrowLink>
            </Section>

            <p className="mt-16 border-t border-navy/10 pt-8 font-sans text-[0.8125rem] leading-[1.7] text-navy/50">
              Investor Signals and Synapse Network arrange introductions and are
              not broker-dealers or investment advisers. Nothing here is
              investment advice. All investment decisions are made solely by
              the parties involved.
            </p>
          </div>
        </div>
      </article>

      <RelatedReading
        links={[
        { href: "/for-startups", label: "Investor introductions for founders raising $1M and up" },
        { href: "/for-fund-managers", label: "LP introductions for fund managers" },
        { href: "/faq", label: "FAQ: how our investor introductions work" },
        { href: "/blog/the-87-5-percent-problem", label: "The 87.5% problem (Newsletter Issue 02)" },
        ]}
      />

      <NewsletterCta />
      <ClosingCta />
    </>
  );
}
