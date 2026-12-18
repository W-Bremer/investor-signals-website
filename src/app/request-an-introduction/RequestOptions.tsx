"use client";

import { useEffect, useState } from "react";
import { track } from "@vercel/analytics";
import { IntroductionForm } from "@/components/forms/IntroductionForm";
import { BookingCalendar } from "@/components/forms/BookingCalendar";

export function RequestOptions() {
  const [writing, setWriting] = useState(false);

  useEffect(() => {
    const readHash = () => setWriting(window.location.hash === "#write");
    readHash();
    window.addEventListener("hashchange", readHash);
    return () => window.removeEventListener("hashchange", readHash);
  }, []);

  function choose(method: "book" | "write") {
    setWriting(method === "write");
    window.history.replaceState(window.history.state, "", "#" + method);
    track("Introduction method selected", { method });
  }

  return (
    <section className="intro-options" aria-label="Contact the team">
      <div className="intro-modes" role="group" aria-label="How would you like to get in touch?">
        <button type="button" id="book" aria-pressed={!writing} aria-controls="intro-calendar"
          onClick={() => choose("book")}>
          <svg aria-hidden="true" viewBox="0 0 24 24">
            <rect x="3" y="5" width="18" height="16" rx="2.5" />
            <path d="M7.5 3v4M16.5 3v4M3 10h18M8 15h2" />
          </svg>
          Book a call
        </button>
        <button type="button" id="write" aria-pressed={writing} aria-controls="intro-message"
          onClick={() => choose("write")}>
          <svg aria-hidden="true" viewBox="0 0 24 24">
            <rect x="2.5" y="4.5" width="19" height="15" rx="2.5" />
            <path d="m3 6 9 7 9-7" />
          </svg>
          Write to us
        </button>
      </div>
      {/* Retain both drafts when the visitor switches between channels. */}
      <div id="intro-calendar" hidden={writing}>
        <BookingCalendar />
      </div>
      <div id="intro-message" hidden={!writing}>
        <IntroductionForm />
      </div>
    </section>
  );
}
