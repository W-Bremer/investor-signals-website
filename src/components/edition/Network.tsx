import Link from "next/link";
const groups = [
  {
    name: "Family & private investment offices",
    description:
      "Single-family and multi-family offices with the flexibility to back companies that need more time to grow.",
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
    name: "Angel groups & syndicates",
    description: "Groups that bring together individual angels and operators who invest their own money.",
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
    name: "Venture & institutional funds",
    description: "Fund investors ranging from emerging managers to established venture partnerships.",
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
  return (
    <section className="network" id="network">
      <div className="wrap section-space">
        <div className="network-grid">
          <h2 className="display">Who’s in the network?</h2>
          <div>
            <p className="body-type">
              More than 250 investors have joined by signed agreement. We vet each participant and check in
              every quarter to learn who’s investing, what they’re looking for and where they’ve finished
              allocating for the year.
            </p>
            <Link href="/for-investors" className="text-link">
              Join as an investor
            </Link>
          </div>
        </div>
        <div className="roster">
          {groups.map(({ name, description, members }) => (
            <section key={name}>
              <h3 className="display">{name}</h3>
              <p>{description}</p>
              <ul role="list">
                {members.map((member) => (
                  <li key={member}>{member}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>
        <div className="roster-foot">
          <div>
            <h3 className="display">Individual investors</h3>
            <p>
              More than 200 other people have signed on, including angels, operators and principals who write
              their own checks.
            </p>
          </div>
          <p className="note">
            These firms are affiliations of individual participants. Listing a firm does not imply its
            endorsement.
          </p>
        </div>
        <div className="mandates">
          <h3>Opportunities we take on</h3>
          <ul role="list">
            <li>Companies from early stage through growth</li>
            <li>Fund managers raising from LPs</li>
            <li>Real estate</li>
            <li>Special situations</li>
          </ul>
        </div>
      </div>
    </section>
  );
}
