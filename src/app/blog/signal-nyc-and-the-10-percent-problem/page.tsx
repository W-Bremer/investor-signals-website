import { getPost } from "@/lib/posts";
import Image from "next/image";
import { FLICKR_ALBUM_URL, NEWSLETTER_ROW, REQUEST_INVITE_URL } from "@/lib/signal-nyc";
import { Article, articleMeta, Ext, P, ArticleLink, Section } from "../publication";

const post = getPost("signal-nyc-and-the-10-percent-problem")!;
export const metadata = articleMeta(post);

const STEPS: { lead: string; body: string }[] = [
  {
    lead: "Start before the ask.",
    body: "Get on investors’ radar months before you need the money. Short, real updates beat a cold pitch every time.",
  },
  {
    lead: "Get vouched for.",
    body: "A referral from another investor or a portfolio founder is one of the biggest ways deals get done. Ask the people who already believe in you.",
  },
  {
    lead: "Pick rooms, not lists.",
    body: "Twenty investors whose thesis fits you will outperform two hundred who don’t. Go where the right ones already are.",
  },
];

export default function IssueOnePage() {
  return (
    <Article post={post}>
      <Section id="recap" title="An afternoon at Signal NYC">
        <P>
          On October 15, we hosted our first investor event at Reserve
          Padel in Hudson Yards. GPs, family offices, angel and syndicate
          leads, LPs and emerging fund managers spent the afternoon
          playing padel, talking shop and meeting people they should have
          met years ago.
        </P>
        <P>
          Thank you for showing up, and for making it an afternoon where
          nobody pitched and everybody connected.
        </P>
        <div className="my-8 grid grid-cols-3 gap-3">
          {NEWSLETTER_ROW.map((p) => (
            <div key={p.src} className="relative aspect-[3/2] overflow-hidden bg-paper-deep">
              <Image src={p.src} alt={p.alt} fill sizes="(min-width: 768px) 240px, 33vw" className="object-cover" />
            </div>
          ))}
        </div>
        <P>The photos are up.</P>
        <ArticleLink href={FLICKR_ALBUM_URL} external>
          Browse the Signal NYC gallery and find yours
        </ArticleLink>
      </Section>

      <Section title="Welcome to our newsletter">
        <P>
          This is the first issue. Every week we’ll share what we’re
          hearing from investors, what’s working in raises right now, and
          the data behind it. No fluff. Honest odds.
        </P>
        <P>Which brings us to this week’s topic.</P>
      </Section>

      <Section id="research" title="How do VCs find deals?">
        <P>
          Most founders run fundraising like sales. Build a list. Write
          the pitch. Send it to everyone. It feels productive. It’s also
          the narrowest door into a venture firm.
        </P>
        <P>
          In the largest survey of VC decision-making we know of, covering
          hundreds of institutional firms, only 10% of deals came inbound
          from company management. Over 30% came through VCs’
          professional networks, another 20% were referred by other
          investors, and 8% came from portfolio companies (
          <Ext href="https://www.nber.org/papers/w22587">
            Gompers et al., Journal of Financial Economics
          </Ext>
          ).
        </P>
        <div className="my-8 grid gap-4 border-l-2 border-gold-500 bg-paper-tint px-7 py-7 sm:grid-cols-[auto_1fr] sm:items-center sm:gap-8">
          <span className="font-serif text-[4rem] font-semibold leading-none text-gold-600 sm:text-[4.5rem]">
            10%
          </span>
          <p className="font-sans text-[1.0625rem] leading-[1.6] text-navy/75">
            of VC deals came inbound from company management.
          </p>
        </div>
        <P>Read that again. One in ten.</P>
        <P>
          The funnel is brutal even after you’re in it. The average firm
          screened more than 400 companies and made only five investments
          in a year, and for each deal a firm closed, it considered
          roughly 100 opportunities.
        </P>
        <P>
          And in 2026, the room is getting smaller. US startups on Carta
          raised $3.19 billion across more than 11,500 pre-seed SAFEs and
          notes in Q2 2026, versus $3.22 billion across 14,825
          instruments a year earlier. The average instrument hit
          $276,000, up 27% year over year and a record high (
          <Ext href="https://carta.com/data/state-of-pre-seed-q2-2026/">Carta</Ext>
          ). <strong className="font-semibold text-navy">Same money. Fewer founders getting it.</strong>
        </P>
      </Section>

      <Section id="referrals" title="What it looks like from the other side of the table">
        <P>
          We’ve worked on more than 300 raises, and the pattern is hard to
          miss. The founder who closes in eight weeks and the one who
          grinds for nine months usually have similar products. What’s
          different is who vouched for them before they walked in.
        </P>
        <P>
          There’s a reason that matters so much. In that same survey, VCs
          ranked the management team as the most important factor in
          deciding whether to invest, named by 47% of firms as their top
          factor. Investors are betting on you. A relationship is how
          they get to know you before the deck does the talking.
        </P>
        <P>
          The flip side is real too. Investors talk to each other. A
          mass-blasted raise gets noticed, and a bad first impression
          rarely gets a second chance.
        </P>
      </Section>

      <Section id="preparation" title="Three things to do before your next raise">
        <ol className="divide-y divide-navy/10">
          {STEPS.map((step, i) => (
            <li key={step.lead} className="flex gap-6 py-6 first:pt-0">
              <span className="w-8 shrink-0 font-serif text-[1.9rem] font-semibold leading-none text-gold-600">
                {i + 1}
              </span>
              <p className="font-sans text-[1.0625rem] leading-[1.75] text-navy/75">
                <strong className="font-semibold text-navy">{step.lead}</strong> {step.body}
              </p>
            </li>
          ))}
        </ol>
      </Section>

      <Section id="introductions" title="Where we come in">
        <P>
          Investor Signals was built on exactly this. Nearly a decade of
          relationships with HNWIs, family offices, VCs, micro-VCs, angel
          networks and syndicates, built by hand by a team with five
          combined exits and 300+ startup raises behind it.
        </P>
        <P>
          In 2026 we passed 100 engagements, connecting
          startups with investors through warm, pre-confirmed
          introductions.{" "}
          <strong className="font-semibold text-navy">One flat engagement fee. No success fees or equity.</strong>
        </P>
        <P>
          We’re not a database. We talk to investors every week, and we
          know what they’re actually looking for.
        </P>
        <div className="my-8 border-l-2 border-gold-500 bg-paper-tint px-7 py-6">
          <p className="mb-3 font-serif text-[1.3rem] font-semibold text-navy">Raising a round?</p>
          <ArticleLink href="/request-an-introduction">
            Request an introduction
          </ArticleLink>
        </div>
        <P>Thanks again for being part of this. More next week.</P>
        <p className="font-serif text-[1.1rem] italic text-navy">The Investor Signals team</p>
      </Section>

      <Section title="Synapse Network">
        <P>
          Our sister company,{" "}
          <Ext href="https://synapsenetwork.co/">Synapse Network</Ext>, is
          an invitation-only network for fund managers, LPs, family
          offices and lenders.
        </P>
        <ArticleLink href={REQUEST_INVITE_URL} external>
          Request an invitation
        </ArticleLink>
      </Section>

      <p className="edition-disclosure">
        Investor Signals and Synapse Network arrange introductions and are
        not broker-dealers or investment advisers. All investment
        decisions are made solely by the parties involved.
      </p>
    </Article>
  );
}
