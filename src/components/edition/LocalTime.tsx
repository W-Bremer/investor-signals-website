"use client";
import { useState, useEffect } from "react";
export const cities = [
  { name: "New York", zone: "America/New_York", picture: "manhattan" },
  { name: "Miami", zone: "America/New_York", picture: "miami" },
  { name: "London", zone: "Europe/London", picture: "london" },
];
export function Clock({ zone, now }: { zone: string; now: Date | null }) {
  const time = now?.toLocaleTimeString("en-GB", {
    timeZone: zone,
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  });
  const [h, m] = (time || "10:09").split(":").map(Number);
  return (
    <>
      <svg
        aria-hidden="true"
        width="20"
        height="20"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth="1.35"
        fill="none"
        strokeLinecap="round"
      >
        <circle cx="12" cy="12" r="10.2" />
        <path d="M12 12V6.8" transform={"rotate(" + (h * 30 + m / 2) + " 12 12)"} />
        <path d="M12 12V4.3" transform={"rotate(" + m * 6 + " 12 12)"} />
      </svg>
      <span className="clock-time" aria-hidden={!time}>
        {time || "--:--"}
      </span>
    </>
  );
}

export function useLocalTime() {
  const [now, setNow] = useState<Date | null>(null);
  useEffect(() => {
    setNow(new Date());
    const id = setInterval(() => setNow(new Date()), 10000);
    return () => clearInterval(id);
  }, []);
  return now;
}
export function Offices() {
  const now = useLocalTime();
  return (
    <section className="offices" aria-label="Our offices and local times">
      {[cities[1], cities[0], cities[2]].map(({ name, zone }) => (
        <div key={name}>
          <div>
            <h3 className="display">{name}</h3>
            <p>{name === "Miami" ? "Headquarters" : "Office"}</p>
          </div>
          <span>
            <Clock zone={zone} now={now} />
          </span>
        </div>
      ))}
    </section>
  );
}
