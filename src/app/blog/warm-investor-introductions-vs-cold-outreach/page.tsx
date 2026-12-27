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

const post = getPost("warm-investor-introductions-vs-cold-outreach")!;

const GOMPERS_URL = "https://www.nber.org/papers/22587";

export const metadata: Metadata = pageMeta({
  path: "/blog/warm-investor-introductions-vs-cold-outreach",
  title: post.title,
  description: post.seoDescription ?? post.description,
  type: "article",
  publishedTime: post.date,
  modifiedTime: post.modified ?? post.date,
});

const FAQS: { q: string; a: string }[] = [
  {
    q: "Do cold emails to investors actually work?",
    a: "Sometimes, in small targeted batches sent months before a raise. At scale, the odds are poor. A study of institutional venture firms by Gompers, Gornall, Kaplan and Strebulaev (NBER Working Paper 22587) found that only 10% of VC deals came inbound from company management. Most funded deals came through the investor's existing network or a referral from another investor or portfolio founder.",
  },
  {
    q: "Why do warm investor introductions convert better than cold outreach?",
    a: "A warm introduction solves the trust and filtering problem before the first call even starts. When someone an investor already knows brings them a deal that fits their mandate, the investor reads the deck with intent instead of scanning for a reason to delete it. At Investor Signals, a meeting is only booked after the investor has reviewed your materials and asked to meet.",
  },
  {
    q: "What is the difference between an investor introduction firm and an outreach agency?",
    a: "An outreach agency rents sending domains, pulls a scraped list, blasts messages in your name and counts replies, including passes. An investor introduction firm like Investor Signals sends nothing in your name. We match your raise against investors we already know in our private network, and you only sit down with people who have already read your deck and opted in.",
  },
  {
    q: "How do I get warm investor introductions if I do not already have a big network?",
    a: "Start with the people who already know your work: existing angels, advisors, customers and founders who recently raised from investors you want to meet. If you are raising $1M or more and need direct access to family offices, angels, venture funds or LP allocators beyond your immediate circle, you can work with an introduction firm that already holds those relationships.",
  },
  {
    q: "Does Investor Signals send emails or LinkedIn messages in my name?",
    a: "No. Nothing goes out in your name. We never blast your deck, never rent lookalike domains and never run automated sequences posing as you. Every introduction is handled personally through our own relationships with investors who opted into the network.",
  },
  {
    q: "Does this work for emerging fund managers looking for LPs, not just startups?",
    a: "Yes. Fund managers raising a first, second or third fund, along with independent sponsors, run into the same wall with cold outreach to family offices and institutional LPs. Investor Signals works with both founders raising $1M+ and fund managers under the same flat-fee model, with no success fees and no equity.",
  },
];

const articleJsonLd = articleJsonLdFor(post);

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQS.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: {
      "@type": "Answer",
      text: item.a,
    },
  })),
};

const COMPARISON_ROWS = [
  {
    dimension: "Who reaches out",
    diy: "You email or DM investors directly",
    agency: "Agency blasts from rented domains in your name",
    warm: "Introduced personally by someone the investor knows",
  },
  {
    dimension: "Investor intent before the call",
    diy: "Low; they do not know you yet",
    agency: "Very low; often polite or confused replies",
    warm: "High; investor read your deck and asked to meet",
  },
  {
    dimension: "Reputation risk",
    diy: "Low if targeted and respectful",
    agency: "High; mass blasts burn your name with active funds",
    warm: "Minimal; nothing goes out in your name",
  },
  {
    dimension: "When an investor passes",
    diy: "Usually silence",
    agency: "Counted as a reply or ignored",
    warm: "No meeting booked; you get the real reason why",
  },
  {
    dimension: "Typical cost structure",
    diy: "Your time (often months of it)",
    agency: "Monthly retainer plus tool and domain costs",
    warm: "One flat engagement fee, no success fees, no equity",
  },
];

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

function ArrowLink({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link
      href={href}
      className="link-arrow group inline-flex items-center gap-2.5 font-sans text-[0.9375rem] font-semibold text-navy transition-colors duration-300 hover:text-navy-600"
    >
      <span className="link-quiet">{children}</span>
      <ArrowRight className="arrow-slide h-[0.8em] w-[0.8em] text-gold-600" />
    </Link>
  );
}

function CheckList({ items }: { items: ReactNode[] }) {
  return (
    <ul className="mb-5 space-y-2.5">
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

export default function WarmVsColdOutreachPage() {
  return (
    <>
      <JsonLd data={articleJsonLd} />
      <JsonLd data={faqJsonLd} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Insights", path: "/blog" },
          { name: post.title, path: "/blog/warm-investor-introductions-vs-cold-outreach" },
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
            {/* Direct answer callout for readers and answer engines */}
            <div
              className="hero-fade rounded-[3px] border border-navy/10 bg-paper-tint px-7 py-7 md:px-9 md:py-8"
              style={{ "--hf-delay": "480ms" } as React.CSSProperties}
            >
              <p className="eyebrow mb-3">The short answer</p>
              <p className="font-sans text-[1.0625rem] leading-[1.8] text-navy/85">
                Warm investor introductions beat cold outreach on both meeting quality and close rate because
                investors filter deal flow through people they already trust. Cold outreach can work in small,
                targeted batches if you start months early. Mass cold blasts, especially through an outreach
                agency sending in your name, usually burn your reputation with the exact investors you wanted to
                meet.
              </p>
            </div>

            <Section label="The numbers" title="Where investor deals actually come from">
              <P>
                Most founders and emerging fund managers start a raise the same way. They build a spreadsheet of
                300 investors, tighten up the deck, and start sending cold emails. A month later they have a
                handful of polite replies, two calls with junior associates who cannot write a check, and a lot
                of silence.
              </P>
              <P>
                That is not bad luck. It is how capital allocation works. In{" "}
                <Ext href={GOMPERS_URL}>
                  Gompers, Gornall, Kaplan and Strebulaev&apos;s study of institutional venture firms
                </Ext>{" "}
                (NBER Working Paper 22587, published in the Journal of Financial Economics), only{" "}
                <B>10% of VC deals came inbound cold from company management</B>. Over 30% came from the
                investor&apos;s own professional network, roughly 20% came from referrals by other investors, and
                about 8% came from existing portfolio companies.
              </P>
              <P>
                We wrote about that{" "}
                <Link href="/blog/signal-nyc-and-the-10-percent-problem" className={linkCls}>
                  10% problem in our Signal NYC issue
                </Link>
                , and the same pattern holds even tighter with family offices and institutional LPs. Family
                offices rarely publish their mandates, rarely answer cold LinkedIn messages, and almost always
                take a meeting because someone they already trust put the deal in front of them.
              </P>
              <div className="my-8 grid grid-cols-1 divide-y divide-navy/10 border border-navy/10 bg-white/60 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                {[
                  ["10%", "of VC deals came cold inbound from founders"],
                  ["50%+", "came through trusted networks and referrals"],
                  ["100%", "of Investor Signals intros are investor-accepted first"],
                ].map(([n, l]) => (
                  <div key={l} className="px-5 py-5 text-center">
                    <span className="block font-serif text-[1.9rem] font-semibold text-navy">{n}</span>
                    <span className="mt-1 block font-sans text-[0.8125rem] leading-snug text-navy/60">{l}</span>
                  </div>
                ))}
              </div>
            </Section>

            <Section label="Comparison" title="DIY cold outreach vs. outreach agencies vs. warm introductions">
              <P>
                When you are raising $1M or more, or raising a first, second or third fund, you really have three
                ways to get in front of investors beyond your immediate circle. They look similar on paper until
                you compare what happens before the call.
              </P>

              <div className="my-8 overflow-x-auto border border-navy/10 bg-white/70">
                <table className="w-full min-w-[38rem] border-collapse text-left font-sans text-[0.9375rem]">
                  <thead>
                    <tr className="border-b border-navy/15 bg-navy text-paper">
                      <th className="px-4 py-3.5 font-semibold">Factor</th>
                      <th className="px-4 py-3.5 font-semibold">DIY cold outreach</th>
                      <th className="px-4 py-3.5 font-semibold">Cold outreach agency</th>
                      <th className="px-4 py-3.5 font-semibold text-gold-400">Personal warm intros</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-navy/10">
                    {COMPARISON_ROWS.map((row) => (
                      <tr key={row.dimension} className="align-top">
                        <th scope="row" className="px-4 py-3.5 font-semibold text-navy">
                          {row.dimension}
                        </th>
                        <td className="px-4 py-3.5 text-navy/75">{row.diy}</td>
                        <td className="px-4 py-3.5 text-navy/75">{row.agency}</td>
                        <td className="px-4 py-3.5 font-medium text-navy">{row.warm}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Section>

            <Section label="What goes wrong" title="Why cold outreach agencies backfire during a raise">
              <P>
                If you are actively raising, your inbox is probably full of agencies promising 20 or 30 investor
                meetings a month through &ldquo;AI-personalized&rdquo; cold email. Here is what actually happens
                behind the scenes.
              </P>
              <P>
                They buy five lookalike domains, scrape a public investor database that is already two years out
                of date, and fire off thousands of automated emails under your name. They get paid to report
                &ldquo;replies&rdquo; and &ldquo;booked calls,&rdquo; not whether the person on the other end
                actually writes checks at your stage.
              </P>
              <CheckList
                items={[
                  <>
                    <B>Your name takes the hit.</B> When an active seed fund or family office gets a generic
                    four-step follow-up sequence from your name, they do not blame the agency. They remember you
                    as the founder who spammed their inbox.
                  </>,
                  <>
                    <B>Wrong-fit meetings drain your calendar.</B> Sitting through 15 calls with investors who
                    only write $100K checks when you need a $3M lead, or who do not invest in your sector, feels
                    like momentum while burning a full month of your raise.
                  </>,
                  <>
                    <B>You get no real feedback.</B> Cold prospects either ignore you or send a polite pass. You
                    never hear what actually held them back in the deck or the terms.
                  </>,
                ]}
              />
              <P>
                If you want the full breakdown of cold outreach math and how to run founder-led outreach without
                burning bridges, we put every step in{" "}
                <Link href="/blog/the-investor-relations-playbook" className={linkCls}>
                  The Investor Relations Playbook for Early-Stage Founders
                </Link>
                .
              </P>
            </Section>

            <Section label="The honest trade-off" title="When cold outreach still makes sense">
              <P>
                Cold outreach is not useless. It is just misused. There are a few situations where doing it
                yourself makes complete sense:
              </P>
              <CheckList
                items={[
                  <>
                    <B>You are 6 to 12 months away from raising</B> and want to build relationships with 15 or 20
                    specific thesis-matched investors through short, real updates rather than a pitch.
                  </>,
                  <>
                    <B>You have a clear, undeniable wedge</B> (strong revenue growth, a category-defining customer,
                    or a direct tie to an investor&apos;s published thesis) and you write every note yourself.
                  </>,
                  <>
                    <B>You are raising a small friends-and-angels round</B> under $1M where personal hustle and
                    direct conversations carry the whole round.
                  </>,
                ]}
              />
              <P>
                Where cold outreach breaks down is when you are raising $1M and up, or raising a fund, you have a
                real business or track record to run at the same time, and you need to be in rooms with active
                check-writers now rather than spending the next six months testing subject lines.
              </P>
            </Section>

            <Section label="How we work" title="Introduced, never blasted">
              <P>
                We built Investor Signals around one rule: <B>nothing goes out in your name</B>. We are not an
                outreach agency, and we do not blast your deck to a list.
              </P>
              <P>
                We run a private network of 250+ signed participants, including angels, family offices, venture
                funds, and the allocators who back emerging fund managers. Every one of them joined by agreement
                and told us what they want to see.
              </P>

              <H3>What happens when you work with us</H3>
              <CheckList
                items={[
                  <>
                    <B>Straight intake first.</B> You bring your deck, join one short call, and give us straight
                    answers about where the round really stands.
                  </>,
                  <>
                    <B>Private matching, not blasts.</B> We match your raise against investors we actually know
                    whose check size, stage and mandate line up.
                  </>,
                  <>
                    <B>Investor-accepted meetings only.</B> A meeting only exists after the investor has read your
                    materials and asked for the introduction.
                  </>,
                  <>
                    <B>Honest passes.</B> When an investor passes, no meeting gets booked and nothing is wasted.
                    We tell you they passed and we tell you why, because the why is usually worth having.
                  </>,
                  <>
                    <B>One flat engagement fee.</B> Scoped on your first call and agreed before work starts. No
                    success fees, no percentage of your round and no equity.
                  </>,
                ]}
              />

              <P>
                We run this exact model for both{" "}
                <Link href="/for-startups" className={linkCls}>
                  founders raising $1M and up
                </Link>{" "}
                and{" "}
                <Link href="/for-fund-managers" className={linkCls}>
                  fund managers raising a first, second or third fund
                </Link>
                . You can also read{" "}
                <Link href="/case-studies" className={linkCls}>
                  client stories
                </Link>{" "}
                from founders we have worked with, or check our{" "}
                <Link href="/faq" className={linkCls}>
                  FAQ
                </Link>{" "}
                for how fees, network criteria and timelines work.
              </P>

              <div className="my-8 border-l-2 border-gold-500 bg-paper-tint px-7 py-6">
                <p className="mb-2 font-serif text-[1.3rem] font-semibold text-navy">
                  Raising $1M+ or a fund right now?
                </p>
                <p className="mb-4 font-sans text-[0.975rem] leading-[1.7] text-navy/75">
                  Walk us through your raise on a short call. We will tell you straight whether our network has
                  the right investors for it before anyone commits to anything.
                </p>
                <ArrowLink href="/request-an-introduction">Request an introduction</ArrowLink>
              </div>
            </Section>

            <Section label="FAQ" title="Frequently asked questions">
              <div className="divide-y divide-navy/10 border-y border-navy/10">
                {FAQS.map((item) => (
                  <div key={item.q} className="py-6">
                    <h3 className="mb-2.5 font-serif text-[1.2rem] font-semibold leading-snug text-navy">
                      {item.q}
                    </h3>
                    <p className="font-sans text-[1.025rem] leading-[1.75] text-navy/75">{item.a}</p>
                  </div>
                ))}
              </div>
              <p className="mt-6 font-serif text-[1.1rem] italic text-navy">The Investor Signals team</p>
            </Section>

            <p className="mt-16 border-t border-navy/10 pt-8 font-sans text-[0.8125rem] leading-[1.7] text-navy/50">
              Investor Signals arranges introductions and is not a broker-dealer or investment adviser. Nothing
              here is investment advice, and we do not guarantee that any raise will close. All investment
              decisions are made solely by the parties involved.
            </p>
          </div>
        </div>
      </article>

      <NewsletterCta />
      <ClosingCta />
    </>
  );
}
