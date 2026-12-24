import type { Metadata } from "next";

/**
 * Canonical host. The apex domain (investorsignals.co) 308-redirects to www,
 * so every canonical, sitemap, robots and Open Graph URL uses www.
 * If NEXT_PUBLIC_SITE_URL is set to the apex, it is normalised to www.
 */
function resolveSiteUrl(): string {
  const fallback = "https://www.investorsignals.co";
  const raw = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (!raw) return fallback;
  try {
    const u = new URL(raw);
    if (u.hostname === "investorsignals.co" || u.hostname === "www.investorsignals.co") {
      return fallback;
    }
    return u.origin;
  } catch {
    return fallback;
  }
}

export const SITE_URL = resolveSiteUrl();

export const ORG_ID = `${SITE_URL}/#organization`;
export const WEBSITE_ID = `${SITE_URL}/#website`;

export const DEFAULT_OG_IMAGE = {
  url: "/opengraph-image",
  width: 1200,
  height: 630,
  alt: "Investor Signals | Private capital, personally introduced.",
};

/** Absolute www URL for a site path ("/" or "/about"). */
export function absoluteUrl(path: string): string {
  if (/^https?:\/\//.test(path)) return path;
  if (path === "/" || path === "") return SITE_URL;
  return `${SITE_URL}${path.startsWith("/") ? path : `/${path}`}`;
}

type PageMetaInput = {
  path: string;
  /** Page title without the " | Investor Signals" suffix, unless absoluteTitle is set. */
  title: string;
  description: string;
  /** Use the title exactly as given (homepage). */
  absoluteTitle?: boolean;
  type?: "website" | "article";
  image?: { url?: string; src?: string; width: number; height: number; alt: string };
  /** Published / modified dates for articles. */
  publishedTime?: string;
  modifiedTime?: string;
  index?: boolean;
};

/**
 * Per-page metadata: self-referencing www canonical plus matching Open Graph
 * and Twitter tags. Next.js replaces (rather than merges) openGraph and
 * twitter when a page defines them, so every field is set here.
 */
export function pageMeta({
  path,
  title,
  description,
  absoluteTitle = false,
  type = "website",
  image = DEFAULT_OG_IMAGE,
  publishedTime,
  modifiedTime,
  index = true,
}: PageMetaInput): Metadata {
  const url = absoluteUrl(path);
  const fullTitle = absoluteTitle ? title : `${title} | Investor Signals`;
  const img = { ...image, url: absoluteUrl(image.url ?? image.src ?? DEFAULT_OG_IMAGE.url) };
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: url },
    ...(index ? {} : { robots: { index: false, follow: true } }),
    openGraph: {
      type,
      siteName: "Investor Signals",
      locale: "en_US",
      url,
      title: fullTitle,
      description,
      images: [img],
      ...(type === "article"
        ? {
            ...(publishedTime ? { publishedTime } : {}),
            ...(modifiedTime ? { modifiedTime } : {}),
          }
        : {}),
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [{ url: img.url, alt: img.alt }],
    },
  };
}

/** Invisible BreadcrumbList JSON-LD: Home > ... */
export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Home", path: "/" }, ...items].map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

/**
 * Article JSON-LD for blog posts. Bylines on the site read "By the Investor
 * Signals team", so the author is the organisation (linked to /about), not a
 * named person.
 */
export function articleJsonLd(post: {
  slug: string;
  title: string;
  description: string;
  seoDescription?: string;
  date: string;
  modified?: string;
  image?: { src: string };
}) {
  const url = absoluteUrl(`/blog/${post.slug}`);
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: post.title,
    description: post.seoDescription ?? post.description,
    datePublished: post.date,
    dateModified: post.modified ?? post.date,
    image: [absoluteUrl(post.image?.src ?? DEFAULT_OG_IMAGE.url)],
    mainEntityOfPage: { "@type": "WebPage", "@id": url },
    url,
    author: { "@type": "Organization", "@id": ORG_ID, name: "Investor Signals", url: absoluteUrl("/about") },
    publisher: { "@id": ORG_ID },
  };
}
