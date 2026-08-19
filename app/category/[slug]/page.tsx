import Link from "next/link";
import { notFound } from "next/navigation";
import { articles, categories, getCategoryLabel, type CategorySlug } from "@/lib/content";
import SiteHeader from "@/app/components/site-header";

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
        <SiteHeader />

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
