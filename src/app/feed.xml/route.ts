import { POSTS } from "@/lib/posts";
import { SITE_URL, absoluteUrl } from "@/lib/meta";

export const dynamic = "force-static";

function esc(s: string): string {
  return s
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&apos;");
}

/** RSS 2.0 feed of the Insights posts. */
export function GET() {
  const items = POSTS.map((post) => {
    const url = absoluteUrl(`/blog/${post.slug}`);
    const date = new Date(`${post.date}T12:00:00Z`).toUTCString();
    return [
      "    <item>",
      `      <title>${esc(post.title)}</title>`,
      `      <link>${url}</link>`,
      `      <guid isPermaLink="true">${url}</guid>`,
      `      <pubDate>${date}</pubDate>`,
      `      <description>${esc(post.seoDescription ?? post.description)}</description>`,
      "    </item>",
    ].join("\n");
  }).join("\n");

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>Investor Signals Insights</title>
    <link>${SITE_URL}/blog</link>
    <description>Notes from inside the Investor Signals network: where capital is moving, what investors are asking for, and what that means for your next raise.</description>
    <language>en-us</language>
    <atom:link href="${SITE_URL}/feed.xml" rel="self" type="application/rss+xml" />
${items}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: { "Content-Type": "application/rss+xml; charset=utf-8" },
  });
}
