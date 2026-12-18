"use client";
import { useRef, useState } from "react";
import Link from "next/link";
import { track } from "@vercel/analytics";
import { Play } from "./Brand";
import { voices } from "@/lib/voices";
import { Pager } from "./Pager";

export function Movie({
  id,
  name,
  label,
  hero = false,
}: {
  id: string;
  name: string;
  label: string;
  hero?: boolean;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [playing, setPlaying] = useState(false);
  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        aria-label={label + " with " + name}
        className={"watch" + (hero ? " lead-play" : "")}
        onClick={() => {
          dialog.current?.showModal();
          setPlaying(true);
          track("Interview opened", { speaker: name, placement: hero ? "hero" : "stories" });
        }}
      >
        <span className="play">
          <Play />
        </span>
        {label}
      </button>
      <dialog
        ref={dialog}
        aria-label={"Interview with " + name}
        className="film"
        onClick={(e) => {
          if (e.target === dialog.current) dialog.current.close();
        }}
        onClose={() => setPlaying(false)}
      >
        <div className="film-inner">
          <div className="film-title">
            {name}
            <button type="button" aria-label="Close film" onClick={() => dialog.current?.close()}>
              ×
            </button>
          </div>
          {playing && (
            <iframe
              src={"https://www.youtube-nocookie.com/embed/" + id + "?autoplay=1&playsinline=1&rel=0"}
              allow="autoplay; encrypted-media; fullscreen; picture-in-picture"
              referrerPolicy="strict-origin-when-cross-origin"
              title={"Interview with " + name}
              allowFullScreen
            />
          )}
          <a
            className="text-link"
            target="_blank"
            rel="noopener"
            href={"https://www.youtube.com/watch?v=" + id}
          >
            Open on YouTube
          </a>
        </div>
      </dialog>
    </>
  );
}
export function Stories({ initial = 0 }: { initial?: number }) {
  const [selected, setSelected] = useState(initial);
  const story = voices[selected];
  return (
    <section className="voices">
      <div className="wrap voice-inner">
        <div className="voice-head">
          <h2>Founder stories</h2>
          <Link className="text-link" href="/case-studies">
            All stories
          </Link>
        </div>
        <div className="voice-content">
          <figure key={selected} aria-live="polite">
            <blockquote className="display">“{story.quote}”</blockquote>
            <figcaption>
              <strong>{story.name}</strong>
              <span>
                {story.title}, {story.company}
              </span>
            </figcaption>
          </figure>
          <div className="voice-actions">
            <Movie name={story.name} label={"Watch interview · " + story.time} id={story.id} />
            <Pager
              step={(d) => setSelected((selected + d + voices.length) % voices.length)}
              subject="story"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
