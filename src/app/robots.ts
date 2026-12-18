import type { MetadataRoute } from "next";
import { origin, preview } from "@/lib/meta";
export default function robots(): MetadataRoute.Robots {
  return preview
    ? { rules: { userAgent: "*", disallow: "/" } }
    : {
        rules: { userAgent: "*", allow: "/", disallow: "/api/" },
        sitemap: origin + "/sitemap.xml",
      };
}
