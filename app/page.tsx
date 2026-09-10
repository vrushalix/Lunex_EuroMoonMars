import Link from "next/link";
import { articles, getCategoryLabel, getHighlightArticle } from "@/lib/content";
import SiteHeader from "@/app/components/site-header";
import SubscribeForm from "@/app/components/subscribe-form";

export default function Home() {
  const featured = getHighlightArticle();
  const remaining = articles.filter((article) => article.slug !== featured.slug);

  return (
    <main className="page-shell">
      <SiteHeader />

      <section className="featured-story">
        <Link href={`/article/${featured.slug}`} className="featured-card">
          <img src={featured.heroImage} alt={featured.heroImageAlt} />
          <div className="featured-copy">
            <div className="eyebrow-row">
              {featured.is_highlight ? (
                <span className="eyebrow-links"><span>Highlight</span><span>•</span></span>
              ) : null}
              {featured.categories.map((categorySlug, index) => (
                <span key={categorySlug} className="eyebrow-links">
                  <span>{getCategoryLabel(categorySlug)}</span>
                  {index < featured.categories.length - 1 ? <span>•</span> : null}
                </span>
              ))}
            </div>
            <h1>{featured.title}</h1>
            <p>{featured.deck}</p>
          </div>
        </Link>
      </section>

      <section className="card-grid">
        {remaining.map((story) => (
          <Link key={story.slug} href={`/article/${story.slug}`} className="story-card">
            <img src={story.heroImage} alt={story.heroImageAlt} />
            <div className="story-card-copy">
              <div className="eyebrow-row small-row">
                {story.categories.map((categorySlug, index) => (
                  <span key={categorySlug} className="eyebrow-links">
                    <span>{getCategoryLabel(categorySlug)}</span>
                    {index < story.categories.length - 1 ? <span>•</span> : null}
                  </span>
                ))}
              </div>
              <h2>{story.title}</h2>
              <p>{story.deck}</p>
            </div>
          </Link>
        ))}
      </section>

      <SubscribeForm />
    </main>
  );
}
