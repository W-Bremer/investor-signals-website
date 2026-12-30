export type Post = {
  slug: string;
  title: string;
  description: string;
  /** ISO date, used for display and structured data. */
  date: string;
  readingTime: string;
  tag: string;
  /** Meta description, when it should differ from the card summary. */
  seoDescription?: string;
  /** Header image, served from /public. Also used for social cards. */
  image?: { src: string; alt: string; width: number; height: number };
  /** ISO date the post was last substantively updated (structured data). */
  modified?: string;
};

/** Newest first. Add each week's post to the top of this list. */
export const POSTS: Post[] = [
  {
    slug: "how-long-does-it-take-to-raise-a-seed-round",
    title: "How long does it take to raise a seed round? A timeline for a $1M+ round",
    description:
      "A phase-by-phase fundraising timeline for founders raising a seed round of $1M or more, from preparing materials to closing, with the delays to plan for.",
    seoDescription:
      "How long does it take to raise a seed round? See a fundraising timeline for a $1M+ round, from preparation and investor meetings to diligence and closing.",
    date: "2026-12-30",
    readingTime: "10 min read",
    tag: "Guide",
    modified: "2026-12-30",
  },
  {
    slug: "how-to-find-investors-for-your-startup",
    title: "How to find investors for your startup: ways to raise $1M+ compared",
    description:
      "Compare seven ways founders raising $1M or more find investors: their own network, accelerators, cold outreach, investor databases and platforms, equity crowdfunding, placement agents and investor introduction firms.",
    seoDescription:
      "How to find investors for a startup raising $1M+: compare your own network, accelerators, cold outreach, investor platforms, crowdfunding, brokers and introductions.",
    date: "2026-12-29",
    readingTime: "11 min read",
    tag: "Guide",
    modified: "2026-12-29",
  },
  {
    slug: "how-to-vet-a-fundraising-firm",
    title: "How to vet a fundraising firm or investor introduction service: red flags and questions to ask",
    description:
      "How founders and fund managers vet a fundraising firm, consultant, placement agent or investor introduction service: the red flags, the questions to ask before you hire, and how to check the answers.",
    seoDescription:
      "How to vet a fundraising firm or investor introduction service: red flags, questions to ask before you hire, placement agent vs introduction firm, and is an advisor worth it.",
    date: "2026-12-28",
    readingTime: "8 min read",
    tag: "Guide",
    modified: "2026-12-28",
  },
  {
    slug: "how-to-prepare-for-an-investor-meeting",
    title: "How to prepare for an investor meeting (founders raising $1M+)",
    description:
      "How founders raising $1M and up prepare for an investor meeting: research the investor, settle on one story and a clear ask, rehearse the hard questions, and debrief afterwards.",
    seoDescription:
      "How to prepare for an investor meeting when raising $1M+: research the investor, know your ask, rehearse hard questions, prep your data room and follow up.",
    date: "2026-12-27",
    readingTime: "7 min read",
    tag: "Guide",
    modified: "2026-12-27",
  },
  {
    slug: "how-emerging-fund-managers-find-lps",
    title: "How emerging fund managers find LPs and family offices (Fund I, II and III)",
    description:
      "Why bought LP databases fail, who actually backs first- through third-time funds, and how to compare DIY outreach, placement agents and flat-fee LP introductions.",
    seoDescription:
      "How emerging fund managers raising Fund I, II or III find family offices and LPs. Compare warm networks, LP databases, placement agents and flat-fee introductions.",
    date: "2026-12-26",
    readingTime: "6 min read",
    tag: "Guide",
    modified: "2026-12-26",
  },
  {
    slug: "warm-investor-introductions-vs-cold-outreach",
    title: "Warm investor introductions vs. cold outreach: what actually gets meetings",
    description:
      "Why only 10% of VC deals come in cold, how outreach agencies burn your name, and how to decide between DIY cold outreach and personal warm introductions.",
    seoDescription:
      "Compare warm investor introductions, DIY cold outreach, and outreach agencies. Real data and trade-offs for founders raising $1M+ and fund managers.",
    date: "2026-12-25",
    readingTime: "6 min read",
    tag: "Guide",
    modified: "2026-12-25",
  },
  {
    slug: "investor-introduction-firm-cost",
    title: "What an investor introduction firm costs: flat fee vs. success fee vs. retainer",
    description:
      "How investor introduction firms, placement agents and fundraising advisors get paid, what each pricing model rewards, and the questions to ask before you sign.",
    seoDescription:
      "What does an investor introduction firm cost? How flat fees, success fees and retainers compare, and how Investor Signals prices a raise: one flat fee, no success fees, no equity.",
    date: "2026-12-24",
    readingTime: "7 min read",
    tag: "Guide",
    modified: "2026-12-24",
  },
  {
    slug: "investors-never-stop-looking",
    title: "Investors never stop looking",
    description:
      "What investors are doing right now, why the best raises start early, and a free Q4 fundraising toolkit.",
    seoDescription:
      "Investors are still taking meetings and deploying capital. Why the conversations you start now become next quarter’s checks, plus a free Q4 toolkit.",
    date: "2026-11-04",
    readingTime: "5 min read",
    tag: "Newsletter · Issue 03",
    modified: "2026-11-28",
  },
  {
    slug: "the-87-5-percent-problem",
    title: "The 87.5% problem",
    description:
      "Megadeals took 87.5% of US venture dollars in H1 2026. Here’s how to raise below the megadeal line, where nearly every founder actually raises.",
    seoDescription:
      "87.5% of US venture dollars went to $100M+ rounds in H1 2026. A six-step playbook for founders raising below the megadeal line.",
    date: "2026-10-28",
    readingTime: "6 min read",
    tag: "Newsletter · Issue 02",
    modified: "2026-10-28",
  },
  {
    slug: "signal-nyc-and-the-10-percent-problem",
    title: "Investors don't fund pitches. They fund people they already know.",
    description:
      "Signal NYC recap, plus why only 1 in 10 VC deals come in cold and three things to do before your next raise.",
    seoDescription:
      "Only 10% of VC deals come inbound from founders. What that means for your next raise, from the Investor Signals newsletter.",
    date: "2026-10-21",
    readingTime: "5 min read",
    tag: "Newsletter · Issue 01",
    modified: "2026-12-23",
    image: {
      src: "/signal-nyc/signal-nyc-team.jpg",
      alt: "Signal NYC, Reserve Padel Hudson Yards: Investor Signals team in front of the step-and-repeat banner",
      width: 2000,
      height: 1333,
    },
  },
  {
    slug: "the-investor-relations-playbook",
    title: "The Investor Relations Playbook for Early-Stage Founders",
    description:
      "The complete outreach methodology we refined across nearly a decade and hundreds of raises: investor segmentation, messaging, follow-up cadence, meeting conversion, and the honest numbers behind cold outreach. Nothing held back.",
    date: "2026-09-17",
    readingTime: "18 min read",
    tag: "Playbook",
    modified: "2026-12-23",
  },
];

export function getPost(slug: string): Post | undefined {
  return POSTS.find((p) => p.slug === slug);
}
