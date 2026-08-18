import Link from "next/link";
import { notFound } from "next/navigation";
import { articles, categories, getCategoryLabel, type CategorySlug } from "@/lib/content";

export function generateStaticParams() {
  return categories.map((category) => ({ slug: category.slug }));
}

export default function CategoryPage({ params }: { params: Promise<{ slug: string }> }) {
  return params.then(({ slug }) => {
    const categorySlug = slug as CategorySlug;
    const category = categories.find((item) => item.slug === categorySlug);

    if (!category) {
      notFound();
    }

    const items = articles.filter((item) => item.categories.includes(categorySlug));

    return (
      <main className="page-shell">
        <header className="topbar">
          <div className="topbar-inner">
            <Link href="/" className="brand-mark" aria-label="Lunex home">
              LUNEX
            </Link>
            <nav className="main-nav" aria-label="Main navigation">
              {categories.map((navCategory) => (
                <Link key={navCategory.slug} href={`/category/${navCategory.slug}`} className={navCategory.slug === categorySlug ? "active" : undefined}>
                  {navCategory.label}
                </Link>
              ))}
              <Link href="/">About</Link>
            </nav>
          </div>
        </header>

        <section className="listing-header">
          <p className="listing-kicker">Category</p>
          <h1>{category.label}</h1>
        </section>

        <section className="card-grid">
          {items.map((story) => (
            <Link key={story.slug} href={`/article/${story.slug}`} className="story-card">
              <img src={story.heroImage} alt={story.heroImageAlt} />
              <div className="story-card-copy">
                <div className="eyebrow-row small-row">
                  {story.categories.map((categoryKey, index) => (
                    <span key={categoryKey} className="eyebrow-links">
                      <span>{getCategoryLabel(categoryKey)}</span>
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
  });
}
