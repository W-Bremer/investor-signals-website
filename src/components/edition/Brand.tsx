import Link from "next/link";
export function Mark() {
  return (
    <svg width="38" height="35" viewBox="0 0 38 34" aria-hidden fill="currentColor">
      <path d="M0 32V21l7-4v15zm10-2V13l7-4v21zm10-2V5l7-4v27zm10-3V11l7-4v18z" />
    </svg>
  );
}
export function Brand() {
  return (
    <Link className="signature" href="/" aria-label="Investor Signals home">
      <Mark />
      <span>Investor Signals</span>
    </Link>
  );
}
export function Play() {
  return (
    <svg aria-hidden viewBox="0 0 24 24" width="19" height="19" fill="currentColor">
      <path d="M7.2 5a1 1 0 0 1 1.5-.87l12 7a1 1 0 0 1 0 1.74l-12 7A1 1 0 0 1 7.2 19Z" />
    </svg>
  );
}
