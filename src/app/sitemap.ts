import type { MetadataRoute } from "next";
import { POSTS } from "@/lib/posts";
import { SITE_URL } from "@/lib/meta";

/**
 * Indexable pages only. The noindex pages (/disclosures, /privacy, /terms,
 * /sms-opt-in and the unlisted package pages) are deliberately left out.
 * lastmod is omitted: the previous sitemap used the build time for every URL,
 * which is not a reliable change date.
 */
export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [
    "",
    "/for-startups",
    "/for-fund-managers",
    "/case-studies",
    "/about",
    "/blog",
    ...POSTS.map((post) => `/blog/${post.slug}`),
    "/events",
    "/newsletter",
    "/faq",
    "/request-an-introduction",
  ];
  return routes.map((route) => ({
    url: `${SITE_URL}${route}`,
    changeFrequency: route === "" ? "weekly" : "monthly",
    priority: route === "" ? 1 : route.startsWith("/for-") ? 0.9 : 0.6,
  }));
}
