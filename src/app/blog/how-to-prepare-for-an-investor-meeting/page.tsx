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

const post = getPost("how-to-prepare-for-an-investor-meeting")!;

export const metadata: Metadata = pageMeta({
  path: "/blog/how-to-prepare-for-an-investor-meeting",
  title: post.title,
  description: post.seoDescription ?? post.description,
  type: "article",
  publishedTime: post.date,
  modifiedTime: post.modified ?? post.date,
});

const FAQS: { q: string; a: string }[] = [
  {
    q: "How do you prepare for an investor meeting?",
    a: "Start with the person across the table: research the investor's thesis, stage, check size and recent investments, and know why this meeting exists. Then get clear on your own story: one narrative you tell the same way every time, a specific ask, the round math behind it, and a use-of-funds split. Rehearse the hardest questions your category is getting right now out loud, have your data room ready before the first meeting, and decide what you want the next step to be before you walk in.",
  },
  {
    q: "What should I research about an investor before the meeting?",
    a: "Look at what they have actually invested in recently, the stage and check size they usually write, whether they lead or follow, and what they have said publicly about your sector. Then work out why they agreed to meet you. A meeting that starts with their portfolio and their reasons is a very different conversation from one that starts with your first slide.",
  },
  {
    q: "What should be ready before a first investor meeting?",
    a: "A clear deck, a specific funding ask and timeline, and a data room you can open the same day an investor asks for it. The Investor Relations Playbook lists the core documents: financial statements and projections, a fully diluted cap table, customer contracts and testimonials, incorporation and legal documents, a product roadmap, employee agreements and option grants, and insurance and compliance documents.",
  },
  {
    q: "What questions do investors ask in a first meeting?",
    a: "It depends on your stage and category, but the recurring ones are about why you, why now, how the money will be used, how the round is priced and why, who else is in the round, what the competitive landscape looks like, and what happens if things go wrong. If you are early and do not have much traction yet, expect more questions about the picture you are painting and how you carry yourself than about the numbers.",
  },
  {
    q: "Does Investor Signals help founders prepare for investor meetings?",
    a: "Yes. Preparation is part of the engagement for founders raising $1M and up. Founders walk in holding a cited briefing on the person across the table, rework their narrative and deck with an operator and behavioral scientist, rehearse the hardest questions their category is getting, price the round against recent comparable raises, and debrief every meeting so they arrive sharper at the next one.",
  },
  {
    q: "Does Investor Signals guarantee that investor meetings will lead to funding?",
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

const PREP_ROWS = [
  {
    when: "Before the meeting",
    job: "Know who you are meeting and why",
    ready: "Briefing on the investor, one clear story, a specific ask, rehearsed hard questions, data room ready",
  },
  {
    when: "In the room",
    job: "Have a conversation, not a recital",
    ready: "Lead with your strongest fact, answer directly, ask what they need to see next",
  },
  {
    when: "After the meeting",
    job: "Keep momentum and learn from it",
    ready: "Same-day summary with promised materials, a debrief on what landed and what did not",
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

export default function PrepareForInvestorMeetingPage() {
  return (
    <>
      <JsonLd data={articleJsonLd} />
      <JsonLd data={faqJsonLd} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Insights", path: "/blog" },
          { name: post.title, path: "/blog/how-to-prepare-for-an-investor-meeting" },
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
                <B>Prepare for the person, not just the pitch.</B> To prepare for an investor meeting, know who is
                across the table and why they agreed to meet, tell one clear story with a specific ask, rehearse the
                hardest questions your category is getting, and have your data room ready before the first call. Then
                debrief afterwards so the next meeting is sharper than the last.
              </p>
              <p className="mb-0 font-sans text-[0.975rem] leading-[1.75] text-navy/75">
                If you are a founder raising $1M or more, here is how we think about preparation before, during and
                after an investor meeting, and where founders most often lose a good conversation.
              </p>
            </div>

            <Section label="Why it matters" title="The meeting is where fit gets tested">
              <P>
                Getting the meeting is hard. Making it count is a different job, and it is the one founders tend to
                underprepare for. You spend weeks getting in front of the right investor, and then walk in with a
                deck you have read twice and hope the conversation goes well.
              </P>
              <P>
                The difference between a funded round and a stalled one is rarely the product. It is who you meet,
                and how you show up. Both sides of that matter. A well-prepared founder in front of the wrong
                investor still goes nowhere, and the right investor in front of an unprepared founder can lose
                interest in the first ten minutes.
              </P>
              <P>
                The way I see it, preparation is not about memorizing a script. It is about walking in knowing three
                things: who this investor is, what you are asking for, and which questions are going to decide
                whether there is a second meeting.
              </P>
            </Section>

            <Section label="At a glance" title="What to prepare, before, during and after">
              <div className="my-8 overflow-x-auto rounded-[3px] border border-navy/10">
                <table className="w-full border-collapse text-left font-sans text-[0.9rem]">
                  <thead>
                    <tr className="border-b border-navy/15 bg-paper-tint text-[0.75rem] uppercase tracking-[0.08em] text-navy/60">
                      <th className="px-4 py-3.5 font-semibold">Stage</th>
                      <th className="px-4 py-3.5 font-semibold">Your job</th>
                      <th className="px-4 py-3.5 font-semibold text-navy">What ready looks like</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-navy/10 bg-white">
                    {PREP_ROWS.map((row) => (
                      <tr key={row.when}>
                        <td className="px-4 py-3.5 align-top font-semibold text-navy">{row.when}</td>
                        <td className="px-4 py-3.5 align-top text-navy/70">{row.job}</td>
                        <td className="px-4 py-3.5 align-top font-medium text-navy">{row.ready}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Section>

            <Section label="Before the meeting" title="Six things to do before you walk in">
              <H3>1. Research the investor, not just the firm</H3>
              <P>
                Most founders look up the fund name and stop there. Go further. Look at what this investor has
                actually backed recently, the stage and check size they usually write, whether they lead or follow,
                and what they have said publicly about your sector. Then ask yourself why they agreed to this
                meeting. If you know what caught their attention, you know where to spend your time.
              </P>
              <P>
                When we set up a meeting, the founder walks in holding a cited briefing on the person across the
                table. That is the standard to aim for even if you are preparing on your own.
              </P>

              <H3>2. Settle on one story and tell it the same way every time</H3>
              <P>
                Investors compare notes. If your co-founder describes the company one way and you describe it
                another, that gap becomes the thing they remember. Decide on the one story you are telling every
                investor, and make sure everyone on your side tells it the same way.
              </P>
              <P>
                Lead with your strongest fact. If you bootstrapped to revenue, say that early. Be careful with
                labels too: calling something a seed round can signal pre-revenue to some investors even when that
                is not true. And remember that deck design is rarely what makes the difference. Clarity is.
              </P>

              <H3>3. Know your ask and the math behind it</H3>
              <P>
                Be ready to say exactly how much you are raising, on what terms, and what the money is for. If you
                are asking for $2 million for 10% of your company, you are valuing the company at $20 million, and
                a good investor will ask whether it is worth that. Have an answer grounded in recent comparable
                raises, not a number you picked because it sounded right.
              </P>
              <P>
                Show the use-of-funds split. Investors want to see where the money goes, not just how much of it
                you want. And plan the round realistically: one fund rarely fills an entire round, so know who else
                you expect to be in it.
              </P>

              <H3>4. Know your competitive landscape better than the investor does</H3>
              <P>
                The investor across the table may have looked at three companies like yours this month. If they
                name a competitor you have not thought about, or you dismiss one too quickly, it tells them
                something about how closely you watch your market. Know who else is solving the problem, how you
                are different, and why that difference matters to customers.
              </P>

              <H3>5. Rehearse the hardest questions out loud</H3>
              <P>
                Reading your deck is not rehearsal. Say your answers out loud, ideally to someone who will push
                back. Work through the hardest questions your category is getting right now, and the ones you hope
                nobody asks: the weak quarter, the co-founder who left, the customer concentration, the valuation.
              </P>
              <P>
                It does not need to be scripted line by line. You want to know your material well enough to answer
                directly and move on, without sounding like you are reading.
              </P>

              <H3>6. Have your data room ready before the first meeting</H3>
              <P>
                If a meeting goes well, the next question is usually &ldquo;can you send over&hellip;&rdquo;. If it
                takes you two weeks to pull documents together, momentum goes with it. Have financial statements
                and projections, a fully diluted cap table, customer contracts and testimonials, incorporation and
                legal documents, your product roadmap, employee agreements and option grants, and insurance and
                compliance documents organized before anyone asks.
              </P>
              <P>
                We covered the full outreach and follow-up process, including the data room checklist, in{" "}
                <Link href="/blog/the-investor-relations-playbook" className={linkCls}>
                  The Investor Relations Playbook
                </Link>
                .
              </P>
            </Section>

            <Section label="In the room" title="How to show up in the meeting itself">
              <P>
                How you pitch and how you present yourself matters, especially early. If an investor gets a bad
                taste from the way you talk to them, it does not matter how good the company is. They are the ones
                with the checks.
              </P>
              <CheckList
                items={[
                  <>
                    <B>Have a conversation.</B> Let the investor talk. Their questions tell you what they care
                    about and what they are worried about.
                  </>,
                  <>
                    <B>Answer the question that was asked.</B> Short, direct answers build more confidence than
                    long detours.
                  </>,
                  <>
                    <B>Paint the picture if you are early.</B> If you do not have the traction or data yet to make
                    it an obvious investment, you need to help the investor see why this is a good opportunity and
                    why they are getting in early.
                  </>,
                  <>
                    <B>Be straight about the weak spots.</B> Investors find them anyway. Owning them, with what you
                    are doing about them, is stronger than hoping they do not come up.
                  </>,
                  <>
                    <B>Ask for the next step.</B> Before you leave, find out what they need to see next and when
                    you should expect to hear back.
                  </>,
                ]}
              />
            </Section>

            <Section label="After the meeting" title="Follow up fast, then debrief honestly">
              <P>
                Send a short summary the same day: thank them, reference something specific from the conversation,
                and include anything you promised. Then keep the follow-up useful rather than constant.
              </P>
              <P>
                Just as important, debrief the meeting while it is fresh. Which questions caught you off guard?
                Where did the investor lean in, and where did they check out? Did your ask land, or did it raise
                eyebrows? Write it down. Every meeting teaches you something, and founders who debrief each one
                arrive sharper at the next.
              </P>
              <P>
                If the answer is a pass, ask why when you can. The reason is usually worth having, and it often
                points to something you can fix before the next conversation. We wrote about why investors back
                people they already know in{" "}
                <Link href="/blog/signal-nyc-and-the-10-percent-problem" className={linkCls}>
                  Investors don&apos;t fund pitches. They fund people they already know.
                </Link>
                .
              </P>
            </Section>

            <Section label="How we work" title="Introduced, never blasted. Prepared for the room.">
              <P>
                At Investor Signals, we work with{" "}
                <Link href="/for-startups" className={linkCls}>
                  founders raising $1M and up
                </Link>
                , from early stage through growth, and with{" "}
                <Link href="/for-fund-managers" className={linkCls}>
                  fund managers raising a first, second or third fund
                </Link>
                . We make direct, personal introductions to investors in our private network of{" "}
                <B>250+ signed participants</B>. Nothing goes out in your name. Matched investors review your
                materials first, and every meeting begins with an investor who has already said the opportunity is
                in their lane.
              </P>
              <P>
                Preparation is part of the engagement, not an extra. Both sides arrive briefed, so the first
                meeting starts ahead.
              </P>

              <H3>How we help founders prepare</H3>
              <CheckList
                items={[
                  <>
                    <B>Meetings that fit.</B> Meet only investors whose interests fit your round, each meeting
                    accepted before it reaches your calendar.
                  </>,
                  <>
                    <B>A briefing on every investor.</B> Walk in holding a cited briefing on the person across the
                    table.
                  </>,
                  <>
                    <B>Narrative and deck.</B> Rework your narrative and deck with an operator and behavioral
                    scientist, not a template.
                  </>,
                  <>
                    <B>Competitive landscape and hard questions.</B> Know your competitive landscape better than
                    the investor asking about it, and rehearse the hardest questions your category is getting right
                    now.
                  </>,
                  <>
                    <B>Round pricing.</B> Price your round against recent comparable raises.
                  </>,
                  <>
                    <B>Debriefs.</B> Debrief every meeting and arrive sharper at the next one.
                  </>,
                  <>
                    <B>One flat fee.</B> One flat engagement fee, scoped on your first call and agreed before we
                    start. No success fees, no percentage of your round and no equity.
                  </>,
                ]}
              />

              <P>
                You can see the full engagement on our{" "}
                <Link href="/for-startups" className={linkCls}>
                  For Founders
                </Link>{" "}
                page, or read our{" "}
                <Link href="/faq" className={linkCls}>
                  FAQ
                </Link>{" "}
                for how the network and flat fee work.
              </P>

              <div className="my-8 border-l-2 border-gold-500 bg-paper-tint px-7 py-6">
                <p className="mb-2 font-serif text-[1.3rem] font-semibold text-navy">
                  Raising $1M or more and want to walk in prepared?
                </p>
                <p className="mb-4 font-sans text-[0.975rem] leading-[1.7] text-navy/75">
                  Bring us the raise. We will tell you the truth about it on the first call, including which
                  investors in our network fit and what to tighten before you meet them.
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
