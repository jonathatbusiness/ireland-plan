import Link from "next/link";
import HomeHero from "@/components/home/HomeHero";
import ArticleSection from "@/components/home/ArticleSection";
import CategoryIcon from "@/components/home/CategoryIcon";
import Sidebar from "@/components/home/Sidebar";
import ArticleCard from "@/components/article/ArticleCard";
import Reveal from "@/components/ui/Reveal";
import { categories } from "@/content/categories";
import { absoluteUrl, siteConfig } from "@/config/site";
import { getArticlesByCategory, getFeaturedArticles } from "@/lib/articles";

export const metadata = {
  title: "Imigrar para Irlanda com cidadania europeia | Plano Irlanda",
  description:
    "Guia prático para quem planeja imigrar para Irlanda com cidadania europeia e familiares não europeus. Informações sobre residência, moradia, trabalho, cidades, escola e vida familiar.",
  alternates: {
    canonical: absoluteUrl("/"),
  },
  openGraph: {
    title: "Plano Irlanda - Guia para imigrar para Irlanda em família",
    description:
      "Planejamento prático para famílias com cidadão europeu e familiares não europeus que querem imigrar para Irlanda e construir uma nova vida no país.",
    locale: siteConfig.locale,
    type: "website",
    images: [siteConfig.socialImage],
  },
  twitter: {
    card: "summary_large_image",
    title: "Plano Irlanda - Guia para imigrar para Irlanda em família",
    description:
      "Planejamento prático para famílias com cidadão europeu e familiares não europeus que querem imigrar para Irlanda e construir uma nova vida no país.",
    images: [siteConfig.socialImage],
  },
};

export default function Home() {
  const featuredArticles = getFeaturedArticles();
  const startArticle = getArticlesByCategory("planejamento")[0];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: siteConfig.name,
    description: siteConfig.shortDescription,
    inLanguage: siteConfig.language,
    ...(siteConfig.url ? { url: siteConfig.url } : {}),
    creator: {
      "@type": "Person",
      name: siteConfig.author,
    },
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <HomeHero />
      <div className="home-layout mx-auto grid max-w-7xl gap-12 px-5 py-14 lg:grid-cols-[120px_minmax(0,3fr)_minmax(260px,1fr)] lg:px-8">
        <div aria-hidden="true" />
        <div className="home-main">
          <Reveal as="section" className="start-section timeline-node" variant="up">
            <span className="timeline-marker">
              <CategoryIcon categoryId="start" size={24} />
            </span>
            <p className="eyebrow">Comece por aqui</p>
            <h2 className="section-title mt-2">Comece por aqui</h2>
            <p className="mt-3 max-w-2xl text-[color:var(--text)]">
              Os conteúdos fundamentais para entender como funciona uma imigração familiar para a Irlanda.
            </p>
            <div className="mt-8">
              <ArticleCard article={startArticle} featured />
            </div>
          </Reveal>

          {categories.map((category) => (
            <ArticleSection
              key={category.id}
              category={category}
              articles={getArticlesByCategory(category.id)}
            />
          ))}

          <Reveal as="section" className="section-block" variant="up">
            <h2 className="section-title">Planejando imigrar para Irlanda com cidadania europeia?</h2>
            <div className="mt-5 max-w-3xl space-y-5 text-lg leading-8 text-[color:var(--text)]">
              <p>
                Ter cidadania de um país da União Europeia muda bastante o caminho para imigrar, morar e trabalhar na Irlanda, mas uma mudança familiar envolve muito mais do que o direito de entrada no país.
              </p>
              <p>
                Quando parte da família não possui cidadania europeia, entram no planejamento questões de residência, documentação, trabalho, moradia, escola, childcare, transporte e escolha da cidade. O Plano Irlanda organiza esses assuntos em guias independentes para facilitar a pesquisa de quem quer imigrar para Irlanda com cidadania europeia e familiares não europeus.
              </p>
              <p>
                Aqui você encontrará conteúdos sobre planejamento da imigração, residência na Irlanda, mercado de trabalho, aluguel, vida com crianças, cidades irlandesas e outras decisões práticas de quem pretende construir uma vida no país.
              </p>
            </div>
            <Link className="btn-primary mt-7" href="/categoria/planejamento">
              Explorar todos os temas
            </Link>
          </Reveal>
        </div>
        <Sidebar featuredArticles={featuredArticles} />
      </div>
    </>
  );
}
