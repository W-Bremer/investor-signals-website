import Image from "next/image";
import {
  SIGNAL_NYC,
  GALLERY_GRID,
  FLICKR_ALBUM_URL,
  REQUEST_INVITE_URL,
  TOUR_EVENTS,
} from "@/lib/signal-nyc";
import { pageMeta } from "@/lib/meta";
import { Close, Trail } from "@/components/edition/Sections";
export const metadata = pageMeta(
  "/events",
  "Signal Events for Investors & Founders",
  "Explore private Investor Signals gatherings for founders, fund managers and investors. View Signal NYC photos and request an invitation to upcoming events.",
);
export default function Page() {
  return (
    <>
      <Trail route="/events" name="Events" />
      <div className="wrap events-page">
        <header className="page-opening">
          <h1 className="display">The Signal series</h1>
          <p className="prose-copy">
            Private gatherings for fund managers, LPs, family offices and lenders. We speak with each member
            and plan the seating around who should meet. You’ll know who to look for before you arrive.
          </p>
        </header>
        <Image
          priority
          className="wide-event event-banner"
          src={SIGNAL_NYC.crowd.src}
          alt={SIGNAL_NYC.crowd.alt}
          width={2000}
          height={1333}
          sizes="90vw"
        />
        <section className="section-space">
          <h2 className="display">The Signal Tour</h2>
          <p className="prose-copy">
            The upcoming gatherings are exclusive to Synapse Network members. San Francisco and Park City are
            confirmed.
          </p>
          {TOUR_EVENTS.filter((e) => e.status === "Confirmed").map((e) => (
            <div className="tour-stop" key={e.name}>
              <div>
                <h3>{e.name}</h3>
                <p>{e.city}</p>
              </div>
              <div>
                <strong>{e.date}</strong>
                <p>{e.format}</p>
              </div>
              <a
                className="btn"
                href={REQUEST_INVITE_URL}
                target="_blank"
                rel="noopener"
                aria-label={"Request an invitation to " + e.name}
              >
                Request an invitation
              </a>
            </div>
          ))}
          <p className="body-type tour-more">
            Three more stops are planned. Dates and locations for the remaining events will be announced here.
          </p>
        </section>
        <section className="past" id="signal-nyc">
          <h2 className="display">Signal NYC</h2>
          <p className="prose-copy">
            On October 15, 2026, the tour opened at Reserve Padel in Hudson Yards, New York. Our clients met
            angel group leads, family offices, LPs and fund managers on and off the court.
          </p>
          <div className="gallery">
            {GALLERY_GRID.map((p) => (
              <Image key={p.src} {...p} alt={p.alt} sizes="(max-width:760px) 45vw, 29vw" />
            ))}
          </div>
          <a href={FLICKR_ALBUM_URL} className="text-link" target="_blank" rel="noopener">
            Full album on Flickr
          </a>
        </section>
      </div>
      <Close />
    </>
  );
}
