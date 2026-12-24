import type { Metadata } from "next";
import { breadcrumbJsonLd, pageMeta } from "@/lib/meta";
import Link from "next/link";
import { RawHtml } from "@/components/site/RawHtml";
import { JsonLd } from "@/components/site/JsonLd";
import { html as hero } from "@/content/blog_hero";
import { POSTS } from "@/lib/posts";

export const metadata: Metadata = pageMeta({
  path: "/blog",
  title: "Fundraising Insights",
  description:
    "A weekly note from inside the network: where capital is moving, what investors are asking for, and what that means for your next raise.",
});

function formatDate(iso: string) {
  return new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  });
}

const serif = "var(--font-serif), Georgia, serif";

export default function BlogPage() {
  return (
    <>
      <JsonLd data={breadcrumbJsonLd([{ name: "Insights", path: "/blog" }])} />
      <RawHtml html={hero} />
      <section className="ns" style={{ maxWidth: 1320, margin: "0 auto", padding: "0 40px 120px" }}>
        <div style={{ borderTop: "1px solid #14171C" }}>
          {POSTS.map((post) => (
            <Link
              key={post.slug}
              href={`/blog/${post.slug}`}
              className="row"
              style={{
                display: "flex",
                flexWrap: "wrap",
                gap: "20px 56px",
                alignItems: "center",
                padding: "44px 0",
                borderBottom: "1px solid #DDD8CE",
              }}
            >
              <div style={{ flex: "0 0 200px", fontSize: 13, lineHeight: 1.7, color: "#8A8F98" }}>
                <div style={{ color: "#8A6E45", letterSpacing: 2, textTransform: "uppercase", fontSize: 11.5 }}>
                  {post.tag}
                </div>
                <div style={{ marginTop: 6 }}>{formatDate(post.date)}</div>
                <div>{post.readingTime}</div>
              </div>
              <div style={{ flex: "1 1 560px" }}>
                <h2
                  style={{
                    margin: "0 0 12px",
                    fontFamily: serif,
                    fontWeight: 400,
                    fontSize: 38,
                    lineHeight: 1.12,
                    letterSpacing: "-.3px",
                  }}
                >
                  {post.title}
                </h2>
                <p style={{ margin: 0, maxWidth: 720, fontSize: 16, lineHeight: 1.7, color: "#4A4E55" }}>
                  {post.description}
                </p>
              </div>
              <div style={{ flex: "0 0 auto", display: "flex", alignItems: "center", gap: 12, fontSize: 14, fontWeight: 500 }}>
                <span>Read the article</span>
                <span
                  className="arr"
                  aria-hidden="true"
                  style={{
                    width: 48,
                    height: 48,
                    border: "1px solid #14171C",
                    borderRadius: "50%",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                    fontSize: 18,
                  }}
                >
                  →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
