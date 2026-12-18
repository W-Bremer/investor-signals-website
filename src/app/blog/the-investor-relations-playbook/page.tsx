import { getPost } from "@/lib/posts";
import type { ReactNode } from "react";
import Link from "next/link";
import { Article, articleMeta, Ext, P } from "../publication";

const post = getPost("the-investor-relations-playbook")!;
export const metadata = articleMeta(post);

function SectionTitle({ id, num, children }: { id?: string; num?: string; children: ReactNode }) {
  return (
    <div className="edition-chapter" id={id}>
      {num && <span>{num}</span>}
      <h2>{children}</h2>
    </div>
  );
}

function H3({ children }: { children: ReactNode }) {
  return <h3 className="mt-9">{children}</h3>;
}

function Checklist({ items }: { items: string[] }) {
  return (
    <ul className="mb-6 grid gap-x-8 gap-y-2.5 sm:grid-cols-2">
      {items.map((item) => (
        <li key={item} className="relative pl-6 font-sans text-[0.9375rem] leading-[1.6] text-navy/75">
          <span aria-hidden className="absolute left-0 top-[0.5em] h-2 w-2 rotate-45 bg-gold-500" />
          {item}
        </li>
      ))}
    </ul>
  );
}

function Bullets({ items, ordered = false }: { items: ReactNode[]; ordered?: boolean }) {
  const cls = "mb-6 space-y-2.5 pl-5 font-sans text-[1rem] leading-[1.7] text-navy/75";
  const li = "pl-1.5 marker:text-gold-600";
  return ordered ? (
    <ol className={`${cls} list-decimal marker:font-semibold`}>
      {items.map((item, i) => (
        <li key={i} className={li}>
          {item}
        </li>
      ))}
    </ol>
  ) : (
    <ul className={`${cls} list-disc`}>
      {items.map((item, i) => (
        <li key={i} className={li}>
          {item}
        </li>
      ))}
    </ul>
  );
}

function Callout({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="my-8 border-l-2 border-gold-500 bg-paper-tint px-7 py-6">
      <p className="eyebrow mb-4">{label}</p>
      {children}
    </div>
  );
}

function Warn({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div className="my-8 border-l-2 border-navy/40 bg-paper-tint px-7 py-6">
      <p className="eyebrow mb-4 !text-navy/75">{label}</p>
      {children}
    </div>
  );
}

function Stat({ n, l, accent = false }: { n: string; l: string; accent?: boolean }) {
  return (
    <div className="border border-navy/10 bg-white/60 px-6 py-5">
      <span className={`block font-serif text-[1.9rem] font-semibold ${accent ? "text-gold-600" : "text-navy"}`}>
        {n}
      </span>
      <span className="mt-1 block font-sans text-[0.8125rem] leading-snug text-navy/75">{l}</span>
    </div>
  );
}

export default function PlaybookPage() {
  return (
    <Article post={post}>
      <div>
        <p className="eyebrow mb-6">Who we are</p>
        <P>
          We started where most people in this space would never admit to
          starting: cold LinkedIn outreach.
        </P>
        <P>
          Our first business was a company called{" "}
          <Ext href="https://www.linkedin.com/company/advisor-appointments/">Advisor Appointments</Ext>.
          We built the entire operation on outbound prospecting through
          LinkedIn. Not ads. Not referrals. Cold, surgical, one-to-one
          outreach that turned strangers into booked meetings. We scaled
          it, we proved the model, and we exited. That first exit taught
          us two things: outreach is a craft, not a volume game. And if
          you can master the distance between a stranger&rsquo;s inbox and
          their calendar, you can build almost anything.
        </P>
        <P>
          So we did. We launched an outreach firm called{" "}
          <Ext href="https://thinkfish.co">ThinkFish</Ext>, purpose-built
          for startups trying to get in front of investors. Over the next
          several years we grew it to over 300 clients, working across
          pre-seed through Series A, and helped founders collectively
          raise nine figures in capital. Not by blasting generic emails at
          every fund with a website. By doing what we&rsquo;d always done:
          understanding who we were trying to reach, understanding why
          they should care, and finding the precise language that made
          them care enough to take the meeting.
        </P>
        <P>
          Three hundred startups will teach you things no MBA program
          will. You learn which investors actually write checks and which
          ones take meetings to feel important. You learn that the
          difference between a founder who closes in eight weeks and one
          who grinds for nine months is almost never the product. It is
          almost always the process. And you learn, slowly and then all at
          once, that the founders who win the fastest are the ones who
          walk into rooms where someone has already vouched for them.
        </P>
        <P>
          Between 2023 and the beginning of 2026, our founding team went
          on to build, scale, and exit three additional businesses. Five
          combined exits in total. Each one compounding the same lesson:
          relationships are the infrastructure. Everything else is
          decoration.
        </P>
        <P>
          Investor Signals launched at the beginning of 2026 as the
          culmination of all of it. Nearly a decade spent building
          personal, direct relationships with hundreds of early-stage
          capital allocators: high-net-worth individuals, family offices,
          venture capital firms, micro-VCs, angel networks, syndicates,
          and institutional allocators, each with their own unique thesis
          and mandate, deploying across virtually every vertical you can
          name. We don&rsquo;t specialize in one sector because our
          investors don&rsquo;t. We keep up with what they&rsquo;re
          looking for so that when we make an introduction, the fit is
          already there.
        </P>
        <P>
          <Link href="/about" className="edition-link">Our team</Link>{" "}
          built the network one conversation at a time.
        </P>
      </div>

      <SectionTitle>The problem we solve</SectionTitle>
      <P>
        Most companies raising institutional capital eventually realize
        they need an Investor Relations specialist. Someone whose entire
        job is to maintain relationships with capital allocators and bring
        12 to 15 warm investor relationships to each round.
      </P>
      <P>
        The problem is what these people cost. At mid-level, an IR Manager
        or Director commands $150K to $250K in base salary alone, with
        bonus and equity pushing total compensation significantly higher
        (<Ext href="https://mergersandinquisitions.com/investor-relations-career/">Mergers &amp; Inquisitions</Ext>).
        At the senior level, base salaries run $250K to $350K, with bonus
        and equity each adding another 25 to 35% on top. The average VP of
        Investor Relations in the United States earns $279,488 per year
        (<Ext href="https://www.salary.com/research/salary/benchmark/vp-of-investor-relations-salary">Salary.com</Ext>),
        and Glassdoor puts the average total pay at $375,423 annually,
        with top earners exceeding $498K
        (<Ext href="https://www.glassdoor.com/Salaries/vice-president-investor-relations-salary-SRCH_KO0,33.htm">Glassdoor</Ext>).
      </P>
      <P>
        A Series B company with $15M in annual recurring revenue may be
        ready to make that hire. For a pre-seed founder with $40K in monthly
        recurring revenue trying to close a $2M round, the same expense
        could shorten the company’s runway considerably.
      </P>
      <P>
        Early-stage founders can handle much of this work directly. Start
        by identifying people who already know your business and asking who
        they trust to evaluate a company at your stage. A focused investor
        network can also help you find people who fit your round.
      </P>

      <SectionTitle id="research">Investor response rates</SectionTitle>
      <P>
        Before deciding how much time to spend on cold email, look at the
        difference between receiving a reply and booking a first meeting.
      </P>
      <P>
        Founders Capital estimates that 95% of cold emails to VCs go
        unanswered, with reply rates of 1 to 2% in some campaigns
        (<Ext href="https://founderscapital8.substack.com/p/cold-emails-to-vcs-have-a-95-non">Founders Capital</Ext>).
        The average cold email reply rate has plummeted from 8.5% in 2019
        to 3.43% in 2026
        (<Ext href="https://www.evalyze.ai/blog/5-best-cold-email-templates-for-reaching-investors">Evalyze</Ext>,{" "}
        <Ext href="https://reachoutly.com/cold-email/response-rate/">Reachoutly</Ext>),
        and that number keeps falling as inboxes get more saturated and
        spam filters get more aggressive.
      </P>
      <P>
        Only a fraction of replies are positive, and fewer still lead to
        a calendar invite. Across cold campaigns, meeting booking rates
        range from 0.1% to 0.5%
        (<Ext href="https://reachoutly.com/cold-email/response-rate/">Reachoutly</Ext>).
        One widely cited benchmark puts it bluntly: send at least 1,000
        cold emails and expect fewer than 10 responses that lead to a call
        (<Ext href="https://www.opps.ai/blog-posts/cold-email-strategies-for-startups">Opps.ai</Ext>).
        That is fewer than 10 conversations from a thousand attempts.
      </P>
      <P>
        The broader fundraising data tells the same story from a different
        angle. Founders typically need to reach out to 40 to 60 VCs and
        100 to 150 angel investors to secure funding from 1 to 2 VCs and a
        handful of angels, a conversion rate of roughly 7.5% in the
        best-case scenario
        (<Ext href="https://quoroom.com/top-10-tips-to-write-cold-emails-to-investors/">Quoroom</Ext>).
        Most founders need 20 to 30 investor pitches to generate a single
        term sheet, and only 5 to 10% of startups seeking funding
        successfully close their rounds
        (<Ext href="https://ff.co/guide-to-startup-fundraising/">Founders Forum</Ext>).
      </P>
      <P>
        Now compare that to what happens with a warm introduction. Warm
        intros convert to a first meeting at roughly 20 to 30%
        (<Ext href="https://sheetventure.com/fundraising-knowledge/do-vcs-still-invest-without-warm-intros">SheetVenture</Ext>),
        and properly executed warm introductions lead to actual
        conversation agreements in 30 to 50% of cases
        (<Ext href="https://canvena-invest.com/pages/blog/en/08_warm_introductions.html">CANVENA</Ext>).
        Roughly 58% of VC deals originate through professional networks,
        co-investor referrals, or portfolio-company introductions,
        compared to just 10% from unsolicited cold inbound
        (<Ext href="https://gasimo.org/warm-intro-vs-cold-outreach-what-the-data-actually-says/">Gasimo</Ext>).
        Deals sourced through warm introductions close in roughly half the
        time of deals sourced cold
        (<Ext href="https://founderscapital8.substack.com/p/cold-emails-to-vcs-have-a-95-non">Founders Capital</Ext>).
      </P>
      <P>
        These studies cover different companies, time periods and stages of
        fundraising. Use them as context. In your own pipeline, track replies,
        meetings and investments separately so you can see where conversations
        lose momentum.
      </P>
      <div className="my-9 grid gap-4 sm:grid-cols-2">
        <Stat n="95%" l="Of cold emails to VCs that receive no response at all" />
        <Stat n="20 to 30%" l="Warm introduction conversion rate to a first meeting" accent />
        <Stat n="<1%" l="Cold emails that convert to an actual booked meeting" />
        <Stat n="58%" l="Of VC deals originating through warm networks, not cold" accent />
      </div>

      <SectionTitle>The complete outreach playbook</SectionTitle>
      <P>
        Start with a small group of investors who can explain why your
        company belongs in their portfolio. The five sections below walk
        through how to identify those people, approach them, prepare for
        the meeting and follow up. You can use the checklists to run the
        process yourself.
      </P>

      <Warn label="A note on realistic expectations">
        <P>
          Most rounds do not close fast, and most outbound investor lists
          do not convert at the rates founders hope for. Cold outreach to
          investors, even well-targeted, well-written outreach, typically
          converts in the low single digits. Warm introductions convert
          meaningfully better, but that still means most conversations
          don&rsquo;t turn into term sheets.
        </P>
        <p className="font-sans text-[1rem] leading-[1.75] text-navy/75">
          The founders who close efficiently are almost always the ones
          who already have some combination of traction, a credible
          network, or a genuinely differentiated opportunity, not the ones
          who simply reach the most people. This guide is meant to make
          you systematic and professional in how you approach investors,
          not to promise a fast or guaranteed outcome. Anyone who tells
          you fundraising is formulaic and predictable hasn&rsquo;t raised
          much money.
        </p>
      </Warn>

      <SectionTitle id="screening" num="01">Investor segment</SectionTitle>
      <H3>The goal</H3>
      <P>
        Identify and segment investors by mandate, investor type, check
        size, stage, vertical, geography, and current deployment activity.
      </P>
      <H3>Your mandate checklist</H3>
      <Checklist
        items={[
          "Investor type (VC, Angel, Family Office, PE, Micro-VC, Syndicate)",
          "Check size range ($50K to $5M+)",
          "Stage focus (Pre-seed, Seed, Series A)",
          "Industry verticals they focus on",
          "Geography (US, EU, specific regions, international)",
          "Current deployment activity (active vs. dry powder)",
          "Recent investments in your space",
        ]}
      />
      <H3>How to build your list</H3>
      <P>
        Use enterprise databases (Bloomberg Terminal, FactSet, Preqin,
        PitchBook) or LinkedIn Sales Navigator with manual filtering. A
        tightly matched, well-qualified list usually outperforms a large
        loosely targeted one.
      </P>
      <Callout label="Investor Signals Network">
        <P>
          In addition to your own research, Investor Signals maintains a
          curated private network of institutional and individual
          investors across all stages and verticals. Depending on your
          profile, we can:
        </P>
        <Bullets
          items={[
            "Identify warm introduction opportunities within our network",
            "Connect you directly with investors actively deploying in your sector",
            "Facilitate introductions to syndicates and investor groups",
            "Provide investor intelligence: recent activity, thesis, check size",
            "Brief you on an investor’s priorities before a meeting",
          ]}
        />
      </Callout>

      <SectionTitle id="messaging" num="02">Messaging</SectionTitle>
      <H3>The goal</H3>
      <P>
        Demonstrate thesis alignment and generate genuine curiosity by
        proving you understand an investor&rsquo;s specific mandate, not
        by casting the widest possible net.
      </P>
      <H3>Your foundational teaser document</H3>
      <P>
        Before any outreach, establish a &ldquo;teaser&rdquo; as your
        source of truth, covering:
      </P>
      <Checklist
        items={[
          "Executive summary",
          "Problem",
          "Solution",
          "Market opportunity",
          "Business model",
          "Traction",
          "Competitive advantage",
          "Team expertise",
          "Use of capital",
          "Funding ask",
        ]}
      />
      <H3>Key rules</H3>
      <Bullets
        items={[
          "Keep it concise",
          "Lead with their interests and thesis, not yours",
          "Lead with a concrete sign of traction",
          "Provide one clear call-to-action",
          "Avoid hype and hyperbole",
          "Explain why you chose this particular investor",
        ]}
      />

      <SectionTitle id="reputation" num="03">Why blanket outreach can backfire</SectionTitle>
      <P>
        Before you scale anything, it&rsquo;s worth being direct about a
        risk many founders underweight:{" "}
        <strong className="font-semibold text-navy">
          mass or poorly executed investor outreach can damage your
          reputation before you&rsquo;ve raised a dollar.
        </strong>
      </P>
      <P>
        The venture and angel investing world is smaller and more
        networked than it looks. Investors talk to each other, share deal
        flow in group chats and private communities, and remember founders
        who spammed them with generic pitches.
      </P>
      <H3>How it backfires</H3>
      <Bullets
        items={[
          <>
            <strong className="font-semibold text-navy">Being labeled &ldquo;spray and pray.&rdquo;</strong>{" "}
            The same generic email landing in the inboxes of investors who
            talk to one another quickly identifies you as someone who
            didn&rsquo;t do the targeting work, a reputation that follows
            you into future rounds.
          </>,
          <>
            <strong className="font-semibold text-navy">Automation tells on you.</strong>{" "}
            Unfilled merge fields, the wrong portfolio company referenced,
            or oddly-timed mass sends signal low effort, which reads as
            low conviction in your own company.
          </>,
          <>
            <strong className="font-semibold text-navy">Burning a contact permanently.</strong>{" "}
            Unlike a customer, an investor who forms a bad first
            impression rarely reconsiders. There&rsquo;s rarely a second
            chance at a first pitch in a small ecosystem.
          </>,
          <>
            <strong className="font-semibold text-navy">Deliverability risk.</strong>{" "}
            Aggressive automated sending at scale can get flagged as spam,
            damaging your domain&rsquo;s sender reputation and making it
            harder to reach anyone later, including customers.
          </>,
          <>
            <strong className="font-semibold text-navy">Signaling weakness, not strength.</strong>{" "}
            A visibly mass-blasted raise can read as &ldquo;this founder
            couldn&rsquo;t get warm intros,&rdquo; a negative signal about
            network and credibility that sophisticated investors weight
            heavily.
          </>,
        ]}
      />
      <P>
        Keep outreach narrow and well researched. Before you contact an
        investor directly, find out if a founder they trust can introduce you.
      </P>

      <SectionTitle id="presentation" num="04">Presentation</SectionTitle>
      <H3>The goal</H3>
      <P>
        Transition from preliminary interest to due diligence readiness by
        earning conviction during the meeting itself.
      </P>
      <H3>Pitch deck structure</H3>
      <Bullets
        ordered
        items={[
          "Title slide",
          "Problem",
          "Solution",
          "Market opportunity",
          "Business model",
          "Traction",
          "Competitive advantage",
          "Team expertise",
          "Financial projections (3-year model)",
          "Use of capital",
          "Call to action",
        ]}
      />
      <H3>Before the call</H3>
      <Bullets
        items={[
          "Practice delivery out loud to refine flow",
          "Master the deck content and supporting data",
          "Develop responses for anticipated objections",
          "Research the specific investor's thesis and recent activity",
          "Define your funding ask and specific timeline",
        ]}
      />

      <SectionTitle id="diligence" num="05">Follow-up &amp; due diligence</SectionTitle>
      <H3>The follow-up cadence</H3>
      <Bullets
        items={[
          <>
            <strong className="font-semibold text-navy">Day 1:</strong> Post-meeting summary
            within 2 hours: gratitude, a specific reference to the
            conversation, and any promised materials.
          </>,
          <>
            <strong className="font-semibold text-navy">Day 5 to 7:</strong> A value-add
            touchpoint if you haven&rsquo;t heard back. A relevant article
            or update, not a nag.
          </>,
          <>
            <strong className="font-semibold text-navy">Day 12 to 15:</strong> A genuine new
            proof point or milestone, mentioning concurrent investor
            activity where true.
          </>,
          <>
            <strong className="font-semibold text-navy">Day 20 to 25:</strong> A low-commitment
            final touch, then move the contact to a long-term nurture
            list. Leave room for a future conversation.
          </>,
        ]}
      />
      <H3>Due diligence source of truth</H3>
      <P>Have this ready before your first meeting:</P>
      <Checklist
        items={[
          "Financial statements & projections",
          "Fully diluted cap table",
          "Customer contracts & testimonials",
          "Incorporation & legal documents",
          "Product roadmap",
          "Employee agreements & option grants",
          "Insurance & compliance docs",
        ]}
      />
      <H3>Objection handling</H3>
      <div className="mb-6 divide-y divide-navy/10 border-y border-navy/10">
        {[
          ["I need to think about it", "What concerns can we address right now?"],
          ["Your valuation is too high", "What range fits your model? Let's walk the math."],
          ["We're not actively investing", "Understood. When's your next cycle?"],
          ["I need to talk to my partners", "Happy to present directly if useful."],
        ].map(([objection, answer]) => (
          <div key={objection} className="flex flex-col gap-1 py-4 sm:flex-row sm:items-baseline sm:justify-between sm:gap-8">
            <span className="font-sans text-[0.9375rem] text-navy/65">&ldquo;{objection}&rdquo;</span>
            <span className="font-sans text-[0.9375rem] font-semibold text-navy sm:text-right">
              &ldquo;{answer}&rdquo;
            </span>
          </div>
        ))}
      </div>

      <SectionTitle>Being honest about the odds</SectionTitle>
      <P>
        It&rsquo;s worth naming this plainly, because most fundraising
        content doesn&rsquo;t:{" "}
        <strong className="font-semibold text-navy">
          the majority of structured outreach efforts do not end in a
          closed round
        </strong>
        , even when executed well. Macro conditions, your stage, your
        traction, and how &ldquo;hot&rdquo; your sector is at that moment
        all matter more than any messaging tactic.
      </P>
      <P>
        A strong process improves your odds and your efficiency: more
        relevant conversations, fewer wasted meetings, faster no&rsquo;s.
        But it does not guarantee an outcome, and no one who tells you
        otherwise is being straight with you.
      </P>
      <P>
        Studies show 70% of cold emails never get a follow-up, but sending
        just one more message can boost replies by nearly 66%. A three-day
        wait before following up increases reply rates by 31%, while
        waiting more than five days drops responses by 24%
        (<Ext href="https://growleads.io/blog/warm-outreach-vs-cold-email/">GrowLeads</Ext>).
        These numbers matter. They are the difference between a process
        that works and one that doesn&rsquo;t.
      </P>
      <P>
        A structured approach is still worth doing, because it surfaces
        genuine no&rsquo;s faster, forces clarity in your own narrative,
        and builds a track record you can carry into future rounds, even
        if this one takes longer than hoped. Go in with calibrated
        expectations: a good process gets you more at-bats with the right
        investors. It doesn&rsquo;t change the underlying quality bar
        those investors apply to your company.
      </P>

      <SectionTitle id="mistakes">Common mistakes that hurt fundraising</SectionTitle>
      <div className="mb-6 divide-y divide-navy/10">
        {[
          ["Generic, unpersonalized outreach", "Low response rates, and worse, a reputational cost if it's noticed and shared among investors."],
          ["Pitching before proving traction", "Lead with evidence, not just story. Investors weigh proof over narrative."],
          ["Not tracking what's working", "You can't improve a process you're not measuring."],
          ["Giving up after one touch, or chasing forever", "Most conversion happens on later touches, but endless follow-up reads as desperation."],
          ["Using an unrefined pitch for dozens of meetings", "Treat investor questions as free feedback, and iterate."],
          ["Over-relying on volume instead of relationships", "Warm introductions consistently outperform cold outreach, often by a wide margin."],
          ["An incomplete data room", "Missing documentation slows diligence right when momentum matters most."],
        ].map(([title, body], i) => (
          <div key={title} className="flex gap-5 py-5">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-navy font-serif text-[0.9375rem] text-gold-400">
              {i + 1}
            </span>
            <div>
              <h3 className="font-sans text-[1rem] font-bold text-navy">{title}</h3>
              <p className="mt-1.5 font-sans text-[0.9375rem] leading-[1.7] text-navy/65">{body}</p>
            </div>
          </div>
        ))}
      </div>

      <SectionTitle id="services">Two ways to work with us</SectionTitle>
      <H3>Direct introductions</H3>
      <P>
        Start with your stage, sector and target check size. We compare
        those details with what investors in our network are looking for
        and share your materials with your permission. An introduction
        happens only when the investor has reviewed them and asked to meet.
      </P>
      <P>
        Before you sit down, we brief both sides on the fit. You can use
        the first conversation to discuss the investor’s specific questions
        about your company.
      </P>
      <H3>Managed investor outreach</H3>
      <P>
        You can also ask the team to run the outreach process described in this guide.
        We group potential investors by fit, tailor the message for each audience,
        coordinate follow-ups across channels and prepare you for the meetings.
      </P>
      <P>
        On the first call, we’ll discuss whether direct introductions, managed outreach
        or a combination makes sense for your raise. We agree on the scope before we start.
      </P>
      <div className="mt-10">
        <Link className="btn" href="/request-an-introduction">Request an introduction</Link>
      </div>

      <p className="edition-disclosure">
        Investor Signals provides introductions and advisory services. It is
        not a broker-dealer, investment adviser, or placement agent. We do
        not solicit or sell securities. All investment decisions and
        negotiations remain solely between founders and investors.
      </p>
    </Article>
  );
}
