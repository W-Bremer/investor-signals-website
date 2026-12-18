export const voices = [
  {
    slug: "bower",
    name: "Todd Bower",
    title: "Founder",
    company: "Bower Software",
    id: "8Fzfi2A5V0M",
    time: "2:08",
    quote:
      "Those intros were really curated well. I wasn’t starting from zero every time, and that mattered more than having a volume of calls.",
    outcome: "Investors who challenged the architecture",
    intro:
      "Todd wanted people who could evaluate Bower Software’s Principal Agent Protocol. We introduced him to investors familiar with early-stage protocols. They pressed him on how the technology worked and whether the business model could support it.",
  },
  {
    slug: "smb",
    name: "Deb Dietz",
    title: "Founder & CEO",
    company: "SMB Value Partners",
    id: "wzV3xHm8tJk",
    time: "7:03",
    quote:
      "The investors that Investor Signals connected me with were amazing. They were curated, warm, and informed. Every person I connected with had a real reason to be at the table.",
    outcome: "Investor conversations within a week",
    intro:
      "Deb wanted investors with operating experience in education technology who shared her commitment to expanding access to learning. We used those criteria to select investors and brief both sides. Within a week of her first call with us, Deb was speaking to investors who fit.",
  },
  {
    slug: "fanup",
    logo: "fanup",
    name: "Eric Spitz",
    title: "Co-founder & CEO",
    company: "FanUp AI",
    id: "lJFE8uJkrDk",
    time: "1:20",
    quote:
      "If you’re building something that requires patient, category-level thinking from your investors, I’d start here.",
    outcome: "A first meeting that went beyond the basics",
    intro:
      "FanUp builds fan asset management studios for sports teams and leagues. Eric spent much of his early investor meetings explaining the category. When we briefed investors in advance, he could spend the first meeting discussing why his approach mattered.",
  },
  {
    slug: "stelli",
    logo: "stelli",
    name: "Helge Zieler",
    title: "Chief Executive Officer",
    company: "Stelli Bio",
    id: "_5b-QYY4alE",
    time: "0:48",
    quote:
      "We’re really amazed at the quality of the intros, the quality of the people, the level of interest. Great managing of the process, and really with an eye on our success.",
    outcome: "What stood out to Stelli Bio’s CEO",
    intro:
      "Helge describes the level of interest from the investors he met and how the team managed introductions for Stelli Bio.",
  },
  {
    slug: "zipin",
    logo: "zipin",
    name: "Vijay Chetty",
    title: "Founder & CEO",
    company: "Zipin Mail",
    id: "OJYYsxcpyG0",
    time: "2:58",
    quote:
      "They followed through with what they said they would do. I like the flow, the process, the meetings, and the quality of the appointments. All of it has been great.",
    outcome: "Three introductions, three matches",
    intro:
      "Vijay had raised roughly $2.25 million from friends, family, angels and a StartEngine campaign. In his next round, all three of his first meetings matched the criteria we’d agreed on. Two investors were still evaluating the round at the time of his interview. Two more introductions followed.",
  },
  {
    slug: "team-logic",
    logo: "teamlogic",
    name: "Jamie Jones",
    title: "Founder & CEO",
    company: "Team Logic IT",
    id: "hsBTApAhKyw",
    time: "0:58",
    quote:
      "They understand what early stage companies need and connect with a strong network of investors. Most importantly, the conversations have been real.",
    outcome: "A pre-seed conversation about cybersecurity",
    intro:
      "Jamie was raising pre-seed capital for an IT business built around ongoing cybersecurity partnerships. He describes getting to talk through why the company exists and what customers need from a trusted IT partner.",
  },
  {
    slug: "zenvoya",
    name: "Swapnil Agarwal",
    title: "Strategy & Partnerships",
    company: "Zenvoya",
    id: "BX9XE80NIOM",
    time: "1:08",
    quote:
      "If you are a founder raising capital and looking for warm introductions to credible, relevant investors, Investor Signals is a worthwhile platform to consider.",
    outcome: "Questions that shaped the product",
    intro:
      "Zenvoya builds an AI travel platform. We arranged introductions to individual angels and briefed them before each call. The questions they brought helped the team refine its product plans and how it explained the business.",
  },
];
export const testimonials = [
  {
    slug: "dojo",
    logo: "fugu",
    name: "Chaz",
    title: "CEO & Founder",
    company: "Dojo",
    quote: "Got my first check written in two weeks.",
    id: null,
    time: null,
    outcome: null,
    intro: null,
  },
  ...["stelli", "smb", "zipin", "fanup", "team-logic", "bower", "zenvoya"].map(
    (slug) => voices.find((v) => v.slug === slug)!,
  ),
];
