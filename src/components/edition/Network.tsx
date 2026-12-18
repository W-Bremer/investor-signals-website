"use client";
import { useState } from "react";
import Link from "next/link";
import { track } from "@vercel/analytics";
const groups = [
  {
    name: "Family offices",
    members: [
      "Stelac",
      "Ligo Partners",
      "Palmqvist Invest",
      "Inversiones Liebre de Marzo",
      "Private Office Ventures",
      "Heritage International Capital",
      "Ready Set Go Investments",
      "Safe Harbour",
      "Gaia Capital",
      "Strategic Capital",
      "Carabiner Capital",
      "Charybdis Capital Management",
    ],
  },
  {
    name: "Angel groups",
    members: [
      "Sand Hill Angels",
      "Gaingels",
      "Citrine Angels",
      "Gulf South Angels",
      "The New Angels",
      "Vehika Angels",
      "Seedfunders",
      "SELECT Syndicate",
      "VEA Syndicate",
      "The Nucleus Network",
      "Mazl",
      "CTO Fund",
    ],
  },
  {
    name: "Funds",
    members: [
      "Antler",
      "Hustle Fund",
      "Molten Ventures",
      "White Star Capital",
      "Marubeni Ventures",
      "Second Century Ventures",
      "Partnership Fund for New York City",
      "Collide Capital",
      "Scrum Ventures",
      "Legendary Ventures",
      "Meda VC",
      "Generous Ventures",
    ],
  },
];
export function Network() {
  const [selected, select] = useState(0);
  return (
    <section className="network" id="network">
      <div className="wrap section-space network-grid">
        <div>
          <h2 className="display">Who’s in the network?</h2>
          <p className="prose-copy">
            Over 250 participants have joined by signed agreement. Each quarter we ask what they’re investing
            in and where they’ve already committed their capital.
          </p>
          <Link href="/for-investors" className="text-link">
            Join as an investor
          </Link>
        </div>
        <div>
          <div role="group" aria-label="Explore investor affiliations" className="filters">
            {groups.map(({ name }, i) => (
              <button
                key={name}
                type="button"
                aria-pressed={selected === i}
                onClick={() => {
                  select(i);
                  track("Investor category", { category: name });
                }}
              >
                {name}
              </button>
            ))}
          </div>
          <div aria-live="polite">
            <ul className="directory" key={selected}>
              {groups[selected].members.map((n) => (
                <li key={n}>{n}</li>
              ))}
            </ul>
          </div>
          <p className="note">
            Affiliations are those of individual participants. Listing a firm does not imply its endorsement.
          </p>
        </div>
      </div>
    </section>
  );
}
