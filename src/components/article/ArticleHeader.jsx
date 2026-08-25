import Image from "next/image";
import Link from "next/link";
import { getCategoryById } from "@/content/categories";
import author from "@/content/authors/jonatha-teixeira";
import LastReviewed, { formatDate } from "./LastReviewed";

export function ArticleHeroImage({ article }) {
  return (
    <div className="overflow-hidden rounded-md bg-[color:var(--cream-2)]">
      <Image
        src={article.heroImage}
        alt={article.heroImageAlt}
        width={1200}
        height={750}
        priority
        className="aspect-[16/7] h-auto w-full object-cover"
      />
    </div>
  );
}

export default function ArticleHeader({
  article,
  className = "",
  titleOnly = false,
}) {
  const category = getCategoryById(article.category);

  return (
    <header className={className}>
      {titleOnly ? null : (
        <nav
          className="text-base font-semibold text-[color:var(--muted)]"
          aria-label="Breadcrumb"
        >
          <Link href="/" className="hover:text-[color:var(--orange)]">
            Início
          </Link>
          <span> / </span>
          <Link
            href={`/categoria/${category?.slug}`}
            className="hover:text-[color:var(--orange)]"
          >
            {category?.title}
          </Link>
        </nav>
      )}
      <h1 className="mt-4 font-serif text-[2.45rem] font-bold leading-tight text-[color:var(--green-900)] md:text-[3.1rem]">
        {article.title}
      </h1>
      {titleOnly ? null : (
        <>
          <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-base font-medium text-[color:var(--muted)]">
            <span>{formatDate(article.date)}</span>
            <span>{author.name}</span>
            {article.showLastReviewed ? (
              <LastReviewed date={article.updatedAt} />
            ) : null}
            <span>{article.readTime} de leitura</span>
          </div>
          <div className="mt-5 flex flex-wrap gap-2">
            {article.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-full bg-[color:var(--cream)] px-3 py-1 text-base font-bold text-[color:var(--green-900)]"
              >
                {tag}
              </span>
            ))}
          </div>
        </>
      )}
    </header>
  );
}
