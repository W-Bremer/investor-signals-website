"use client";

import Script from "next/script";
import { track } from "@vercel/analytics";

const calendar = "https://api.leadconnectorhq.com/widget/booking/JG2TsDet4jef6BwPQmGV";

export function BookingCalendar() {
  return (
    <>
      <p className="intro-calendar-link">
        <a className="text-link" href={calendar} target="_blank" rel="noopener noreferrer"
          onClick={() => track("Calendar opened separately")}>
          Open calendar in a new tab
        </a>
      </p>
      <iframe
        src={calendar}
        title="Schedule a consultation with Investor Signals"
        id="JG2TsDet4jef6BwPQmGV_booking"
        className="intro-widget"
      />
      <Script src="https://link.msgsndr.com/js/form_embed.js" strategy="afterInteractive" />
    </>
  );
}
