import { Movie } from "@/components/edition/Stories";
import { Close, Trail } from "@/components/edition/Sections";
import { pageMeta } from "@/lib/meta";
import { voices } from "@/lib/voices";
export const metadata = pageMeta(
  "/case-studies",
  "Founder Stories & Investor Introduction Reviews",
  "Watch founders share their experiences with Investor Signals, from a first meeting with a family office to in-depth conversations about technical diligence.",
);
export default function Page() {
  const order = [3, 1, 0, 2, 4, 5, 6];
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
        {order.map((i) => {
          const s = voices[i];
          return (
            <article className="interview" key={s.id}>
              <div>
                <h2>{s.company}</h2>
                <h3>{s.name}</h3>
                <p>{s.title}</p>
                <Movie id={s.id} name={s.name} label={"Watch interview · " + s.time} />
              </div>
              <div>
                <blockquote className="display">“{s.quote}”</blockquote>
                <p className="body-type">{s.intro}</p>
              </div>
            </article>
          );
        })}
        <article className="interview">
          <div>
            <h2>Dojo</h2>
            <h3>Chaz</h3>
            <p>CEO & Founder</p>
          </div>
          <div>
            <blockquote className="display">“Got my first check written in two weeks.”</blockquote>
          </div>
        </article>
      </div>
      <Close />
    </>
  );
}
