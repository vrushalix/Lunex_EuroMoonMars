import Link from "next/link";
import SiteHeader from "@/app/components/site-header";

export default async function ConfirmationPage({
  searchParams,
}: {
  searchParams: Promise<{ status?: string }>;
}) {
  const { status } = await searchParams;
  const isConfirmed = status === "confirmed";

  return (
    <main className="page-shell">
      <SiteHeader />
      <section className="center-stack confirmation-page">
        <p className="listing-kicker">Subscription</p>
        <h1>{isConfirmed ? "You are on the list." : "That confirmation link needs attention."}</h1>
        <p>{isConfirmed ? "The next Lunex Journal issue will arrive in your inbox." : "The link may be expired or incomplete. Return to the journal and request a new one."}</p>
        <Link href="/" className="text-link">Return to the journal</Link>
      </section>
    </main>
  );
}
