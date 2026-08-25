import { notFound } from "next/navigation";
import ArticleCard from "@/components/article/ArticleCard";
import ArticleDisclaimer from "@/components/article/ArticleDisclaimer";
import ArticleHeader, {
  ArticleHeroImage,
} from "@/components/article/ArticleHeader";
import ResumeArticleCta from "@/components/article/ResumeArticleCta";
import ArticleSources from "@/components/article/ArticleSources";
import { absoluteUrl, siteConfig } from "@/config/site";
import {
  getAllArticles,
  getArticleBySlug,
  getRelatedArticles,
} from "@/lib/articles";
import author from "@/content/authors/jonatha-teixeira";

export function generateStaticParams() {
  return getAllArticles().map((article) => ({ slug: article.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    return {};
  }

  const title = article.seoTitle || `${article.title} | Plano Irlanda`;
  const description = article.seoDescription || article.excerpt;

  return {
    title,
    description,
    robots: article.draft ? "noindex, nofollow" : undefined,
    alternates: {
      canonical: absoluteUrl(`/artigos/${article.slug}`),
    },
    openGraph: {
      title,
      description,
      locale: siteConfig.locale,
      type: "article",
      publishedTime: article.date,
      modifiedTime: article.updatedAt,
      images: [article.heroImage],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [article.heroImage],
    },
  };
}

export default async function ArticlePage({ params }) {
  const { slug } = await params;
  const article = getArticleBySlug(slug);

  if (!article) {
    notFound();
  }

  const related = getRelatedArticles(article);
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: article.title,
    description: article.seoDescription || article.excerpt,
    image: absoluteUrl(article.heroImage),
    author: {
      "@type": "Person",
      name: author.name,
    },
    datePublished: article.date,
    dateModified: article.updatedAt,
    inLanguage: siteConfig.language,
    mainEntityOfPage: absoluteUrl(`/artigos/${article.slug}`),
  };

  return (
    <article className="article-page-shell mx-auto max-w-7xl px-5 pb-10 pt-0 lg:px-8 lg:pb-14">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <section className="article-hero-band">
        <ArticleHeroImage article={article} />
        <div className="article-hero-title-panel">
          <ArticleHeader article={article} titleOnly />
        </div>
      </section>
      <div className="article-content-grid grid gap-10 lg:grid-cols-[minmax(0,3fr)_minmax(17rem,1fr)] lg:items-start">
        <div className="article-main-column min-w-0">
          <ArticleHeader article={article} className="article-mobile-header" />
          <div className="article-body mt-10">{article.content}</div>
          <div className="mt-10">
            <ArticleDisclaimer />
            <ArticleSources sources={article.sources} />
          </div>
        </div>
        <aside className="article-sidebar lg:sticky lg:top-28">
          <ResumeArticleCta />
        </aside>
      </div>
      <section className="section-block">
        <h2 className="section-title">Artigos relacionados</h2>
        <div className="mt-7 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {related.map((item) => (
            <ArticleCard key={item.slug} article={item} />
          ))}
        </div>
      </section>
    </article>
  );
}
