import type { Metadata } from "next";

export const origin = "https://www.investorsignals.co";
export const preview = process.env.VERCEL_ENV === "preview";
export const canonical = (path: string) => new URL(path, origin).toString();

export function pageMeta(
  path: string,
  title: string,
  description: string,
  type: "website" | "article" = "website",
  index = true,
): Metadata {
  const url = canonical(path);
  const fullTitle = title + " | Investor Signals";
  const image =
    preview && process.env.VERCEL_URL ? "https://" + process.env.VERCEL_URL + "/og.jpg" : "/og.jpg";
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: url },
    robots: { index: index && !preview, follow: index && !preview },
    openGraph: {
      url,
      type,
      siteName: "Investor Signals",
      locale: "en_US",
      title: fullTitle,
      description,
      images: [
        { url: image, width: 1200, height: 630, alt: "Investor Signals, private investor introductions" },
      ],
    },
    twitter: { card: "summary_large_image", title: fullTitle, description, images: [image] },
  };
}
