import Link from "next/link";
import ArticleCard from "@/components/article/ArticleCard";
import Reveal from "@/components/ui/Reveal";

export default function Sidebar({ featuredArticles = [] }) {
  return (
    <aside className="space-y-8 lg:sticky lg:top-28">
      <Reveal as="section" className="sidebar-panel" variant="soft">
        <h2 className="sidebar-title">Sobre o Plano Irlanda</h2>
        <p>
          Um projeto vivo que organiza informações oficiais, experiências reais e pesquisas para ajudar no planejamento de uma mudança familiar para a Irlanda.
        </p>
        <p className="mt-4 inline-flex rounded-full bg-[color:var(--cream-2)] px-3 py-1 text-xs font-bold text-[color:var(--green-900)]">
          Por Jonatha Teixeira
        </p>
        <Link className="mt-4 block font-bold text-[color:var(--orange)]" href="/sobre">
          Conheça o projeto -&gt;
        </Link>
      </Reveal>

      <Reveal as="section" className="sidebar-panel" variant="soft" delay={80}>
        <h2 className="sidebar-title">Comece por aqui</h2>
        <div className="grid gap-3">
          {["Entenda o plano de mudança", "Cidadão europeu + família", "Quanto dinheiro preparar", "Escolhendo onde morar"].map((item) => (
            <a key={item} href="#" className="text-sm font-semibold text-[color:var(--green-900)] hover:text-[color:var(--orange)]">
              {item}
            </a>
          ))}
        </div>
      </Reveal>

      <Reveal as="section" className="sidebar-panel" variant="soft" delay={120}>
        <h2 className="sidebar-title">Em destaque</h2>
        <div className="grid gap-5">
          {featuredArticles.slice(0, 2).map((article) => (
            <ArticleCard key={article.slug} article={article} />
          ))}
        </div>
      </Reveal>

      <Reveal as="section" className="sidebar-panel" variant="soft" delay={160}>
        <h2 className="sidebar-title">Guia vivo</h2>
        <p>
          Os conteúdos são revisados conforme surgem novas fontes, mudanças de regras e experiências relevantes.
        </p>
      </Reveal>
    </aside>
  );
}
