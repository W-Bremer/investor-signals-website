import type { Metadata } from "next";
import type { ReactNode } from "react";
import Link from "next/link";
import { PageHero } from "@/components/sections/PageHero";
import { Reveal } from "@/components/motion/Reveal";
import { NewsletterCta } from "@/components/sections/NewsletterCta";
import { ClosingCta } from "@/components/sections/ClosingCta";
import { ArrowRight } from "@/components/ui/icons";
import { getPost } from "@/lib/posts";
import { articleJsonLd as articleJsonLdFor, breadcrumbJsonLd, pageMeta } from "@/lib/meta";
import { JsonLd } from "@/components/site/JsonLd";

/*
 * Decision-stage guide: how investor introduction firms, placement agents and
 * fundraising advisors charge (flat fee, success fee, retainer), and how
 * Investor Signals prices an engagement. Every claim about Investor Signals
 * comes from the site itself (FAQ, disclosures, service pages).
 */

const post = getPost("investor-introduction-firm-cost")!;

export const metadata: Metadata = pageMeta({
  path: "/blog/investor-introduction-firm-cost",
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

function A({ href, children }: { href: string; children: ReactNode }) {
  return (
    <Link href={href} className={linkCls}>
      {children}
    </Link>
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

function formatDate(iso: string) {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
}

const articleJsonLd = articleJsonLdFor(post);

/** Plain-text FAQ. Rendered on the page and mirrored in FAQPage JSON-LD. */
const FAQ: { q: string; a: string }[] = [
  {
    q: "How much does an investor introduction firm cost?",
    a: "It depends on the pricing model. Investor introduction firms, placement agents and fundraising advisors usually charge a success fee, a monthly retainer, or a flat engagement fee, sometimes combined. Investor Signals charges one flat engagement fee, scoped on your first call and agreed before work starts. We discuss the number on the call rather than on a pricing page.",
  },
  {
    q: "Does Investor Signals charge success fees or take equity?",
    a: "No. Investor Signals charges one flat engagement fee. There are no success fees, no percentage of your round and no equity. The fee does not change whether your round closes in six weeks or six months.",
  },
  {
    q: "What is the difference between a flat fee and a success fee?",
    a: "A flat fee is a fixed amount agreed before the work starts, whatever the outcome. A success fee is a percentage of the capital raised, paid when money comes in. A flat fee keeps the cost fixed and known up front. A success fee ties the advisor’s pay to a close.",
  },
  {
    q: "Is a fundraising retainer better than a success fee?",
    a: "Neither is automatically better. A retainer is predictable month to month, but the total grows the longer the raise takes, so ask what the retainer includes and when it ends. A success fee costs nothing until money comes in, but it grows with the size of the round and ties the advisor’s pay to a close.",
  },
  {
    q: "Do fund managers pay differently from founders?",
    a: "Not at Investor Signals. Fund managers raising a first, second or third fund, and independent sponsors, work under the same model as founders: one flat engagement fee, scoped on the first call, with no success fees and no equity.",
  },
  {
    q: "Does paying for introductions guarantee we will raise?",
    a: "No. Nobody honest guarantees a raise. What an introduction firm controls is who you meet and how prepared you are when you meet them. The decision is always the investor’s, and Investor Signals puts that in writing.",
  },
];

const faqJsonLd = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: FAQ.map((item) => ({
    "@type": "Question",
    name: item.q,
    acceptedAnswer: { "@type": "Answer", text: item.a },
  })),
};

const MODELS: { model: string; pay: string; grows: string; align: string }[] = [
  {
    model: "Success fee",
    pay: "A percentage of the capital raised, once money comes in",
    grows: "With the size of the round",
    align: "Paid only on a close, so the advisor wants a close",
  },
  {
    model: "Monthly retainer",
    pay: "A fixed amount each month while the engagement runs",
    grows: "With how long the raise takes",
    align: "Paid for time, so the length of the engagement matters",
  },
  {
    model: "Flat engagement fee",
    pay: "One fixed amount, agreed before work starts",
    grows: "It doesn’t. The number is set up front",
    align: "Paid for the work, not for a close or for time",
  },
];

const th = "border-b border-navy/20 px-4 py-3 text-left font-sans text-[0.75rem] font-semibold uppercase tracking-[0.12em] text-navy";
const td = "border-b border-navy/10 px-4 py-4 align-top font-sans text-[0.9375rem] leading-[1.6] text-navy/75";

export default function InvestorIntroductionFirmCostPage() {
  return (
    <>
      <JsonLd data={articleJsonLd} />
      <JsonLd data={faqJsonLd} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Insights", path: "/blog" },
          { name: post.title, path: "/blog/investor-introduction-firm-cost" },
        ])}
      />

      <PageHero
        label={post.tag}
        title={post.title}
        intro="Success fee, monthly retainer or flat fee: how the people who introduce founders and fund managers to investors get paid, what each model rewards, and how to compare them before you sign."
      >
        <p className="font-sans text-[0.875rem] text-navy/55">
          By the Investor Signals team · {formatDate(post.date)} · {post.readingTime}
        </p>
      </PageHero>

      <article>
        <div className="container-edge py-12 md:py-16">
          <div className="mx-auto max-w-[46rem]">
            {/* Direct answer for readers and answer engines */}
            <div className="hero-fade border-l-2 border-gold-500 bg-paper-tint px-7 py-7 md:px-9" style={{ "--hf-delay": "520ms" } as React.CSSProperties}>
              <p className="eyebrow mb-4">The short answer</p>
              <p className="mb-4 font-sans text-[1.0625rem] leading-[1.8] text-navy/80">
                Investor introduction firms, placement agents and fundraising advisors are usually paid in one of three
                ways: a <B>success fee</B> (a percentage of what you raise), a <B>monthly retainer</B>, or a{" "}
                <B>flat engagement fee</B>. Some combine them.
              </p>
              <p className="font-sans text-[1.0625rem] leading-[1.8] text-navy/80">
                Investor Signals charges <B>one flat engagement fee</B>, scoped on your first call and agreed before work
                starts. No success fees, no percentage of your round and no equity. We discuss the number on the call
                rather than on a pricing page.
              </p>
            </div>

            <Section label="Why this matters" title="The fee is a number. The structure is the deal.">
              <P>
                When a founder or a fund manager asks us what it costs, the honest first answer is a question back: how
                is it priced? Two firms can quote you very different things and both call it a fee. One is a fixed
                number you know before anything starts. The other is a share of whatever you raise, which you only find
                out at the end.
              </P>
              <P>
                So before you compare prices, compare structures. The way a firm gets paid tells you what it is rewarded
                for, and that shapes how it behaves once you are in the middle of a raise.
              </P>
            </Section>

            <Section label="The models" title="The three ways investor introduction firms get paid">
              <H3>1. Success fee</H3>
              <P>
                A success fee is a percentage of the capital raised, paid when an investment closes. It is the model most
                people associate with placement agents and capital-raising brokers. The appeal is obvious: if nothing
                closes, you don’t owe the percentage.
              </P>
              <P>
                The trade-off is on the other side. The fee grows with the size of the round, and the advisor only gets
                paid if a deal happens. That puts their pay on the same side of the table as closing, not necessarily on
                the same side as the terms you want. We are not whispering in anyone’s ear telling them to take a deal
                that is unfavorable to them. A firm that only earns when you sign has a reason to want you to sign.
              </P>

              <H3>2. Monthly retainer</H3>
              <P>
                A retainer is a fixed amount paid every month while the engagement runs. It is predictable month to
                month, and it doesn’t depend on whether you close.
              </P>
              <P>
                The thing to watch is time. Raises rarely run on the schedule in the plan. Angels can decide in a few
                weeks. Venture funds take longer. One fund almost never fills a whole round, so you are usually lining up
                several checks. Every extra month is another retainer payment. If you are quoted a retainer, ask what it
                includes, how long it is expected to run, and what happens if the raise takes longer.
              </P>

              <H3>3. Flat engagement fee</H3>
              <P>
                A flat engagement fee is one fixed amount, scoped and agreed before the work starts. It doesn’t change
                with the size of the round, and it doesn’t change with how long the round takes.
              </P>
              <P>
                That is the model we use. One flat engagement fee, agreed before we start. It does not change whether
                your round closes in six weeks or six months. Our compensation never depends on whether an investment
                happens, which means we have no reason to push you toward a deal that isn’t right for you.
              </P>

              <div className="my-8 overflow-x-auto">
                <table className="w-full min-w-[36rem] border-collapse">
                  <caption className="mb-3 text-left font-sans text-[0.8125rem] text-navy/55">
                    Flat fee vs. success fee vs. retainer, side by side
                  </caption>
                  <thead>
                    <tr>
                      <th scope="col" className={th}>Model</th>
                      <th scope="col" className={th}>How you pay</th>
                      <th scope="col" className={th}>What makes it grow</th>
                      <th scope="col" className={th}>What it rewards</th>
                    </tr>
                  </thead>
                  <tbody>
                    {MODELS.map((m) => (
                      <tr key={m.model}>
                        <th scope="row" className={`${td} font-semibold !text-navy`}>{m.model}</th>
                        <td className={td}>{m.pay}</td>
                        <td className={td}>{m.grows}</td>
                        <td className={td}>{m.align}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </Section>

            <Section label="What you’re paying for" title="Compare what the fee buys, not just the fee">
              <P>
                Price only means something next to what you get. A cheap list of investor emails and a personal
                introduction to an investor who asked to meet you are not the same product, and they shouldn’t be priced
                as if they were.
              </P>
              <P>
                This is what an engagement with Investor Signals includes for{" "}
                <A href="/for-startups">founders raising $1M and up</A>:
              </P>
              <ul className="mb-5 list-disc space-y-2 pl-6 font-sans text-[1.0625rem] leading-[1.7] text-navy/75">
                <li>Meetings only with investors whose interests fit your round, each one accepted before it reaches your calendar.</li>
                <li>A cited briefing on the person across the table before you walk in.</li>
                <li>Your narrative and deck reworked with an operator and behavioral scientist, not a template.</li>
                <li>Your competitive landscape mapped, and the hardest questions your category is getting rehearsed.</li>
                <li>Your round priced against recent comparable raises.</li>
                <li>A debrief after every meeting, so you arrive sharper at the next one.</li>
              </ul>
              <P>
                For <A href="/for-fund-managers">fund managers raising a first, second or third fund</A>, and independent
                sponsors, the engagement is built for an LP audience: family offices and LPs whose mandate fits your
                fund, confirmed before anything is scheduled, a briefing on each allocator’s portfolio and preferences,
                your fund story sharpened for LPs, and support between every meeting.
              </P>
              <P>
                And in every case, <B>nothing goes out in your name</B>. We match your raise against investors we actually
                know, and a meeting only exists once the investor has read your materials and asked for it. Introduced,
                never blasted.
              </P>
            </Section>

            <Section label="Before you sign" title="Seven questions to ask any firm that offers investor introductions">
              <P>Whoever you talk to, including us, ask these and get the answers in writing:</P>
              <ol className="mb-5 space-y-4">
                {[
                  ["How are you paid?", "Flat fee, retainer, success fee, or a mix. Ask for the full structure, not just the headline number."],
                  ["Does the fee change if my round is bigger, or takes longer?", "If it grows with the round or with time, find out by how much before you start."],
                  ["Do you take equity or warrants?", "Equity is a cost too. It just shows up later, and it stays on your cap table."],
                  ["Does anything go out in my name?", "Ask whether your materials are sent to a list, or whether each investor sees them and decides."],
                  ["What happens when an investor passes?", "You want to know, and you want to know why. A pass with a reason is useful."],
                  ["Are you a broker-dealer?", "Know who you are hiring and what they are and aren’t allowed to do."],
                  ["Do you guarantee we raise?", "If the answer is yes, be careful. Nobody honest guarantees a raise. The decision is always the investor’s."],
                ].map(([q, a], i) => (
                  <li key={q} className="flex gap-5">
                    <span className="w-7 shrink-0 font-serif text-[1.6rem] font-semibold leading-none text-gold-600">{i + 1}</span>
                    <div className="min-w-0 flex-1">
                      <h3 className="mb-1 font-serif text-[1.2rem] font-semibold leading-snug text-navy">{q}</h3>
                      <p className="font-sans text-[1.0625rem] leading-[1.7] text-navy/75">{a}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </Section>

            <Section label="Investor Signals" title="How we price it">
              <P>
                One flat engagement fee, scoped on your first call and agreed before we start. No success fees, no
                percentage of your round and no equity. The number is discussed on the call, because it depends on the
                raise, and we would rather scope it against your actual situation than post a price that fits nobody.
              </P>
              <div className="my-8 grid grid-cols-3 divide-x divide-navy/10 border border-navy/10 bg-white/60">
                {[
                  ["1", "flat engagement fee"],
                  ["0%", "success fees"],
                  ["0", "equity taken"],
                ].map(([n, l]) => (
                  <div key={l} className="px-4 py-5 text-center">
                    <span className="block font-serif text-[1.9rem] font-semibold text-navy">{n}</span>
                    <span className="mt-1 block font-sans text-[0.8125rem] leading-snug text-navy/60">{l}</span>
                  </div>
                ))}
              </div>
              <P>
                On the first call we learn the raise, the structure and what it needs to close, and we will tell you the
                truth about it. If the network fits, you will know how before the call ends. More answers are on our{" "}
                <A href="/faq">FAQ</A>.
              </P>
              <div className="my-8 border-l-2 border-gold-500 bg-paper-tint px-7 py-6">
                <p className="mb-3 font-serif text-[1.3rem] font-semibold text-navy">Raising $1M or more, or raising a fund?</p>
                <ArrowLink href="/request-an-introduction">Request an introduction</ArrowLink>
              </div>
            </Section>

            <Section label="FAQ" title="Investor introduction costs: common questions">
              {FAQ.map((item) => (
                <div key={item.q}>
                  <H3>{item.q}</H3>
                  <P>{item.a}</P>
                </div>
              ))}
            </Section>

            <p className="font-serif text-[1.1rem] italic text-navy">The Investor Signals team</p>

            <p className="mt-16 border-t border-navy/10 pt-8 font-sans text-[0.8125rem] leading-[1.7] text-navy/50">
              Investor Signals is an investor introduction and fundraising advisory firm and is not a broker-dealer or
              investment adviser. Nothing here is investment advice. We do not guarantee that any introduction will lead
              to an investment. All investment decisions are made solely by the parties involved.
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
                  { href: "/faq", label: "FAQ: how our investor introductions work, including cost" },
                  { href: "/blog/the-investor-relations-playbook", label: "The Investor Relations Playbook for Early-Stage Founders" },
                  { href: "/blog/signal-nyc-and-the-10-percent-problem", label: "Investors fund people they already know (Newsletter Issue 01)" },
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
