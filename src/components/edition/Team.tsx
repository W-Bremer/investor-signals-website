import Image from "next/image";
import Link from "next/link";
import { TEAM } from "@/lib/team";

const people = [
  {
    key: 2,
    slug: "jordan-goldberg",
    role: "Senior Advisor",
    bio: "Jordan co-founded stickK and leads Frago Investments, an angel group. An applied behavioral scientist and early-stage investor, he lectures in MBA programs at NYU and Wharton. He has appeared on NBC’s TODAY Show and CBS Sunday Morning.",
  },
  {
    key: 0,
    slug: "bryce-holloway",
    role: "Chief Executive Officer",
    bio: "Bryce began in biotech and wearables, helping startups speak to investors who understood the science. He now leads the firm and its relationships with founders and investors.",
  },
  {
    key: 1,
    slug: "zain-yaqub",
    role: "Co-Founder",
    bio: "Zain has founded and exited four companies. He has built fundraising infrastructure for more than 500 companies and works with early-stage investors.",
  },
  {
    key: 5,
    slug: "chayce-lucca",
    role: "Managing Director, Thomas Capital Holdings",
    bio: "Chayce leads the equity practice at Thomas Capital Holdings. He’s also founder and CEO of Synapse Network, our partner network for fund managers, LPs and family offices.",
  },
];
export function Team({ home = false }: { home?: boolean }) {
  return (
    <section className={"section-space" + (home ? " wrap home-team" : "")} id={home ? "firm" : "team"}>
      <div className="spread">
        <div>
          <h2 className="display">Meet the team</h2>
          {home && (
            <p className="body-type">
              The person making your introduction has read your materials, knows the investor and can tell you
              why you should meet.
            </p>
          )}
        </div>
        {home && (
          <Link href="/about" className="text-link">
            Meet the firm
          </Link>
        )}
      </div>
      <div className="portraits">
        {people.map(({ key, role, bio, slug }) => {
          const { name, photo, linkedin } = TEAM[key];
          const profile = (
            <>
              <Image
                src={photo}
                alt=""
                width={600}
                height={600}
                sizes={
                  home
                    ? "(max-width:1100px) 44vw, 21vw"
                    : "(max-width:535px) 90vw, (max-width:1100px) 44vw, 21vw"
                }
              />
              <h3>{name}</h3>
              <p>{role}</p>
            </>
          );
          return (
            <article key={slug} id={home ? undefined : slug}>
              {home ? (
                <Link href={"/about#" + slug}>{profile}</Link>
              ) : (
                <>
                  {profile}
                  <p>{bio}</p>
                  {linkedin && (
                    <a
                      className="text-link"
                      href={linkedin}
                      aria-label={name + " on LinkedIn"}
                      target="_blank"
                      rel="noopener"
                    >
                      LinkedIn
                    </a>
                  )}
                </>
              )}
            </article>
          );
        })}
      </div>
    </section>
  );
}
