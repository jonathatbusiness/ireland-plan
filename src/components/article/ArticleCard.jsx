import Image from "next/image";
import Link from "next/link";
import { getCategoryById } from "@/content/categories";

export default function ArticleCard({ article, featured = false }) {
  const category = getCategoryById(article.category);

  return (
    <article className={featured ? "group grid gap-5 md:grid-cols-[1.1fr_1fr]" : "group min-w-[82%] sm:min-w-0"}>
      <Link href={`/artigos/${article.slug}`} className="block overflow-hidden rounded-md bg-[color:var(--cream-2)]">
        <Image
          src={article.heroImage}
          alt={article.heroImageAlt}
          width={900}
          height={560}
          className="aspect-[16/10] h-auto w-full object-cover transition duration-300 group-hover:scale-[1.02]"
        />
      </Link>
      <div className="pt-4 md:pt-0">
        <p className="eyebrow">{category?.title}</p>
        <h3 className="mt-2 font-serif text-2xl font-bold leading-tight text-[color:var(--green-900)]">
          <Link href={`/artigos/${article.slug}`} className="hover:text-[color:var(--orange)]">
            {article.title}
          </Link>
        </h3>
        <p className="mt-3 line-clamp-3 text-sm leading-6 text-[color:var(--text)]">
          {article.excerpt}
        </p>
        <p className="mt-4 text-xs font-semibold uppercase tracking-[0.08em] text-[color:var(--muted)]">
          {article.readTime} de leitura - Conteúdo temporário
        </p>
      </div>
    </article>
  );
}
