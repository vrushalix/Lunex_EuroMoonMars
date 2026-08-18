import Link from "next/link";

export default function NotFound() {
  return (
    <main className="page-shell center-stack">
      <p className="listing-kicker">404</p>
      <h1>Page not found</h1>
      <Link href="/" className="text-link">
        Return to the journal
      </Link>
    </main>
  );
}
