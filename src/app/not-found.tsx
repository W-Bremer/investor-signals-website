import Link from "next/link";
export default function NotFound() {
  return (
    <div className="wrap page-opening">
      <p className="category">404</p>
      <h1 className="display">We couldn’t find that page.</h1>
      <p className="prose-copy">Find out how introductions work or get in touch with the team directly.</p>
      <div className="pair mt-8 items-center">
        <Link className="btn" href="/">
          Return home
        </Link>
        <Link href="/request-an-introduction" className="text-link">
          Contact the team
        </Link>
      </div>
    </div>
  );
}
