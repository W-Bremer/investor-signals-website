import Image from "next/image";
import Link from "next/link";
import { testimonials } from "@/lib/voices";
import { Movie } from "./Stories";

export function Testimonials() {
  return (
    <section className="voices" id="stories">
      <div className="wrap section-space">
        <div className="spread">
          <h2 className="display">Founder stories</h2>
          <Link className="text-link" href="/case-studies">
            Read all stories
          </Link>
        </div>
        <div className="story-shelf">
          {testimonials.map((s) => {
            const symbol = s.logo === "fugu" || s.logo === "stelli";
            return (
              <article id={s.slug} key={s.slug}>
                <h3>
                  <Link href={"/case-studies#" + s.slug}>
                    {s.logo && (
                      <Image
                        src={"/img/logos/" + s.logo + ".png"}
                        className={symbol ? "symbol" : "wordmark"}
                        alt={symbol ? "" : s.company}
                        width={symbol ? 78 : 180}
                        height={48}
                        unoptimized
                      />
                    )}
                    {(!s.logo || symbol) && s.company}
                  </Link>
                </h3>
                <blockquote className="display">“{s.quote}”</blockquote>
                <p>
                  <strong>{s.name}</strong>
                  <br />
                  {s.title}, {s.company}
                </p>
                {s.id ? (
                  <Movie id={s.id} name={s.name} label={"Watch interview · " + s.time} />
                ) : (
                  <Link href="/case-studies#dojo" className="text-link">
                    Written testimonial
                  </Link>
                )}
              </article>
            );
          })}
        </div>
        <p className="results-note">
          These stories reflect individual experiences. An introduction does not guarantee investment.
        </p>
      </div>
    </section>
  );
}
