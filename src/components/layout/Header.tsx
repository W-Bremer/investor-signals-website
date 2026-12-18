"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { track } from "@vercel/analytics";
import { Brand } from "@/components/edition/Brand";
const main = [
  ["Network", "/#network"],
  ["Founders", "/for-startups"],
  ["Fund managers", "/for-fund-managers"],
  ["Investors", "/for-investors"],
  ["Stories", "/case-studies"],
  ["Insights", "/blog"],
];
const more = [
  ["About us", "/about"],
  ["Meet the team", "/about#team"],
  ["Events", "/events"],
  ["Newsletter", "/newsletter"],
  ["FAQs", "/faq"],
];
export function Header() {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  const [mobile, setMobile] = useState(false);
  const trigger = useRef<HTMLButtonElement>(null);
  const burger = useRef<HTMLButtonElement>(null);
  const header = useRef<HTMLElement>(null);
  function close() {
    setOpen(false);
    setMobile(false);
  }
  useEffect(() => {
    close();
  }, [path]);
  useEffect(() => {
    function away(e: Event) {
      if (!header.current?.contains(e.target as Node)) close();
    }
    function escape(e: KeyboardEvent) {
      if (e.key !== "Escape") return;
      if (open) {
        setOpen(false);
        trigger.current?.focus();
      } else if (mobile) {
        setMobile(false);
        burger.current?.focus();
      }
    }
    function action(e: MouseEvent) {
      const el = (e.target as Element)?.closest?.("a");
      if (!el) return;
      if (el.pathname === "/request-an-introduction")
        track("Introduction CTA", {
          source: path,
          placement: el.closest("header")
            ? "header"
            : el.closest("footer")
              ? "footer"
              : el.closest(".scene")
                ? "hero"
                : "content",
        });
      if (el.href.startsWith("mailto:")) track("Email contact", { source: path });
    }
    document.addEventListener("click", action);
    document.addEventListener("pointerdown", away);
    document.addEventListener("focusin", away);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("click", action);
      document.removeEventListener("pointerdown", away);
      document.removeEventListener("focusin", away);
      document.removeEventListener("keydown", escape);
    };
  }, [open, mobile, path]);
  const item = ([label, url]: string[]) => (
    <Link key={url} href={url} onClick={close} aria-current={path === url ? "page" : undefined}>
      {label}
    </Link>
  );
  return (
    <header ref={header} className={"mast" + (path === "/" ? " on-stage" : "") + (mobile ? " expanded" : "")}>
      <div className="wrap mast-inner">
        <div onClick={close}>
          <Brand />
        </div>
        <button
          className="burger"
          ref={burger}
          aria-expanded={mobile}
          aria-controls="site-links"
          aria-label={mobile ? "Close navigation" : "Open navigation"}
          onClick={() => {
            setOpen(false);
            setMobile(!mobile);
          }}
        >
          <i />
          <i />
        </button>
        <nav aria-label="Main" id="site-links" className="site-links">
          {main.map(item)}
          <div
            className="firm-menu"
            onBlur={(e) => {
              if (!e.currentTarget.contains(e.relatedTarget)) setOpen(false);
            }}
          >
            <button
              ref={trigger}
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              aria-controls="firm-links"
            >
              The firm
              <svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden>
                <path d="m3 6 5 5 5-5" stroke="currentColor" strokeWidth="1.4" />
              </svg>
            </button>
            <div id="firm-links" className={open ? "visible-menu" : ""}>
              {more.map(item)}
            </div>
          </div>
        </nav>
        <Link
          href="/request-an-introduction"
          className="btn mast-cta"
          aria-label="Request an introduction"
          onClick={close}
        >
          <span>Request an introduction</span>
          <span>Request intro</span>
        </Link>
      </div>
    </header>
  );
}
