import Link from "next/link";
import SiteHeader from "@/app/components/site-header";

export default function UnsubscribedPage() {
  return (
    <main className="page-shell">
      <SiteHeader />
      <section className="center-stack confirmation-page">
        <p className="listing-kicker">Subscription</p>
        <h1>You have been unsubscribed.</h1>
        <p>You will not receive future Lunex Journal issues at this address.</p>
        <Link href="/" className="text-link">Return to the journal</Link>
      </section>
    </main>
  );
}
