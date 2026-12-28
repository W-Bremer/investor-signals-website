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

const post = getPost("how-to-vet-a-fundraising-firm")!;

export const metadata: Metadata = pageMeta({
  path: "/blog/how-to-vet-a-fundraising-firm",
  title: post.title,
  description: post.seoDescription ?? post.description,
  type: "article",
  publishedTime: post.date,
  modifiedTime: post.modified ?? post.date,
});

const FAQS: { q: string; a: string }[] = [
  {
    q: "How do I vet a fundraising firm or investor introduction service?",
    a: "Ask how the firm gets paid, whether anything goes out in your name, how investors are chosen and whether they agree to meet before anything is booked, what the firm does and does not do in the transaction, and whether it will put its answers in writing. Then check the people and the firm against public records such as FINRA BrokerCheck. Walk away from anyone who guarantees a raise or is vague about how your materials reach investors.",
  },
  {
    q: "What are the red flags when hiring a fundraising consultant?",
    a: "The biggest red flags are a guarantee that you will raise, pressure to sign quickly, vague answers about who the investors are and how they are contacted, outreach sent to a list in your name, fees that are unclear or grow in ways nobody explains, and a firm that will not say whether it is a broker-dealer or what it is allowed to do.",
  },
  {
    q: "Is a fundraising advisor worth it?",
    a: "It depends on what you are buying. An advisor is worth considering when it gives you meetings with investors who fit your raise and asked to meet you, plus real preparation for those meetings. It is harder to justify when you are paying for a list, for volume, or for a promise. Compare what the fee buys and how the firm behaves once you are in the middle of a raise, not just the price.",
  },
  {
    q: "What is the difference between a placement agent and an investor introduction firm?",
    a: "A placement agent is engaged to help place securities with investors and is typically paid based on the transaction. An investor introduction firm like Investor Signals arranges introductions: it matches your raise with investors it knows, and a meeting happens only when the investor has reviewed your materials and asked for it. Investor Signals is not a broker-dealer and does not solicit, recommend or negotiate investments, handle funds, or take any part in the terms of a raise.",
  },
  {
    q: "Should I check a fundraising firm on FINRA BrokerCheck?",
    a: "Yes, it is a sensible step for any firm you are considering. BrokerCheck is a free tool from FINRA that lets you research the professional backgrounds of brokerage firms, investment adviser firms and investment professionals, including registration history and disclosures. If a firm says it is a registered broker-dealer, confirm it there. If it says it is not, ask what it does and does not do, and get that answer in writing.",
  },
  {
    q: "Does Investor Signals guarantee introductions will lead to funding?",
    a: "No. Nobody honest guarantees a raise. What we control is who you meet and how prepared you are when you meet them. Every meeting begins with an investor who has already read your materials and asked to talk, and the investment decision is always theirs.",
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

const COMPARE_ROWS = [
  {
    type: "Placement agent",
    does: "Engaged to help place securities with investors, often taking part in the process of raising the capital",
    paid: "Typically tied to the transaction, such as a percentage of the capital raised",
    ask: "Are you a registered broker-dealer, and what exactly will you do in the raise?",
  },
  {
    type: "Fundraising consultant or advisor",
    does: "Helps with strategy, materials, positioning and process. May or may not make introductions",
    paid: "Often a retainer or project fee, sometimes with a success fee on top",
    ask: "What do I get besides advice, and will you introduce me to investors?",
  },
  {
    type: "Investor introduction firm",
    does: "Introduces you to investors. At Investor Signals, the investor reviews your materials and asks to meet before anything is booked",
    paid: "Varies by firm. Investor Signals charges one flat engagement fee, with no success fees and no equity",
    ask: "Does anything go out in my name, and does the investor agree before a meeting exists?",
  },
];

const RED_FLAGS = [
  {
    flag: "They guarantee you will raise",
    why: "Nobody controls an investor's decision. A guarantee is a sales line, not a plan.",
  },
  {
    flag: "Your deck goes out to a list in your name",
    why: "Mass outreach spends your reputation with investors you never chose, and you may not find out who received it.",
  },
  {
    flag: "They cannot explain who the investors are",
    why: "If a firm cannot tell you what kind of investors it knows and how it knows them, you cannot judge fit.",
  },
  {
    flag: "The fee is vague or keeps changing",
    why: "You should know the full structure, what makes it grow, and whether equity or warrants are involved before you sign.",
  },
  {
    flag: "They will not say what they are allowed to do",
    why: "A straight answer about whether a firm is a broker-dealer, and what role it plays in the transaction, tells you a lot.",
  },
  {
    flag: "Pressure to sign quickly",
    why: "A firm that is confident in its process will give you time to read the terms and ask questions.",
  },
  {
    flag: "No plan for preparation or follow-up",
    why: "An introduction only helps if you are ready for the meeting and know what happens after it.",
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

export default function VetFundraisingFirmPage() {
  return (
    <>
      <JsonLd data={articleJsonLd} />
      <JsonLd data={faqJsonLd} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Insights", path: "/blog" },
          { name: post.title, path: "/blog/how-to-vet-a-fundraising-firm" },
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
                <B>Vet the process, the pay and the promises.</B> To vet a fundraising firm or investor introduction
                service, find out how it gets paid, whether anything goes out in your name, how investors are chosen
                and whether they agree to meet before anything is booked, and what the firm does and does not do in
                the transaction. Get the answers in writing, and walk away from anyone who guarantees a raise.
              </p>
              <p className="mb-0 font-sans text-[0.975rem] leading-[1.75] text-navy/75">
                If you are a founder raising $1M or more, or a fund manager deciding whether to hire help, here is how
                I would compare a placement agent, a fundraising consultant and an investor introduction firm, the red
                flags I would watch for, and the questions I would ask before signing, including the ones you should
                ask us.
              </p>
            </div>

            <Section label="Why it matters" title="You are trusting someone with your name and your raise">
              <P>
                Hiring help with a raise is a big decision. You are not just buying a service. You are letting
                someone represent your company or your fund to investors, and investors remember how they were
                approached.
              </P>
              <P>
                Most founders and fund managers I talk to are not short of offers. They get pitched by consultants,
                agencies, placement agents and introduction firms, and the pitches can sound alike. The difference
                shows up in the details: how the firm gets paid, how your materials reach investors, and what happens
                when an investor says no.
              </P>
              <P>
                The way I see it, vetting a firm is less about the pitch and more about the process. Ask specific
                questions, listen for specific answers, and get them in writing.
              </P>
            </Section>

            <Section label="Know the options" title="Placement agent vs. fundraising consultant vs. investor introduction firm">
              <P>
                These labels get used loosely, so start by understanding what each kind of firm usually does. The
                table is a general guide, not a legal definition. What matters is what a firm actually does and how
                it gets paid.
              </P>
              <div className="my-8 overflow-x-auto rounded-[3px] border border-navy/10">
                <table className="w-full min-w-[40rem] border-collapse text-left font-sans text-[0.9rem]">
                  <thead>
                    <tr className="border-b border-navy/15 bg-paper-tint text-[0.75rem] uppercase tracking-[0.08em] text-navy/60">
                      <th className="px-4 py-3.5 font-semibold">Type of firm</th>
                      <th className="px-4 py-3.5 font-semibold">What it usually does</th>
                      <th className="px-4 py-3.5 font-semibold">How it is usually paid</th>
                      <th className="px-4 py-3.5 font-semibold text-navy">What to ask</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-navy/10 bg-white">
                    {COMPARE_ROWS.map((row) => (
                      <tr key={row.type}>
                        <td className="px-4 py-3.5 align-top font-semibold text-navy">{row.type}</td>
                        <td className="px-4 py-3.5 align-top text-navy/70">{row.does}</td>
                        <td className="px-4 py-3.5 align-top text-navy/70">{row.paid}</td>
                        <td className="px-4 py-3.5 align-top font-medium text-navy">{row.ask}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <P>
                One point is worth understanding before you sign with anyone. The SEC&apos;s{" "}
                <a
                  href="https://www.sec.gov/about/divisions-offices/division-trading-markets/division-trading-markets-compliance-guides/guide-broker-dealer-registration"
                  className={linkCls}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Guide to Broker-Dealer Registration
                </a>{" "}
                lists &ldquo;finders&rdquo; and people who find investors for issuers, &ldquo;even in a
                &lsquo;consultant&rsquo; capacity,&rdquo; among those who may need to register as a broker, depending
                on the facts. It says the analysis looks at what the person actually does, and it asks, among other
                things, whether compensation depends on or is related to the outcome or size of the transaction. That
                is one reason to ask any firm how it is paid and whether it is a broker-dealer. This is general
                information, not legal advice, so talk to your own counsel about your situation.
              </P>
              <P>
                For how the different pricing models work and what each one rewards, see{" "}
                <Link href="/blog/investor-introduction-firm-cost" className={linkCls}>
                  What an investor introduction firm costs: flat fee vs. success fee vs. retainer
                </Link>
                .
              </P>
            </Section>

            <Section label="Red flags" title="Red flags when vetting a fundraising firm">
              <P>
                None of these on its own tells you everything about a firm. But each one is a reason to slow down and
                ask more questions.
              </P>
              <div className="my-8 overflow-x-auto rounded-[3px] border border-navy/10">
                <table className="w-full border-collapse text-left font-sans text-[0.9rem]">
                  <thead>
                    <tr className="border-b border-navy/15 bg-paper-tint text-[0.75rem] uppercase tracking-[0.08em] text-navy/60">
                      <th className="px-4 py-3.5 font-semibold">Red flag</th>
                      <th className="px-4 py-3.5 font-semibold text-navy">Why it matters</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-navy/10 bg-white">
                    {RED_FLAGS.map((row) => (
                      <tr key={row.flag}>
                        <td className="px-4 py-3.5 align-top font-semibold text-navy">{row.flag}</td>
                        <td className="px-4 py-3.5 align-top text-navy/70">{row.why}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <P>
                The one I would treat as decisive is the guarantee. Our own disclosures say it plainly: be careful
                with anyone in this industry who promises you will raise. The decision is always the
                investor&apos;s.
              </P>
              <P>
                The second is outreach in your name. If a firm plans to send your deck to a list, ask how many
                people, who they are, and whether any of them asked to see it. We wrote about why that matters in{" "}
                <Link href="/blog/warm-investor-introductions-vs-cold-outreach" className={linkCls}>
                  Warm investor introductions vs. cold outreach
                </Link>
                .
              </P>
            </Section>

            <Section label="Questions to ask" title="Questions to ask a fundraising firm before you hire">
              <P>Whoever you talk to, including us, ask these and get the answers in writing:</P>
              <ol className="mb-5 space-y-4">
                {[
                  [
                    "How are you paid, and does the fee change?",
                    "Flat fee, retainer, success fee, or a mix. Ask what makes it grow, and whether equity or warrants are part of it.",
                  ],
                  [
                    "Does anything go out in my name?",
                    "Find out whether your materials are sent to a list, or whether each investor sees them and decides.",
                  ],
                  [
                    "Who are the investors, and how do you know them?",
                    "Ask what kinds of investors are in the network, how they joined, and how the firm knows what they want to see.",
                  ],
                  [
                    "Does the investor agree to meet before anything is booked?",
                    "A meeting the investor asked for is a different conversation from one you had to chase.",
                  ],
                  [
                    "What happens when an investor passes?",
                    "You want to know, and you want to know why. A pass with a reason is useful.",
                  ],
                  [
                    "What do you do to prepare me for the meetings?",
                    "Ask about the deck, the narrative, the hard questions, pricing and debriefs, not just introductions.",
                  ],
                  [
                    "Are you a broker-dealer, and what do you do in the transaction?",
                    "Know who you are hiring and what they are and are not allowed to do. If they say they are registered, check.",
                  ],
                  [
                    "Do you guarantee we raise?",
                    "If the answer is yes, be careful. Nobody honest guarantees a raise.",
                  ],
                  [
                    "Can I see the engagement terms before I sign?",
                    "Scope, timeline, fees and what happens if things change should all be clear on paper.",
                  ],
                ].map(([q, a], i) => (
                  <li key={q} className="flex gap-5">
                    <span className="w-7 shrink-0 font-serif text-[1.6rem] font-semibold leading-none text-gold-600">
                      {i + 1}
                    </span>
                    <div className="min-w-0 flex-1">
                      <h3 className="mb-1 font-serif text-[1.2rem] font-semibold leading-snug text-navy">{q}</h3>
                      <p className="font-sans text-[1.0625rem] leading-[1.7] text-navy/75">{a}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Section>

            <Section label="Do your own checks" title="Check the firm and the people yourself">
              <P>
                Questions are only half of vetting. Do a little homework of your own before you sign.
              </P>
              <CheckList
                items={[
                  <>
                    <B>Search public records.</B>{" "}
                    <a
                      href="https://www.finra.org/investors/investing/working-with-investment-professional/about-brokercheck"
                      className={linkCls}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      FINRA BrokerCheck
                    </a>{" "}
                    is a free tool for researching the professional backgrounds of brokerage firms, investment
                    adviser firms and investment professionals, including registration history and disclosures.
                    Check both the firm and the people.
                  </>,
                  <>
                    <B>Read the agreement.</B> Look for the fee structure, what is included, how long it runs, and
                    what happens if the raise takes longer than planned.
                  </>,
                  <>
                    <B>Ask for references you can actually call.</B> Ask what the process was like, how investors
                    were approached, and how the firm communicated when things slowed down.
                  </>,
                  <>
                    <B>Notice how they treat you on the first call.</B> A firm that tells you the truth about where
                    your raise stands, including when it is not a fit, is showing you how it will work with you.
                  </>,
                ]}
              />
            </Section>

            <Section label="Is it worth it" title="Is a fundraising advisor worth it?">
              <P>
                It depends on what you are buying and where your raise stands. If you already have strong
                relationships with the right investors, you may not need help getting meetings. If you are spending
                months chasing investors who were never a fit, the question is different.
              </P>
              <P>
                When you weigh it, look at three things. First, <B>who you will meet</B>: investors who fit your
                raise and asked to meet you, or a long list. Second, <B>how you will show up</B>: whether the firm
                helps you prepare, or only opens the door. Third, <B>how the firm is paid</B>: whether its incentives
                line up with what is right for you.
              </P>
              <P>
                If what you want is volume, a personal introduction firm is the wrong fit, and we will tell you so on
                the first call. Founders who would rather have five conversations that matter than five hundred that
                do not are the ones we are built for.
              </P>
            </Section>

            <Section label="How we answer" title="How Investor Signals answers these questions">
              <P>
                I would rather you ask us the same questions you ask everyone else. Here is how we answer them.
              </P>
              <CheckList
                items={[
                  <>
                    <B>Introduced, never blasted.</B> We make direct, personal introductions to investors in our
                    private network of <B>250+ signed participants</B>. Nothing goes out in your name.
                  </>,
                  <>
                    <B>The investor decides first.</B> Matched investors review your materials, and every meeting
                    begins with an investor who has already said the opportunity is in their lane.
                  </>,
                  <>
                    <B>Passes come back to you.</B> When an investor passes, we tell you, and where we can, why.
                  </>,
                  <>
                    <B>Preparation is included.</B> For{" "}
                    <Link href="/for-startups" className={linkCls}>
                      founders raising $1M and up
                    </Link>
                    , that means a cited briefing on each investor, narrative and deck work, rehearsing hard
                    questions, round pricing and debriefs. For{" "}
                    <Link href="/for-fund-managers" className={linkCls}>
                      fund managers raising a first, second or third fund
                    </Link>
                    , it means briefings on each allocator, your fund story sharpened for LPs, and support between
                    meetings.
                  </>,
                  <>
                    <B>One flat fee.</B> One flat engagement fee, scoped on your first call and agreed before we
                    start. No success fees, no percentage of your round and no equity.
                  </>,
                  <>
                    <B>Clear about what we are.</B> Investor Signals is not a broker-dealer. We provide introductions
                    and advisory services, and we do not solicit, recommend or negotiate investments, handle funds,
                    or take any part in the terms of a raise.
                  </>,
                  <>
                    <B>No guarantees.</B> We do not guarantee that any raise will close, and we put that in writing
                    with every engagement.
                  </>,
                ]}
              />
              <P>
                More answers are on our{" "}
                <Link href="/faq" className={linkCls}>
                  FAQ
                </Link>
                . Once meetings are booked, see{" "}
                <Link href="/blog/how-to-prepare-for-an-investor-meeting" className={linkCls}>
                  how to prepare for an investor meeting
                </Link>
                . Fund managers can also read{" "}
                <Link href="/blog/how-emerging-fund-managers-find-lps" className={linkCls}>
                  how emerging fund managers find LPs and family offices
                </Link>
                .
              </P>

              <div className="my-8 border-l-2 border-gold-500 bg-paper-tint px-7 py-6">
                <p className="mb-2 font-serif text-[1.3rem] font-semibold text-navy">
                  Raising $1M or more, or raising a fund? Ask us anything on this list.
                </p>
                <p className="mb-4 font-sans text-[0.975rem] leading-[1.7] text-navy/75">
                  Bring us the raise. We will tell you the truth about it on the first call, including whether the
                  network fits.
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
