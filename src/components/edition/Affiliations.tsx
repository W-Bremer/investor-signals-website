export function Affiliations() {
  return (
    <aside aria-label="Selected investor affiliations" className="affiliations">
      <div className="wrap affiliation-wrap">
        <p>
          Our network includes
          <br /> investors from
        </p>
        <ul className="names" role="list">
          <li className="antler">Antler</li>
          <li className="gaingels">Gaingels</li>
          <li className="hustle">
            <span>Hustle</span>
            <span>Fund</span>
          </li>
          <li className="molten">
            <span>
              Molten
              <br />
              Ventures
            </span>
          </li>
          <li className="white-star">
            <span>White Star</span>
            <small>Capital</small>
          </li>
        </ul>
      </div>
    </aside>
  );
}
