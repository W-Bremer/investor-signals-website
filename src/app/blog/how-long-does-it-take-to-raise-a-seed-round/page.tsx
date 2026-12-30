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

const post = getPost("how-long-does-it-take-to-raise-a-seed-round")!;

export const metadata: Metadata = pageMeta({
  path: "/blog/how-long-does-it-take-to-raise-a-seed-round",
  title: post.title,
  description: post.seoDescription ?? post.description,
  type: "article",
  publishedTime: post.date,
  modifiedTime: post.modified ?? post.date,
});

const FAQS: { q: string; a: string }[] = [
  {
    "q": "How long does it take to raise a seed round?",
    "a": "There is no fixed duration for raising a seed round, so founders should plan for several months from preparation to money in the bank. The timeline includes preparing materials, reaching investors, holding first and follow-up meetings, completing diligence, signing documents and receiving funds. As a planning guide, Investor Signals suggests starting about six months before the cash is needed."
  },
  {
    "q": "When should I start raising my seed round?",
    "a": "Start preparing before you urgently need the money. Work backward from the date your current cash runs out, allow time for preparation, meetings, diligence and closing, and add a buffer. Starting early gives you room to fix problems and to turn down terms that aren't right for you."
  },
  {
    "q": "Do angel investors decide faster than venture capital firms?",
    "a": "Angels often decide faster because they generally invest their own money, while venture capital funds invest pooled money and may involve several people in a decision. Individual timelines vary widely. Ask each investor about their decision process and next steps rather than relying on the type of investor alone."
  },
  {
    "q": "Is a seed round closed when investors say yes?",
    "a": "No. A verbal commitment is not a closed round. The round is funded when the documents are signed and the money has arrived in the company's bank account. Companies selling securities under Regulation D must also file Form D with the SEC within 15 days after the first sale."
  },
  {
    "q": "How can founders speed up a $1M+ fundraising round?",
    "a": "Founders can avoid preventable delays by finishing their materials and data room before the first meeting, focusing on investors who fit the round and are currently investing, holding investor conversations in parallel and agreeing on a next step after every meeting. Nobody can guarantee how quickly investors will invest."
  },
  {
    "q": "Does Investor Signals charge more if a raise takes longer?",
    "a": "No. Investor Signals charges one flat engagement fee, scoped on the first call and agreed before work starts, and it does not change with how long the round takes. There are no success fees, no percentage of the round and no equity. Investor Signals does not guarantee that any raise will close."
  }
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

export default function SeedRoundTimelinePage() {
  return (
    <>
      <JsonLd data={articleJsonLd} />
      <JsonLd data={faqJsonLd} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Insights", path: "/blog" },
          { name: post.title, path: "/blog/how-long-does-it-take-to-raise-a-seed-round" },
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
              <p className="eyebrow mb-3">Short answer</p>
              <p className="mb-4 font-sans text-[1.0625rem] leading-[1.8] text-navy">
                <B>Plan on several months to raise a seed round of $1M or more, and start well before you need the cash.</B> There is no fixed timeline. The full process runs from getting your materials ready, to meeting investors, to diligence, signing documents and receiving the money in the bank. Those stages overlap, and one investor usually doesn&apos;t fill a whole round, so expect several investors to finish on different dates. As a planning guide, I&apos;d start preparing about six months before the money needs to be in the bank.
              </p>
              <p className="mb-0 font-sans text-[0.975rem] leading-[1.75] text-navy/75">
                I&apos;m Bryce Holloway, CEO of Investor Signals. For full transparency, we personally introduce founders and fund managers to investors. I&apos;ll walk you through the whole timeline anyway, including the parts that have nothing to do with us.
              </p>
            </div>

            <Section label={"The real length"} title={"Why a seed round takes longer than the first meeting to the first yes"}>
              <P>When founders ask me how long it takes to raise a seed round, they&apos;re usually thinking about one piece of it: how long an investor takes to decide. That&apos;s only part of the clock.</P>
              <P>Start the clock earlier. You need a clear ask, a deck and a data room before the first investor sees anything. Then you have to reach investors who are actually investing right now. Some will pass before a meeting. Others will meet you and pass later. The ones who stay interested ask for more information, often bring in partners, and then work through documents with your lawyer. End the clock when the money is in your bank account, not when someone says they&apos;re in.</P>
              <P>The kind of investor matters too. Angel investors generally invest their own money, and they often come together in syndicates. Venture capital funds invest pooled money, and they can syndicate with other funds as well, as the <a href="https://www.sec.gov/resources-small-businesses/capital-raising-building-blocks/early-stage-investors" className={linkCls} target="_blank" rel="noopener noreferrer">SEC&apos;s overview of early-stage investors</a> explains. In my experience, angels tend to decide faster than venture funds. That&apos;s a tendency, though, so ask every investor how they make decisions and who else has to agree.</P>
            </Section>

            <Section label={"The plan"} title={"A fundraising timeline for a $1M+ seed round"}>
              <P>This is the schedule I&apos;d use to plan a round. It&apos;s a suggested plan, not an average or a promise. Adjust it to your runway, your traction and the investors you&apos;re targeting.</P>
              <div className="my-8 overflow-x-auto rounded-[3px] border border-navy/10">
                <table className="w-full min-w-[40rem] border-collapse text-left font-sans text-[0.9rem]">
                  <thead>
                    <tr className="border-b border-navy/15 bg-paper-tint text-[0.75rem] uppercase tracking-[0.08em] text-navy/60">
                      <th className="px-4 py-3.5 font-semibold">Phase</th>
                      <th className="px-4 py-3.5 font-semibold">Suggested timing</th>
                      <th className="px-4 py-3.5 font-semibold">What &quot;done&quot; looks like</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-navy/10 bg-white">
                    <tr>
                      <td className="px-4 py-3.5 align-top font-semibold text-navy">1. Prepare</td>
                      <td className="px-4 py-3.5 align-top text-navy/70">Month 1</td>
                      <td className="px-4 py-3.5 align-top text-navy/70">You have a clear ask, one consistent story, a finished deck, a data room and a target investor list</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3.5 align-top font-semibold text-navy">2. First meetings</td>
                      <td className="px-4 py-3.5 align-top text-navy/70">Month 2</td>
                      <td className="px-4 py-3.5 align-top text-navy/70">Investors who fit the round have reviewed your materials, and first meetings are grouped close together</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3.5 align-top font-semibold text-navy">3. Follow-ups and diligence</td>
                      <td className="px-4 py-3.5 align-top text-navy/70">Months 3 to 4</td>
                      <td className="px-4 py-3.5 align-top text-navy/70">Interested investors have the information they asked for, and you know each one&apos;s next step</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3.5 align-top font-semibold text-navy">4. Closing</td>
                      <td className="px-4 py-3.5 align-top text-navy/70">Months 4 to 5</td>
                      <td className="px-4 py-3.5 align-top text-navy/70">Documents are signed, money has arrived and required filings are handled</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3.5 align-top font-semibold text-navy">5. Buffer</td>
                      <td className="px-4 py-3.5 align-top text-navy/70">Month 6</td>
                      <td className="px-4 py-3.5 align-top text-navy/70">You still have time to adjust if an investor drops out or a closing slips</td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <P>Notice that the phases overlap. You don&apos;t finish all your first meetings and then start diligence. One investor may be ready to sign while another is just getting your deck. That&apos;s normal. Plan the later phases at the same time as the earlier ones.</P>
              <H3>1. Prepare before anyone sees the raise</H3>
              <P>Decide how much you are raising, what you&apos;ll use it for and which milestone it gets you to. If you&apos;re asking for $2M for 10%, you&apos;re putting a $20M valuation on the company after the investment. Make sure you and your cofounders can explain that number the same way.</P>
              <P>Talk to your lawyer now about how you&apos;ll raise. Every offer and sale of securities, including by private companies, has to be registered with the SEC or qualify for an exemption, according to the <a href="https://www.sec.gov/resources-small-businesses/capital-raising-building-blocks/private-companies-sec" className={linkCls} target="_blank" rel="noopener noreferrer">SEC&apos;s guidance for private companies</a>. The same guidance says that, depending on context, publicity about a financing can itself be an offer. Sort that out before you start talking publicly about the round.</P>
              <P>Pick your target investors by stage, sector and check size, and find out whether they&apos;re investing now. An investor who loves your market but has finished deploying for the year is going to cost you weeks.</P>
              <H3>2. Group your first meetings together</H3>
              <P>Running investor conversations in parallel keeps the round moving. If you meet one investor, wait for an answer and only then start with the next, every delay adds to the total. When several investors are looking at the same time, you also get feedback faster and can compare where each one stands.</P>
              <P>Start with your own investors, advisors and contacts who can make introductions, then add the channels you need beyond them. <Link href="/blog/warm-investor-introductions-vs-cold-outreach" className={linkCls}>Warm introductions and cold outreach</Link> take very different amounts of your time. Whatever you use, tell every investor the same story. You can find the full checklist in <Link href="/blog/how-to-prepare-for-an-investor-meeting" className={linkCls}>how to prepare for an investor meeting</Link>.</P>
              <H3>3. Ask what happens next, every time</H3>
              <P>A good meeting can feel like progress without being progress. At the end of each conversation, ask what the investor&apos;s next step is, who else needs to see the deal and when you should expect to hear back. Send whatever you promised quickly.</P>
              <P>Also ask whether the investor leads rounds or prefers to join after someone else commits. In <a href="https://www.paulgraham.com/fr.html" className={linkCls} target="_blank" rel="noopener noreferrer">How to Raise Money</a>, Paul Graham points out that some investors will only invest once other investors have. That&apos;s fine, but you need to know it early. If everyone on your list is waiting for someone else, the round sits still.</P>
              <H3>4. Close each commitment and keep going until the money arrives</H3>
              <P>Treat a verbal yes as a step, not a result. Graham&apos;s rule in the same essay is that it isn&apos;t a deal until the money is in the bank. When an investor commits, agree on the documents and the timeline for the transfer with your lawyer, and track both.</P>
              <P>The instrument you use affects this phase. Y Combinator&apos;s <a href="https://www.ycombinator.com/documents" className={linkCls} target="_blank" rel="noopener noreferrer">SAFE</a> is a short standard contract that gives an investor the right to shares later, when the startup raises a priced round. A priced round sets a valuation now and involves its own set of negotiated documents. Neither choice removes the need for your own legal advice.</P>
            </Section>

            <Section label={"After the first sale"} title={"Form D and other steps after your first sale"}>
              <P>Closing isn&apos;t only about the investors. If your company relies on Regulation D, the <a href="https://www.sec.gov/resources-small-businesses/capital-raising-building-blocks/form-d" className={linkCls} target="_blank" rel="noopener noreferrer">SEC says</a> it must file Form D within 15 days after the first sale of securities. The company needs an EDGAR account first. The SEC says to consider applying as soon as you decide to raise under Regulation D, because processing the application takes time. Check with your counsel about state notice filings and any other requirements too.</P>
              <P>Put these on the same timeline as your investor meetings. They&apos;re easy to forget because they happen after the part that feels like the finish line.</P>
            </Section>

            <Section label={"Delays"} title={"What slows down a seed round"}>
              <P>Many delays come down to a few things you can control.</P>
              <CheckList
                items={[
                  <><B>Starting with too little runway.</B> When cash is short, you have less room to walk away from bad terms or wait for a better fit.</>,
                  <><B>Pitching before you&apos;re ready.</B> Fixing the deck, the numbers or the cap table while investors are waiting adds days to every conversation.</>,
                  <><B>Spending time on investors who aren&apos;t in market.</B> Some investors will take meetings even when they aren&apos;t actively deploying capital.</>,
                  <><B>Counting maybes as commitments.</B> &quot;I&apos;d invest if someone leads&quot; is not money. Track it separately.</>,
                  <><B>Sending inconsistent information.</B> If two founders give two different answers about the round, investors stop to figure out which one is right.</>,
                  <><B>Ignoring the calendar.</B> Holidays and travel slow decisions down. We wrote about one example in <Link href="/blog/investors-never-stop-looking" className={linkCls}>why the best raises start early</Link>.</>,
                ]}
              />
              <P>Keep one tracker for the whole round. For each investor, write down the last conversation, the next step, who owns it and when. Review it every week and be honest about which conversations have gone quiet.</P>
            </Section>

            <Section label={"If it stalls"} title={"What to do if your fundraising timeline slips"}>
              <P>First, go back to your cash. Update how many months you have left at your current spending, and decide now what you&apos;d cut if the round takes longer. Then look at the pattern in your tracker.</P>
              <P>If investors aren&apos;t taking meetings, the problem is usually access or targeting. Change who you&apos;re reaching and how. If you&apos;re getting meetings but no follow-ups, listen to the reasons investors give and look at whether your story, your traction or your terms are the issue. If investors commit and then stall, work with your lawyer to find out exactly what&apos;s holding up the closing.</P>
              <P>Sometimes the right call is to pause. Raise a smaller amount that gets you to a meaningful milestone, reduce spending, or go back to running the business and return with better numbers. You don&apos;t always need to raise right now. If the business can get to profitability without outside money, that&apos;s worth considering too.</P>
              <P>If you&apos;ve hired help and the raise is running long, check what that does to your bill. A monthly retainer keeps charging for every extra month. That&apos;s one reason to compare pricing before you sign, which we cover in <Link href="/blog/investor-introduction-firm-cost" className={linkCls}>what an investor introduction firm costs</Link>.</P>
            </Section>

            <Section label={"Where we fit"} title={"How personal introductions fit into your fundraising timeline"}>
              <P>At Investor Signals, we work with <Link href="/for-startups" className={linkCls}>founders raising $1M and up</Link> and <Link href="/for-fund-managers" className={linkCls}>fund managers raising a first, second or third fund</Link>. Fund managers have their own timeline, with a first close and a final close, and you can read more about that in <Link href="/blog/how-emerging-fund-managers-find-lps" className={linkCls}>how emerging fund managers find LPs</Link>.</P>
              <P>The best time to talk to us is while you&apos;re preparing, before your first meetings. We start with one working session on the raise, the structure and what it needs to close. Then matched investors who are in market review your materials and decide whether to meet. You meet the ones who asked. We also help you sharpen the narrative and deck, brief you on each investor and debrief every meeting.</P>
              <P>Introduced, never blasted. Nothing goes out in your name.</P>
              <P>We charge one flat engagement fee, scoped on your first call and agreed before we start. No success fees, no percentage of your round and no equity. The fee doesn&apos;t change with how long your round takes. We don&apos;t guarantee that a raise will close. What we control is who you meet and how prepared you are. The decision is always the investor&apos;s. You&apos;ll find more detail in our <Link href="/faq" className={linkCls}>FAQ</Link>.</P>
              <div className="my-8 border-l-2 border-gold-500 bg-paper-tint px-7 py-6">
                <p className="mb-2 font-serif text-[1.3rem] font-semibold text-navy">Planning a $1M+ raise? Book a call with us.</p>
                <p className="mb-4 font-sans text-[0.975rem] leading-[1.7] text-navy/75">Bring us the raise and tell us when you need the money. We will tell you the truth about it on the first call, including whether our network fits your timeline.</p>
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
              <div className="mt-8">
                <ArrowLink href="/request-an-introduction">Book a call to request an introduction</ArrowLink>
              </div>
              <p className="mt-6 font-serif text-[1.1rem] italic text-navy">The Investor Signals team</p>
            </Section>

            <p className="mt-16 border-t border-navy/10 pt-8 font-sans text-[0.8125rem] leading-[1.7] text-navy/50">
              Investor Signals arranges introductions and is not a broker-dealer or investment adviser. Nothing
              here is investment or legal advice, and we do not guarantee that any raise will close. All investment
              decisions are made solely by the parties involved.
            </p>
          </div>
        </div>
      </article>

      <section className="border-t border-navy/10">
        <div className="container-edge py-14 md:py-16">
          <div className="mx-auto max-w-[46rem]">
            <Reveal>
              <p className="eyebrow mb-6">Keep reading</p>
              <ul className="space-y-3">
                {[
                  { href: "/for-startups", label: "Investor introductions for founders raising $1M and up" },
                  { href: "/for-fund-managers", label: "LP introductions for fund managers" },
                  { href: "/faq", label: "FAQ: how our investor introductions work" },
                  {
                    href: "/blog/investor-introduction-firm-cost",
                    label: "What an investor introduction firm costs: flat fee vs. success fee vs. retainer",
                  },
                  {
                    href: "/blog/warm-investor-introductions-vs-cold-outreach",
                    label: "Warm investor introductions vs. cold outreach: what actually gets meetings",
                  },
                  {
                    href: "/blog/how-emerging-fund-managers-find-lps",
                    label: "How emerging fund managers find LPs and family offices (Fund I, II and III)",
                  },
                  {
                    href: "/blog/how-to-prepare-for-an-investor-meeting",
                    label: "How to prepare for an investor meeting (founders raising $1M+)",
                  },
                  {
                    href: "/blog/investors-never-stop-looking",
                    label: "Investors never stop looking",
                  },
                ].map((l) => (
                  <li key={l.href}>
                    <Link
                      href={l.href}
                      className="font-sans text-[1.0625rem] leading-[1.7] text-navy underline decoration-gold-500/60 decoration-1 underline-offset-4 transition-colors duration-300 hover:decoration-gold-600"
                    >
                      {l.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </Reveal>
          </div>
        </div>
      </section>

      <NewsletterCta />
      <ClosingCta />
    </>
  );
}
