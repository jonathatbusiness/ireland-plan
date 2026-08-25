import Link from "next/link";
import { ArticleCallout, ArticleChecklist, ArticleLink } from "@/components/article";

const article = {
  slug: "como-procurar-emprego-irlanda-estando-brasil",
  title: "Como procurar emprego na Irlanda ainda estando no Brasil",
  seoTitle: "Como procurar emprego na Irlanda ainda estando no Brasil",
  seoDescription: "Estratégia para buscar vagas na Irlanda antes da mudança: CV, LinkedIn, direito de trabalho, localização, recruiters e candidaturas.",
  excerpt: "O objetivo é chegar com posicionamento, contatos e pipeline — mesmo que a oferta só venha depois da chegada.",
  category: "trabalho",
  tags: ["Emprego Irlanda", "Currículo", "LinkedIn", "Cidadania europeia"],
  author: "jonatha-teixeira",
  date: "2026-08-24",
  updatedAt: "2026-08-24",
  heroImage: "/assets/og/articles/como-procurar-emprego-irlanda-estando-brasil.webp",
  heroImageAlt: "Profissional participando de conversa de recrutamento internacional",
  featured: true,
  draft: false,
  readTime: "4 min",
  showLastReviewed: true,
  sources: [
    { title: "Citizens Information — working in Ireland", url: "https://www.citizensinformation.ie/en/employment/" },
    { title: "EURES", url: "https://eures.europa.eu/" },
    { title: "Páginas oficiais das empresas", url: "" },
  ],
  content: (
    <>
      <ArticleCallout type="important" title="Resposta rápida">
        <p>{"Comece no Brasil, seja transparente sobre localização/data de relocation e, se for cidadão EU/EEA/Swiss, destaque que pode trabalhar na Irlanda sem employment permit."}</p>
      </ArticleCallout>
      <p>{"A busca pré-mudança serve para testar cargos, salário, cidades, empresas e aderência da experiência."}</p>

      <h2>{"CV"}</h2>
      <p>{"Cargo-alvo claro, experiência recente, resultados, ferramentas e direito de trabalho. Evite autobiografia."}</p>

      <h2>{"Localização"}</h2>
      <p>{"Não coloque Dublin se ainda mora no Brasil. Informe a situação real e relocation prevista."}</p>

      <h2>{"Fontes de vagas"}</h2>
      <p>{"LinkedIn, IrishJobs, Jobs.ie, Indeed Ireland, career pages, recruiters e networking."}</p>

      <ArticleChecklist
        title="Registre resultados"
        items={[
          "empresa;",
          "vaga;",
          "cidade;",
          "salário;",
          "status;",
          "data;",
          "contato;",
          "feedback.",
        ]}
      />

      <p>{"Depois de dezenas de candidaturas qualificadas, você terá dados melhores que opiniões genéricas."}</p>
      <p>
        {"Se ninguém responde, revise cargo-alvo, "}
        <Link href="/artigos/como-fazer-curriculo-irlanda" className="font-bold text-[color:var(--orange)] hover:underline">
          {"CV"}
        </Link>
        {", senioridade, direito de trabalho, data de mudança, aderência e portfólio."}
      </p>
      <ArticleLink
        type="internal"
        items={[
          { href: "/artigos/trabalhar-irlanda-cidadania-europeia", label: "Trabalhar na Irlanda com cidadania europeia: o que muda na prática" },
          { href: "/artigos/ir-todos-juntos-ou-cidadao-europeu-ir-primeiro", label: "Ir todos juntos ou o cidadão europeu ir primeiro?" },
          { href: "/artigos/quanto-dinheiro-preparar-mudar-irlanda-familia", label: "Quanto dinheiro preparar para mudar para a Irlanda em família?" },
          { href: "/artigos/5-cidades-irlanda-familia-cidadao-europeu", label: "As 5 cidades da Irlanda que mais fazem sentido para uma família nesse perfil" },
        ]}
      />
    </>
  ),
};

export default article;
