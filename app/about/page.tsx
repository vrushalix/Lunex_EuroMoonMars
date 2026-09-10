import SiteHeader from "@/app/components/site-header";
import SubscribeForm from "@/app/components/subscribe-form";

export default function AboutPage() {
  return (
    <main className="page-shell">
      <SiteHeader />
      <article className="article-shell about-shell">
        <div className="article-header">
          <p className="listing-kicker">About the journal</p>
          <h1>A closer view of the people and work shaping space exploration.</h1>
        </div>
        <div className="article-body">
          <p>
            The Lunex Journal covers on-the-ground event reporting and ongoing news across planetary science, engineering, outreach, and business. It is built around personally attended conferences, exhibitions, and conversations rather than aggregated press releases. The journal is for researchers, engineers, students, space professionals, and curious readers who want the context behind the headline.
          </p>
          <p>
            Each issue follows the questions, instruments, missions, and people that make space exploration possible, with room for the details that are easy to miss in a fast news cycle.
          </p>
          <h2>Contact</h2>
          <p>
            <strong>Vrushali Chittaranjan</strong> writes and reports the newsletter personally. Reach the community at <a className="text-link" href="mailto:community@lunex.space">community@lunex.space</a> with tips, questions, or event leads.
          </p>
          <p>Vrushali is a field correspondent covering the intersection of planetary science, mission engineering, and the people who connect them.</p>
        </div>
        <SubscribeForm />
      </article>
    </main>
  );
}
