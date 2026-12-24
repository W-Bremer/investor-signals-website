import Link from "next/link";
import { Reveal } from "@/components/motion/Reveal";

export type RelatedLink = { href: string; label: string };

/**
 * Contextual internal links at the end of a blog post (service pages, FAQ,
 * related posts). Uses the article pages' existing type styles.
 */
export function RelatedReading({ links }: { links: RelatedLink[] }) {
  return (
    <section className="border-t border-navy/10">
      <div className="container-edge py-14 md:py-16">
        <div className="mx-auto max-w-[46rem]">
          <Reveal>
            <p className="eyebrow mb-6">Keep reading</p>
            <ul className="space-y-3">
              {links.map((l) => (
                <li key={l.href}>
                  <Link
                    href={l.href}
                    className="font-sans text-[1.0625rem] leading-[1.7] text-navy underline decoration-gold-500/60 decoration-1 underline-offset-4 transition-colors duration-300 hover:decoration-gold-600"
                  >
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
