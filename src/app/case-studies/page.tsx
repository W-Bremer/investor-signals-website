import { Movie } from "@/components/edition/Stories";
import { Close, Trail } from "@/components/edition/Sections";
import { pageMeta } from "@/lib/meta";
import { testimonials } from "@/lib/voices";
export const metadata = pageMeta(
  "/case-studies",
  "Founder Stories & Investor Introduction Reviews",
  "Watch founders share their experiences with Investor Signals, from a first meeting with a family office to in-depth conversations about technical diligence.",
);
export default function Page() {
  return (
    <>
      <Trail route="/case-studies" name="Founder stories" />
      <div className="wrap stories-list">
        <header className="page-opening">
          <h1 className="display">Founder stories</h1>
          <p className="prose-copy">
            Listen to the people who took the meetings. Each story reflects one client’s experience. An
            introduction does not guarantee investment.
          </p>
        </header>
        {testimonials.map((s) => {
          return (
            <article className="interview" key={s.slug} id={s.slug}>
              <div>
                <h2>{s.company}</h2>
                <h3>{s.name}</h3>
                <p>{s.title}</p>
                {s.id ? (
                  <Movie id={s.id} name={s.name} label={"Watch interview · " + s.time} />
                ) : (
                  <p>Written testimonial</p>
                )}
              </div>
              <div>
                <blockquote className="display">“{s.quote}”</blockquote>
                {s.intro && (
                  <>
                    <h3 className="story-outcome">{s.outcome}</h3>
                    <p className="body-type">{s.intro}</p>
                  </>
                )}
              </div>
            </article>
          );
        })}
      </div>
      <Close />
    </>
  );
}
