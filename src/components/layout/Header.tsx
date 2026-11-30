"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV = [
  { href: "/#network", label: "The Network" },
  { href: "/for-startups", label: "Founders" },
  { href: "/for-fund-managers", label: "Fund Managers" },
  { href: "/case-studies", label: "Stories" },
  { href: "/blog", label: "Insights" },
  { href: "/about", label: "The Firm" },
];

function Mark({ dark }: { dark: boolean }) {
  return (
    <>
      <span
        className="ns-mark"
        style={{ borderColor: dark ? "#C9A86E" : "#8A6E45" }}
        aria-hidden="true"
      >
        IS
      </span>
      <span className="ns-wordmark">Investor Signals</span>
    </>
  );
}

/**
 * On the home page the header sits over the skyline hero (light type);
 * everywhere else it is a quiet paper bar with the current section marked.
 */
export function Header() {
  const pathname = usePathname() || "/";
  const home = pathname === "/";

  const isActive = (href: string) =>
    !href.startsWith("/#") && (pathname === href || pathname.startsWith(`${href}/`));

  if (home) {
    return (
      <header className="ns ns-header ns-header--home">
        <div className="ns-header-in">
          <nav aria-label="Main" className="ns-nav ns-nav--home">
            {NAV.filter((n) => n.href !== "/#network").map((n) => (
              <Link key={n.href} href={n.href}>
                {n.label}
              </Link>
            ))}
          </nav>
          <Link href="/" className="ns-brand" aria-label="Investor Signals, home">
            <Mark dark />
          </Link>
          <div className="ns-header-cta">
            <Link href="/request-an-introduction" className="ns-cta ns-cta--light">
              Request an introduction
            </Link>
          </div>
        </div>
      </header>
    );
  }

  return (
    <header className="ns ns-header ns-header--page">
      <div className="ns-header-in">
        <Link href="/" className="ns-brand" aria-label="Investor Signals, home">
          <Mark dark={false} />
        </Link>
        <nav aria-label="Main" className="ns-nav">
          {NAV.map((n) => (
            <Link
              key={n.href}
              href={n.href}
              aria-current={isActive(n.href) ? "page" : undefined}
              className={isActive(n.href) ? "is-active" : undefined}
            >
              {n.label}
            </Link>
          ))}
        </nav>
        <Link href="/request-an-introduction" className="ns-cta ns-cta--dark">
          Request an introduction
        </Link>
      </div>
    </header>
  );
}
