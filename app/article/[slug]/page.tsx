import Link from "next/link";
import { notFound } from "next/navigation";
import { articles, getArticleBySlug, getCategoryLabel } from "@/lib/content";
import SiteHeader from "@/app/components/site-header";
import SubscribeForm from "@/app/components/subscribe-form";

export function generateStaticParams() {
  return articles.map((article) => ({ slug: article.slug }));
}

export default function ArticlePage({ params }: { params: Promise<{ slug: string }> }) {
  return params.then(({ slug }) => {
    const article = getArticleBySlug(slug);

    if (!article) {
      notFound();
    }

    const related = articles
      .filter((item) => item.slug !== article.slug)
      .slice(0, 3);

    return (
      <main className="page-shell">
        <SiteHeader />

        <article className="article-shell">
          <div className="article-header">
            <div className="eyebrow-row">
              {article.is_highlight ? (
                <span className="eyebrow-links"><span>Highlight</span><span>•</span></span>
              ) : null}
              {article.categories.map((categorySlug, index) => (
                <span key={categorySlug} className="eyebrow-links">
                  <Link href={`/category/${categorySlug}`}>{getCategoryLabel(categorySlug)}</Link>
                  {index < article.categories.length - 1 ? <span>•</span> : null}
                </span>
              ))}
            </div>

            <h1>{article.title}</h1>

            <div className="byline-row">
              <div className="author-meta">
                <img src={article.authorImage} alt={article.author} />
                <div>
                  <Link href="/" className="author-name">
                    {article.author}
                  </Link>
                  <div className="meta-line">
                    <span>{article.authorTitle}</span>
                    <span>•</span>
                    <time dateTime={article.publishedAt}>
                      {new Date(article.publishedAt).toLocaleDateString("en-US", {
                        month: "long",
                        day: "numeric",
                        year: "numeric",
                      })}
                    </time>
                  </div>
                </div>
              </div>

              <div className="share-tools" aria-label="Share article">
                <span>X</span>
                <span>in</span>
                <span>⧉</span>
                <span>@</span>
              </div>
            </div>
          </div>

          <figure className="hero-figure">
            <img src={article.heroImage} alt={article.heroImageAlt} />
            <figcaption>{article.heroImageCredit}</figcaption>
          </figure>

          <div className="article-body">
            {article.body.map((block, index) => {
              if (block.type === "pullquote") {
                return (
                  <blockquote key={index} className="pull-quote">
                    “{block.text}”
                  </blockquote>
                );
              }

              return <p key={index}>{block.text}</p>;
            })}
          </div>

          {article.gallery?.length ? (
            <section className="article-gallery" aria-label="EPSC 2026 photo gallery">
              {article.gallery.map((image) => (
                <figure key={image.src}>
                  <img src={image.src} alt={image.alt} />
                  <figcaption>{image.caption}</figcaption>
                </figure>
              ))}
            </section>
          ) : null}

          <SubscribeForm />
        </article>

        <section className="related-stories">
          <div className="related-header">
            <span>Related stories</span>
          </div>
          <div className="card-grid compact-grid">
            {related.map((story) => (
              <Link key={story.slug} href={`/article/${story.slug}`} className="story-card">
                <img src={story.heroImage} alt={story.heroImageAlt} />
                <div className="story-card-copy">
                  <div className="eyebrow-row small-row">
                    {story.categories.map((categorySlug, idx) => (
                      <span key={categorySlug} className="eyebrow-links">
                        <span>{getCategoryLabel(categorySlug)}</span>
                        {idx < story.categories.length - 1 ? <span>•</span> : null}
                      </span>
                    ))}
                  </div>
                  <h2>{story.title}</h2>
                  <p>{story.deck}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      </main>
    );
  });
}
