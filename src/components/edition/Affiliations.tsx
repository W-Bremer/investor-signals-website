export function Affiliations(){
  return <aside aria-label="Selected investor affiliations" className="affiliations">
    <div className="wrap affiliation-wrap">
      <p>Our network includes<br/> investors from</p>
      <ul className="names" role="list">
        <li className="antler"><svg aria-hidden="true" viewBox="0 0 40 36" width="34"><path fill="currentColor" d="M0 34 20 1l20 33H0Zm9-5h22L20 11Z" fillRule="evenodd"/></svg>Antler</li>
        <li className="gaingels">Gaingels</li>
        <li className="hustle"><span>Hustle</span><span>Fund</span></li>
        <li className="molten"><svg viewBox="0 0 36 36" width="32" aria-hidden="true" stroke="currentColor" strokeWidth="2.7" fill="none">{[0,45,90,135].map(d=><path key={d} d="M18 0v36 M14 1l4 5 4-5 M14 35l4-5 4 5" transform={"rotate("+d+" 18 18)"}/>)}</svg><span>Molten<br/>Ventures</span></li>
        <li className="white-star"><span>White Star</span><small>Capital</small></li>
      </ul>
    </div>
  </aside>
}
