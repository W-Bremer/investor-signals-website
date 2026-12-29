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

const post = getPost("how-to-find-investors-for-your-startup")!;

export const metadata: Metadata = pageMeta({
  path: "/blog/how-to-find-investors-for-your-startup",
  title: post.title,
  description: post.seoDescription ?? post.description,
  type: "article",
  publishedTime: post.date,
  modifiedTime: post.modified ?? post.date,
});

const FAQS: { q: string; a: string }[] = [
  {
    "q": "How do I find investors for a startup?",
    "a": "Start with your existing investors, advisors, customers and fellow founders, and ask them for specific introductions. Beyond that, founders can apply to accelerators, contact investors directly by email or LinkedIn, research investors through databases and platforms, run an equity crowdfunding campaign, or hire a placement agent or an investor introduction firm. Choose investors by stage, sector and check size before you choose the channel."
  },
  {
    "q": "Where can I find angel investors and VCs?",
    "a": "Angel investors can be found through your own contacts, angel groups and syndicates, and directories such as the Angel Capital Association's. Venture capital funds can be found by looking at which firms have invested in similar companies at your stage, through accelerators, and through introductions. In both cases, check that the investor is a fit for your stage, sector and round size."
  },
  {
    "q": "What is the best way to raise a seed round?",
    "a": "There is no single best way. A founder with a well-connected network may raise most of a seed round through personal introductions. A very early team may benefit from an accelerator, and a startup with a loyal customer base may consider equity crowdfunding. Many founders combine their own network with one other route."
  },
  {
    "q": "How can a startup raise $1M?",
    "a": "A startup can raise $1M by bringing together angels, syndicates, venture funds and family offices, often through more than one channel. Plan for several investors rather than assuming one will fill the round, and be clear about how the money will be used. Cost, equity, timing and privacy all differ by route."
  },
  {
    "q": "Is equity crowdfunding better than private investor introductions?",
    "a": "It depends on your audience. Equity crowdfunding under Regulation Crowdfunding lets a company sell securities to the public through a broker-dealer or funding portal, with required disclosures. Private investor introductions put you in conversations with a smaller number of selected investors. Crowdfunding suits founders with an engaged community, while introductions suit founders who want direct conversations with investors who fit their round."
  },
  {
    "q": "What does Investor Signals charge for investor introductions?",
    "a": "Investor Signals charges one flat engagement fee, scoped on the first call and agreed before work starts. There are no success fees, no percentage of the round and no equity. Nothing goes out in the founder's name, and Investor Signals does not guarantee that any raise will close."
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

export default function FindInvestorsForStartupPage() {
  return (
    <>
      <JsonLd data={articleJsonLd} />
      <JsonLd data={faqJsonLd} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Insights", path: "/blog" },
          { name: post.title, path: "/blog/how-to-find-investors-for-your-startup" },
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
                <B>Start with the people who already know you, then pick a second route that reaches investors whose stage, check size and sector match your round.</B> To find investors for a startup raising $1M or more, founders usually combine their own network with one or more of these: accelerators, cold email and LinkedIn, investor databases and platforms, equity crowdfunding, placement agents and investor introduction firms. Each one costs you something different: time, cash, equity or public exposure.
              </p>
              <p className="mb-0 font-sans text-[0.975rem] leading-[1.75] text-navy/75">
                I&apos;m Bryce Holloway, CEO of Investor Signals. For full transparency, we run one of these routes. I&apos;ll still tell you where each one is a good choice and where it isn&apos;t, including ours.
              </p>
            </div>

            <Section label={"Before you start"} title={"Decide who you need to raise $1M before you start looking"}>
              <P>Founders ask me where to find investors a lot. My first question back is what kind of investor the round needs. If you need $1M and most of the people on your list write much smaller checks, you need a lot of yeses. If you target funds that only invest later, you can have great meetings and still get nowhere.</P>
              <P>The <a href="https://www.sec.gov/resources-small-businesses/capital-raising-building-blocks/early-stage-investors" className={linkCls} target="_blank" rel="noopener noreferrer">SEC&apos;s overview of early-stage investors</a> describes angel investors as generally high-net-worth individuals who invest their own money, often at seed stage, and who often come together in syndicates. Venture capital funds invest pooled money, and they can syndicate with other funds too. Family offices are another source of private capital, and some invest directly in companies.</P>
              <P>Write down how much you are raising, what the money is for, and which milestones it gets you to. Then work out what a realistic mix of checks looks like. One investor rarely fills a whole round, so plan for that. And if your business is profitable and growing steadily, ask yourself whether you need to sell equity at all. Sometimes you don&apos;t.</P>
            </Section>

            <Section label={"The comparison"} title={"Seven ways to find investors for a startup, compared"}>
              <P>Terms vary from one provider to the next, so treat this as a starting point and read the actual agreements.</P>
              <div className="my-8 overflow-x-auto rounded-[3px] border border-navy/10">
                <table className="w-full min-w-[40rem] border-collapse text-left font-sans text-[0.9rem]">
                  <thead>
                    <tr className="border-b border-navy/15 bg-paper-tint text-[0.75rem] uppercase tracking-[0.08em] text-navy/60">
                      <th className="px-4 py-3.5 font-semibold">Route</th>
                      <th className="px-4 py-3.5 font-semibold">Best when</th>
                      <th className="px-4 py-3.5 font-semibold">Main tradeoff</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-navy/10 bg-white">
                    <tr>
                      <td className="px-4 py-3.5 align-top font-semibold text-navy">Your own network</td>
                      <td className="px-4 py-3.5 align-top text-navy/70">Existing investors, advisors or fellow founders know people who fit</td>
                      <td className="px-4 py-3.5 align-top text-navy/70">Little or no direct cost, but limited by who you already know</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3.5 align-top font-semibold text-navy">Accelerators</td>
                      <td className="px-4 py-3.5 align-top text-navy/70">You are early and want mentoring, a cohort and a first check</td>
                      <td className="px-4 py-3.5 align-top text-navy/70">You have to be accepted, and many programs take equity</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3.5 align-top font-semibold text-navy">Cold email and LinkedIn</td>
                      <td className="px-4 py-3.5 align-top text-navy/70">You have a short list of very specific investors and time to write to each</td>
                      <td className="px-4 py-3.5 align-top text-navy/70">Cheap and under your control, but research and follow-up take your time</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3.5 align-top font-semibold text-navy">Investor databases and platforms</td>
                      <td className="px-4 py-3.5 align-top text-navy/70">You want to research investors yourself or create a profile they can find</td>
                      <td className="px-4 py-3.5 align-top text-navy/70">A name or a profile is not a relationship, and data can be out of date</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3.5 align-top font-semibold text-navy">Equity crowdfunding</td>
                      <td className="px-4 py-3.5 align-top text-navy/70">You have customers or a community willing to back you in public</td>
                      <td className="px-4 py-3.5 align-top text-navy/70">Public disclosures, ongoing reporting and the work of running a campaign</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3.5 align-top font-semibold text-navy">Placement agents and broker-dealers</td>
                      <td className="px-4 py-3.5 align-top text-navy/70">You want a licensed firm to market the offering and help place the securities</td>
                      <td className="px-4 py-3.5 align-top text-navy/70">Usually paid on the transaction, and the firm needs to be properly registered</td>
                    </tr>
                    <tr>
                      <td className="px-4 py-3.5 align-top font-semibold text-navy">Investor introduction firms</td>
                      <td className="px-4 py-3.5 align-top text-navy/70">Your own network has run out and you want personal introductions to investors who fit</td>
                      <td className="px-4 py-3.5 align-top text-navy/70">You pay a fee, so check the quality of the introductions and who controls the outreach</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </Section>

            <Section label={"The routes"} title={"The honest tradeoffs of each way to find investors"}>
              <H3>1. Your own network</H3>
              <P>Start here. Existing investors, advisors, customers and founders who raised recently from investors you want to meet are the natural place to ask. You spend nothing beyond your time, and the person making the introduction already knows your work.</P>
              <P>Be specific when you ask. Instead of &quot;do you know any investors?&quot;, name the kind of investor you need, by stage, sector and check size, or name the firm. Make it easy for them to say no.</P>
              <P>The limit is obvious. If you have already raised before, or your cofounders come out of well-connected companies, your network can carry a lot of the round. If you are a first-time founder outside the big startup hubs, it may not. Don&apos;t spend months waiting for your contacts to produce people they don&apos;t know.</P>
              <H3>2. Accelerators</H3>
              <P>An accelerator gives you a fixed-length program, mentoring, a group of other founders and usually a line to investors, often through a demo day. If you are early and want help building the company as well as raising, this can be a strong option.</P>
              <P>The cost is usually equity. For one example, <a href="https://www.ycombinator.com/deal" className={linkCls} target="_blank" rel="noopener noreferrer">Y Combinator&apos;s standard deal</a> invests $500,000 in every accepted company: $125,000 for a fixed 7%, plus $375,000 on an uncapped MFN SAFE, along with the right to invest in later rounds. Other programs set their own terms, and some charge fees.</P>
              <P>You also have to get in, and you work on the program&apos;s calendar. If you are raising $1M or more, an accelerator check may be only part of what you need. Read what you give up now and in future rounds before you accept.</P>
              <H3>3. Cold email and LinkedIn</H3>
              <P>Cold outreach is cheap, and you control every word. It makes the most sense when there are a handful of investors who are an unusually good fit and you know nobody who can introduce you. Find the right partner at the fund, give them a specific reason you are writing, and keep it short.</P>
              <P>I wouldn&apos;t hand this to an agency that sends messages in bulk under your name. Investors remember how they were approached. We compared these approaches in detail in <Link href="/blog/warm-investor-introductions-vs-cold-outreach" className={linkCls}>warm investor introductions vs. cold outreach</Link>, so I won&apos;t repeat it here.</P>
              <H3>4. Investor databases and platforms</H3>
              <P>Databases and directories help you build and narrow a list. You can filter venture funds and angel groups by sector, stage and location, and see who has invested in companies like yours. Some platforms go further and let you create a profile or submit your company for investors to review.</P>
              <P>For angels specifically, the <a href="https://angelcapitalassociation.org/directory" className={linkCls} target="_blank" rel="noopener noreferrer">Angel Capital Association directory</a> lists angel groups and other member organizations and links to their investment preferences and processes. The association also advises founders to check whether there are fees for presenting to an investor group or joining a platform.</P>
              <P>Use databases for research. A listing can tell you an investor once backed a company in your sector. It usually can&apos;t tell you whether that person is deploying capital this quarter. If you submit through a platform, ask who actually sees your materials and whether you will hear back at all.</P>
              <H3>5. Equity crowdfunding</H3>
              <P>Under <a href="https://www.investor.gov/introduction-investing/general-resources/news-alerts/alerts-bulletins/investor-bulletins/updated-11" className={linkCls} target="_blank" rel="noopener noreferrer">Regulation Crowdfunding</a>, a US company can sell securities to the investing public, including people who are not accredited investors. The offering has to go through the online platform of a broker-dealer or a funding portal. The company must disclose information about its business, the offering and how it plans to use the money, and it generally has to file information annually afterward.</P>
              <P>This works best if you already have customers or a community that wants to be part of the company. Those people can become advocates. The tradeoff is that you are fundraising in public, including where competitors can read it. You also have to run the campaign, pay the platform and legal costs set out in your agreement, and communicate with a larger group of investors afterward.</P>
              <H3>6. Placement agents and broker-dealers</H3>
              <P>A placement agent is hired to help sell the securities in a private placement. Depending on the engagement, it may market the offering to its investor contacts and take part in negotiating terms. These firms are typically paid a fee tied to the capital raised, sometimes with a retainer.</P>
              <P>This route can suit a larger or more complicated raise where the founder wants a firm to run the transaction process. The tradeoff is the cost and the incentive: a fee that depends on closing can reward closing quickly. The <a href="https://www.sec.gov/about/divisions-offices/division-trading-markets/division-trading-markets-compliance-guides/guide-broker-dealer-registration" className={linkCls} target="_blank" rel="noopener noreferrer">SEC&apos;s Guide to Broker-Dealer Registration</a> lists people who act as placement agents for private placements among those who may need to register as a broker, depending on what they actually do. It also asks whether a person&apos;s compensation depends on the outcome or size of the transaction. Before you sign, confirm registration on <a href="https://www.finra.org/investors/investing/working-with-investment-professional/about-brokercheck" className={linkCls} target="_blank" rel="noopener noreferrer">FINRA BrokerCheck</a>.</P>
              <P>We break down the pricing differences in <Link href="/blog/investor-introduction-firm-cost" className={linkCls}>what an investor introduction firm costs</Link>.</P>
              <H3>7. Investor introduction firms</H3>
              <P>An investor introduction firm connects you with investors it already knows. The useful version of this solves a specific problem: you have a real business and a clear ask, and the people you know have taken you as far as they can.</P>
              <P>The label covers a wide range of services. Some are just outreach agencies with a different name. Ask any introduction firm, including us, who the investors are, whether the investor agrees to meet before anything is booked, whether anything goes out in your name, and exactly how the firm gets paid.</P>
            </Section>

            <Section label={"Where we fit"} title={"How Investor Signals introduces founders to investors"}>
              <P>We make direct, personal investor introductions. <B>Introduced, never blasted.</B> Nothing goes out in your name.</P>
              <P>We start with one working session on the raise. Then we match it against investors in our private network of 250+ signed participants, including individual investors, family offices, angel groups and syndicates, and venture funds. Every one of them joined by signed agreement and told us what they want to see, and we check in each quarter on who is deploying. Matched investors review your materials, and a meeting only exists once the investor has read them and asked for it. If they pass, we tell you and, where we can, why.</P>
              <P>For <Link href="/for-startups" className={linkCls}>founders raising $1M and up</Link>, an engagement also includes a cited briefing on each investor, work on your narrative and deck, rehearsing the hard questions, and a debrief after every meeting. The terms are one flat engagement fee, agreed before we start. No success fees, no percentage of your round and no equity.</P>
              <P>That fee is an upfront cost, so it should only make sense to you if the meetings are worth it. If what you want is volume, we are the wrong firm, and we will tell you so on the first call. We are not a broker-dealer, and we don&apos;t solicit, recommend or negotiate investments. We also don&apos;t guarantee that any raise will close. The decision is always the investor&apos;s.</P>
              <P>If you are raising a fund rather than capital for a company, see our <Link href="/for-fund-managers" className={linkCls}>LP introductions for fund managers</Link> and our guide to <Link href="/blog/how-emerging-fund-managers-find-lps" className={linkCls}>how emerging fund managers find LPs and family offices</Link>. More on our process is in the <Link href="/faq" className={linkCls}>FAQ</Link>.</P>
            </Section>

            <Section label={"Choosing"} title={"How to choose the best way to raise a seed round or a $1M+ round"}>
              <P>There is no single best way to raise a seed round. It depends on your stage, who already follows your company and how much time you have. Here is how I would think about it:</P>
              <CheckList
                items={[
                  <>
                    <B>Use your own network first.</B> Whatever else you choose, start with the people who can vouch for you.
                  </>,
                  <>
                    <B>Consider an accelerator if you are early.</B> Weigh the mentoring and network against the equity and the timing.
                  </>,
                  <>
                    <B>Consider crowdfunding if your customers are your biggest supporters.</B> Be comfortable making your business details public.
                  </>,
                  <>
                    <B>Research with databases, and keep any cold outreach small.</B> Save it for investors you can&apos;t reach another way.
                  </>,
                  <>
                    <B>Talk to a registered broker-dealer if you need help marketing and placing the offering itself.</B> Understand every fee tied to the transaction.
                  </>,
                  <>
                    <B>Talk to an introduction firm if your main problem is access.</B> You need to meet specific kinds of investors, and you want those meetings to be with people who chose to be there.
                  </>,
                ]}
              />
              <P>If you combine routes, keep one list of every investor who hears about you and how. That way the same investor doesn&apos;t get your story from three different places, and nothing you tell one group contradicts another. Use the same story and the same numbers with everyone.</P>
              <P>Whichever route you use to sell securities, check the legal setup with your own counsel. The <a href="https://www.sec.gov/resources-small-businesses/capital-raising-building-blocks/private-companies-sec" className={linkCls} target="_blank" rel="noopener noreferrer">SEC notes</a> that it regulates the offer and sale of all securities, including those of private companies, and that in context a company&apos;s publicity can itself be considered an offer.</P>
              <div className="my-8 border-l-2 border-gold-500 bg-paper-tint px-7 py-6">
                <p className="mb-2 font-serif text-[1.3rem] font-semibold text-navy">Raising $1M or more? Book a call with us.</p>
                <p className="mb-4 font-sans text-[0.975rem] leading-[1.7] text-navy/75">Bring us the raise. We will tell you the truth about it on the first call, including whether our network fits or whether another route makes more sense for you.</p>
                <ArrowLink href="/request-an-introduction">Request an introduction</ArrowLink>
              </div>
              <P>Once you have meetings on the calendar, read <Link href="/blog/how-to-prepare-for-an-investor-meeting" className={linkCls}>how to prepare for an investor meeting</Link>. The introduction gets you into the room. What you do there is still up to you.</P>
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
