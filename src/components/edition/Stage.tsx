"use client";
import { useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { Pager } from "./Pager";
import { Movie } from "./Stories";
import { track } from "@vercel/analytics";

import { cities, Clock, useLocalTime } from "./LocalTime";

export function Stage() {
  const [index, setIndex] = useState(0);
  const now = useLocalTime();
  const [loaded, setLoaded] = useState([0]);
  const swipe = useRef<number[]>();
  function change(i: number) {
    const next = (i + cities.length) % cities.length;
    if (!loaded.includes(next)) setLoaded([...loaded, next]);
    setIndex(next);
    track("City selected", { city: cities[next].name });
  }
  return (
    <section
      className="scene"
      aria-label="Investor Signals"
      onTouchStart={(e) => (swipe.current = [e.touches[0].clientX, e.touches[0].clientY])}
      onTouchEnd={(e) => {
        if (!swipe.current) return;
        const dx = e.changedTouches[0].clientX - swipe.current[0],
          dy = e.changedTouches[0].clientY - swipe.current[1];
        if (Math.abs(dx) > 65 && Math.abs(dy) < 45) change(index + (dx > 0 ? -1 : 1));
        swipe.current = undefined;
      }}
    >
      <div className="artwork" aria-hidden>
        {cities.map(
          ({ picture }, i) =>
            loaded.includes(i) && (
              <Image
                key={picture}
                alt=""
                fill
                priority={i === 0}
                unoptimized
                className={picture + (index === i ? " active-view" : "")}
                src={"/art/" + picture + ".webp"}
              />
            ),
        )}
      </div>
      <div className="wrap scene-inner">
        <div className="scene-main">
          <h1 className="display">
            Meet investors who
            <br />
            <em>want to meet you.</em>
          </h1>
          <p>
            We introduce founders and fund managers to private investors who’ve reviewed their raise and asked
            to meet.
          </p>
          <div className="scene-actions">
            <Link href="/request-an-introduction" className="btn light">
              Request an introduction
            </Link>
            <Movie id="_5b-QYY4alE" name="Helge Zieler of Stelli Bio" label="Watch a founder story" hero />
          </div>
        </div>
        <div className="scene-bottom">
          <div role="group" aria-label="City views and local times" className="world">
            {cities.map((city, i) => (
              <button key={i} type="button" aria-pressed={index === i} onClick={() => change(i)}>
                <span>{city.name}</span>
                <Clock zone={city.zone} now={now} />
              </button>
            ))}
          </div>
          <span aria-live="polite" className="sr-only">
            {cities[index].name} view
          </span>
          <Pager step={(d) => change(index + d)} subject="city" />
        </div>
      </div>
    </section>
  );
}
