import { notFound } from "next/navigation";
import Link from "next/link";
import ArticleCard from "@/components/article/ArticleCard";
import Reveal from "@/components/ui/Reveal";
import { categories, getCategoryBySlug } from "@/content/categories";
import { absoluteUrl, siteConfig } from "@/config/site";
import { getArticlesByCategory } from "@/lib/articles";

export function generateStaticParams() {
  return categories.map((category) => ({ slug: category.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    return {};
  }

  return {
    title: category.seoTitle,
    description: category.seoDescription,
    alternates: {
      canonical: absoluteUrl(`/categoria/${category.slug}`),
    },
    openGraph: {
      title: category.seoTitle,
      description: category.seoDescription,
      locale: siteConfig.locale,
      type: "website",
      images: [siteConfig.socialImage],
    },
    twitter: {
      card: "summary_large_image",
      title: category.seoTitle,
      description: category.seoDescription,
      images: [siteConfig.socialImage],
    },
  };
}

export default async function CategoryPage({ params }) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);

  if (!category) {
    notFound();
  }

  const articles = getArticlesByCategory(category.id);

  return (
    <div className="mx-auto max-w-7xl px-5 py-14 lg:px-8">
      <nav className="text-base font-semibold text-[color:var(--muted)]" aria-label="Breadcrumb">
        <Link href="/" className="hover:text-[color:var(--orange)]">Início</Link>
        <span> / </span>
        <span>{category.title}</span>
      </nav>
      <Reveal as="header" className="mt-5 max-w-3xl" variant="up">
        <h1 className="font-serif text-5xl font-bold leading-tight text-[color:var(--green-900)]">
          {category.title}
        </h1>
        <p className="mt-5 text-xl leading-8 text-[color:var(--text)]">{category.intro || category.description}</p>
      </Reveal>
      <div className="mt-12 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
        {articles.map((article, index) => (
          <Reveal key={article.slug} delay={index * 80} variant="soft">
            <ArticleCard article={article} showCategory={false} />
          </Reveal>
        ))}
      </div>
    </div>
  );
}
