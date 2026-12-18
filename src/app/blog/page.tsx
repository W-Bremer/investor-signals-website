import Link from "next/link";
import { POSTS } from "@/lib/posts";
import { origin, pageMeta } from "@/lib/meta";
import { StoryLink } from "./publication";

export const metadata = pageMeta(
  "/blog",
  "Fundraising insights for founders and fund managers",
  "Learn how investors find opportunities, what makes a strong introduction and how to prepare for a raise. Read field notes from the Investor Signals team."
);

export default function Insights() {
  const [latest, ...more] = POSTS;
  const collection = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Investor Signals insights",
    url: `${origin}/blog`,
    mainEntity: {
      "@type": "ItemList",
      itemListElement: POSTS.map((post, i) => ({
        "@type": "ListItem", position: i + 1, name: post.title, url: `${origin}/blog/${post.slug}`,
      })),
    },
  };
  return (
    <div className="wrap edition">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(collection).replace(/</g, "\\u003c") }} />
      <div className="edition-mast">
        <h1 className="display">Insights</h1>
        <p>Field notes for founders and fund managers from our conversations with investors.</p>
        <Link href="/newsletter" className="text-link">Get the newsletter</Link>
      </div>
      {latest && <StoryLink post={latest} lead />}
      {more.map(post => <StoryLink key={post.slug} post={post} />)}
    </div>
  );
}
