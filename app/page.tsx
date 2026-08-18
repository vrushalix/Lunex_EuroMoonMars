import Link from "next/link";
import { articles, categories, getCategoryLabel } from "@/lib/content";

export default function Home() {
  const featured = articles[0];
  const remaining = articles.slice(1);

  return (
    <main className="page-shell">
      <header className="topbar">
        <div className="topbar-inner">
          <Link href="/" className="brand-mark" aria-label="Lunex home">
            LUNEX
          </Link>
          <nav className="main-nav" aria-label="Main navigation">
            {categories.map((category) => (
              <Link key={category.slug} href={`/category/${category.slug}`}>
                {category.label}
              </Link>
            ))}
            <Link href="/">About</Link>
          </nav>
        </div>
      </header>

      <section className="featured-story">
        <Link href={`/article/${featured.slug}`} className="featured-card">
          <img src={featured.heroImage} alt={featured.heroImageAlt} />
          <div className="featured-copy">
            <div className="eyebrow-row">
              {featured.categories.map((categorySlug, index) => (
                <span key={categorySlug} className="eyebrow-links">
                  <Link href={`/category/${categorySlug}`}>{getCategoryLabel(categorySlug)}</Link>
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
                    <Link href={`/category/${categorySlug}`}>{getCategoryLabel(categorySlug)}</Link>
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
    </main>
  );
}
