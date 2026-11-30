"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";

type Playing = { yt?: string; video?: string; poster?: string } | null;

/**
 * Small behaviours for the designed pages:
 * - city clocks (any element with class "clk" and a data-tz time zone)
 * - testimonial player: anything with data-yt (YouTube id) or data-video
 *   (our own file) opens a player in place instead of leaving the site.
 * Click handling is delegated on the document, so it works after client
 * navigations too.
 */
export function Enhance() {
  const [playing, setPlaying] = useState<Playing>(null);
  const closeRef = useRef<HTMLButtonElement>(null);
  const lastFocus = useRef<HTMLElement | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const tick = () => {
      document.querySelectorAll<HTMLElement>(".clk[data-tz]").forEach((el) => {
        try {
          const t = new Intl.DateTimeFormat("en-GB", {
            hour: "2-digit",
            minute: "2-digit",
            timeZone: el.dataset.tz,
          }).format(new Date());
          if (el.textContent !== t) el.textContent = t;
        } catch {
          /* unknown zone: leave the placeholder */
        }
      });
    };
    tick();
    const id = window.setInterval(tick, 15000);
    return () => window.clearInterval(id);
  }, [pathname]);

  const open = useCallback((el: HTMLElement) => {
    lastFocus.current = el;
    const img = el.querySelector("img");
    setPlaying({
      yt: el.dataset.yt || undefined,
      video: el.dataset.video || undefined,
      poster: img?.getAttribute("src") || undefined,
    });
  }, []);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey) return;
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-yt],[data-video]");
      if (!el) return;
      e.preventDefault();
      open(el);
    };
    const onKey = (e: KeyboardEvent) => {
      const el = (e.target as HTMLElement | null)?.closest<HTMLElement>("[data-yt],[data-video]");
      if (!el || el.tagName === "A") return;
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open(el);
      }
    };
    document.addEventListener("click", onClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [open]);

  useEffect(() => {
    if (!playing) return;
    const prev = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    closeRef.current?.focus();
    const onEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPlaying(null);
    };
    document.addEventListener("keydown", onEsc);
    return () => {
      document.documentElement.style.overflow = prev;
      document.removeEventListener("keydown", onEsc);
      lastFocus.current?.focus?.();
    };
  }, [playing]);

  if (!playing) return null;
  return (
    <div
      className="ns-player"
      role="dialog"
      aria-modal="true"
      aria-label="Client testimonial video"
      onClick={(e) => {
        if (e.target === e.currentTarget) setPlaying(null);
      }}
    >
      <button ref={closeRef} type="button" aria-label="Close video" onClick={() => setPlaying(null)}>
        ×
      </button>
      <div className="ns-player-box">
        {playing.yt ? (
          <iframe
            src={`https://www.youtube-nocookie.com/embed/${playing.yt}?autoplay=1&rel=0&modestbranding=1&playsinline=1`}
            title="Client testimonial"
            allow="autoplay; encrypted-media; picture-in-picture; fullscreen"
            allowFullScreen
          />
        ) : playing.video ? (
          <video src={playing.video} poster={playing.poster} controls autoPlay playsInline />
        ) : null}
      </div>
    </div>
  );
}
