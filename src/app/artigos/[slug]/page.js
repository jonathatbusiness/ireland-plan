import { notFound } from "next/navigation";
import ArticleCard from "@/components/article/ArticleCard";
import ArticleDisclaimer from "@/components/article/ArticleDisclaimer";
import ArticleHeader from "@/components/article/ArticleHeader";
import ResumeArticleCta, { shouldShowResumeCta } from "@/components/article/ResumeArticleCta";
import ArticleSources from "@/components/article/ArticleSources";
import { absoluteUrl, siteConfig } from "@/config/site";
import { getAllArticles, getArticleBySlug, getRelatedArticles } from "@/lib/articles";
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
    <article className="mx-auto max-w-5xl px-5 py-14 lg:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <ArticleHeader article={article} />
      <div className="article-body mt-10 max-w-3xl">
        {article.content}
      </div>
      {shouldShowResumeCta(article) ? (
        <div className="mt-10 max-w-3xl">
          <ResumeArticleCta />
        </div>
      ) : null}
      <div className="mt-10 max-w-3xl">
        <ArticleDisclaimer />
        <ArticleSources sources={article.sources} />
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
