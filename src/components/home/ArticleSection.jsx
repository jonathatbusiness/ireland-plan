import Link from "next/link";
import ArticleCard from "@/components/article/ArticleCard";
import Reveal from "@/components/ui/Reveal";

export default function ArticleSection({ category, articles }) {
  return (
    <Reveal as="section" className="section-block" variant="up">
      <div className="mb-6 flex items-end justify-between gap-5">
        <div>
          <h2 className="section-title">{category.title}</h2>
          <p className="mt-2 max-w-2xl text-[color:var(--text)]">{category.description}</p>
        </div>
        <Link className="hidden text-sm font-bold text-[color:var(--orange)] sm:block" href={`/categoria/${category.slug}`}>
          Ver todos -&gt;
        </Link>
      </div>
      <div className="scroll-row grid gap-6 sm:grid-cols-2 xl:grid-cols-3">
        {articles.slice(0, 3).map((article, index) => (
          <Reveal key={article.slug} delay={index * 80} variant="soft">
            <ArticleCard article={article} />
          </Reveal>
        ))}
      </div>
    </Reveal>
  );
}
