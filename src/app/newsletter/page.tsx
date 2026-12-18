import Link from "next/link";
import { pageMeta } from "@/lib/meta";
import { NewsletterForm } from "@/components/forms/NewsletterForm";
import { Trail } from "@/components/edition/Sections";
import { POSTS } from "@/lib/posts";
export const metadata = pageMeta(
  "/newsletter",
  "Investor Signals Weekly Newsletter",
  "Get our weekly email on what private investors are looking for, how founders approach their next round and what we’re learning from investor meetings.",
);
export default function Page() {
  const post = POSTS.find((post) => post.tag.startsWith("Newsletter"))!;
  return (
    <div className="wrap">
      <Trail route="/newsletter" name="Newsletter" />
      <header className="page-opening">
        <h1 className="display">Investor Signals Weekly</h1>
        <p className="prose-copy">
          One email a week with notes from investor conversations and practical advice for your next raise.
        </p>
      </header>
      <div className="latest-issue">
        <div>
          <NewsletterForm variant="stacked" />
          <p className="note">You can unsubscribe at any time.</p>
        </div>
        <article>
          <p className="category">
            {post.tag} ·{" "}
            <time dateTime={post.date}>
              {new Date(post.date + "T12:00:00Z").toLocaleDateString("en-US", {
                month: "long",
                day: "numeric",
                year: "numeric",
                timeZone: "UTC",
              })}
            </time>
          </p>
          <h2>{post.title}</h2>
          <p className="prose-copy">{post.description}</p>
          <Link className="text-link" href={"/blog/" + post.slug}>
            Read the latest issue
          </Link>
        </article>
      </div>
    </div>
  );
}
