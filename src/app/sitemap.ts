import type { MetadataRoute } from "next";
import { POSTS } from "@/lib/posts";
import { canonical } from "@/lib/meta";
export default function sitemap(): MetadataRoute.Sitemap {
  return [
    "/",
    "/for-startups",
    "/for-fund-managers",
    "/for-investors",
    "/case-studies",
    "/about",
    "/blog",
    ...POSTS.map((p) => "/blog/" + p.slug),
    "/events",
    "/newsletter",
    "/faq",
    "/request-an-introduction",
  ].map((path) => ({ url: canonical(path) }));
}
