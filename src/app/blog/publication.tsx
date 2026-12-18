import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import { POSTS, type Post } from "@/lib/posts";
import { origin, pageMeta } from "@/lib/meta";
import { FLICKR_ALBUM_URL } from "@/lib/signal-nyc";
import "./insights.css";

// A short standfirst and a set of chapter anchors for each long-form piece.
// Existing post titles, slugs and publication dates stay in the post registry.
type Edition = {
  searchTitle?: string;
  cover: string;
  description: string;
  sections: Record<string, string>;
};
const editions: Record<string, Edition> = {
  "investors-never-stop-looking": {
    searchTitle: "When to start a raise before the holidays",
    cover: "/art/miami.webp",
    description: "Planning a January raise? A look at what investors do over the holidays, with a five-line investor update and a follow-up template.",
    sections: {
      meetings: "Inside our inbox",
      timing: "When to start",
      toolkit: "Fundraising toolkit",
      introductions: "How we help",
    },
  },
  "the-87-5-percent-problem": {
    searchTitle: "The 87.5% problem for founders raising under $100M",
    cover: "/art/london.webp",
    description: "Rounds of $100 million or more took 87.5% of US venture dollars in the first half of 2026. Here are six ways to approach a smaller raise.",
    sections: {
      megadeals: "Where the money went",
      seed: "Seed funding data",
      investors: "The investor perspective",
      playbook: "Six steps for a smaller raise",
      introductions: "How we help",
    },
  },
  "signal-nyc-and-the-10-percent-problem": {
    searchTitle: "How VCs find deals and why introductions matter",
    cover: "/signal-nyc/signal-nyc-team.jpg",
    description: "What we learned from bringing founders and investors together at Hudson Yards, and three ways to build relationships before your next round.",
    sections: {
      recap: "Signal NYC",
      research: "How VCs find deals",
      referrals: "The value of a referral",
      preparation: "Before your next raise",
      introductions: "How we help",
    },
  },
  "the-investor-relations-playbook": {
    searchTitle: "Investor relations playbook for startup founders",
    cover: "/art/manhattan.webp",
    description: "A founder’s guide to identifying investors, writing a first message, preparing a pitch deck and organizing follow-up through due diligence.",
    sections: {
      research: "Response rates",
      screening: "Choosing investors",
      messaging: "Writing the first message",
      reputation: "Protecting your reputation",
      presentation: "Preparing your pitch",
      diligence: "Follow-up and diligence",
      mistakes: "Common mistakes",
      services: "Two ways to work with us",
    },
  },
};

function edition(post: Post): Edition {
  return editions[post.slug] ?? {
    cover: post.image?.src ?? "/art/manhattan.webp",
    description: post.seoDescription ?? post.description,
    sections: {},
  };
}

export function articleMeta(post: Post) {
  const { searchTitle, description, cover } = edition(post);
  const base = pageMeta(`/blog/${post.slug}`, searchTitle ?? post.title, description, "article");
  return {
    ...base,
    openGraph: {
      ...base.openGraph,
      type: "article" as const,
      title: post.title,
      publishedTime: post.date,
      authors: [`${origin}/about`],
      images: [{ url: cover, alt: post.image?.alt ?? post.title }],
    },
    twitter: { ...base.twitter, title: post.title, images: [cover] },
  };
}

function DateLine({ post }: { post: Post }) {
  const date = new Date(`${post.date}T12:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric", month: "long", day: "numeric", timeZone: "UTC",
  });
  return (
    <p className="edition-date">
      <time dateTime={post.date}>{date}</time>
      <span>{post.readingTime}</span>
    </p>
  );
}

function Cover({ post, priority = false }: { post: Post; priority?: boolean }) {
  const cover = edition(post).cover;
  return (
    <div className="edition-photo">
      <Image
        src={cover}
        alt={post.image?.alt ?? ""}
        fill
        priority={priority}
        unoptimized={cover.endsWith(".webp")}
        sizes={priority ? "(min-width: 1540px) 760px, (min-width: 860px) 47vw, 88vw" : "(min-width: 860px) 272px, 88vw"}
        style={{ objectFit: "cover", objectPosition: post.image ? "center" : "84% center" }}
      />
    </div>
  );
}

export function StoryLink({ post, lead = false }: { post: Post; lead?: boolean }) {
  return (
    <Link className={lead ? "edition-feature" : "edition-row"} href={`/blog/${post.slug}`}>
      <Cover post={post} priority={lead} />
      <div>
        <DateLine post={post} />
        <h2 className="display">{post.title}</h2>
        {lead && <p className="edition-dek">{edition(post).description}</p>}
      </div>
      <span className="text-link">{post.tag === "Playbook" ? "Read the playbook" : "Read article"}</span>
    </Link>
  );
}

function Chapters({ sections }: Pick<Edition, "sections">) {
  const items = Object.entries(sections);
  if (!items.length) return null;
  const list = <ol>{items.map(([id, title]) => (
    <li key={id}><a href={`#${id}`}>{title}</a></li>
  ))}</ol>;
  return (
    <nav className="edition-contents" aria-label="In this article">
      <div>
        <p>In this article</p>
        {list}
      </div>
      <details>
        <summary>In this article</summary>
        {list}
      </details>
    </nav>
  );
}

export function Article({ post, children }: { post: Post; children: ReactNode }) {
  const { cover, description, sections } = edition(post);
  const url = `${origin}/blog/${post.slug}`;
  const next = POSTS[(POSTS.indexOf(post) + 1) % POSTS.length];
  const organization = { "@type": "Organization", "@id": `${origin}/#firm`, name: "Investor Signals", url: origin };
  const article = {
    "@type": "Article",
    headline: post.title,
    description,
    mainEntityOfPage: url,
    url,
    image: [new URL(cover, origin).href],
    datePublished: post.date,
    author: organization,
    publisher: organization,
  };
  const schema = {
    "@context": "https://schema.org",
    "@graph": [
      article,
      {
        "@type": "BreadcrumbList",
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Insights", item: `${origin}/blog` },
          { "@type": "ListItem", position: 2, name: post.title, item: url },
        ],
      },
    ],
  };
  return (
    <div className="wrap edition">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema).replace(/</g, "\\u003c") }} />
      <article>
        <div className="edition-opening">
          <div>
            <Link className="text-link" href="/blog">All insights</Link>
            <h1 className="display">{post.title}</h1>
            <p className="edition-dek">{description}</p>
            <p className="edition-author">By the Investor Signals team</p>
            <DateLine post={post} />
          </div>
          <figure>
            <Cover post={post} priority />
            {post.image && post.slug === "signal-nyc-and-the-10-percent-problem" && (
              <figcaption>
                The team at Signal NYC, Hudson Yards.{" "}
                <a className="text-link" href={FLICKR_ALBUM_URL} target="_blank" rel="noopener noreferrer">View the album</a>
              </figcaption>
            )}
          </figure>
        </div>
        <div className="edition-layout">
          <Chapters sections={sections} />
          <div className="edition-prose">{children}</div>
        </div>
      </article>
      {next && next.slug !== post.slug && (
        <aside className="edition-related" aria-label="Related article">
          <p>Keep reading</p>
          <StoryLink post={next} />
        </aside>
      )}
    </div>
  );
}

type Content = { children: ReactNode };

export function Section({ id, title, children }: Content & { id?: string; title: string }) {
  return <section id={id}><h2>{title}</h2>{children}</section>;
}

export function P({ children }: Content) {
  return <p className="edition-paragraph">{children}</p>;
}

export function B({ children }: Content) {
  return <strong className="font-semibold text-navy">{children}</strong>;
}

export function Ext({ href, children }: Content & { href: string }) {
  return <a href={href} target="_blank" rel="noopener noreferrer" className="edition-link">{children}</a>;
}

export function ArticleLink({ href, external, children }: Content & { href: string; external?: boolean }) {
  return external
    ? <Ext href={href}>{children}</Ext>
    : <Link href={href} className="text-link">{children}</Link>;
}
