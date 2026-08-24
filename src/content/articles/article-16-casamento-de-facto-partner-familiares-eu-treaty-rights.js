import { ArticleCallout, ArticleLink, ArticleTable } from "@/components/article";

const article = {
  slug: "casamento-de-facto-partner-familiares-eu-treaty-rights",
  title: "Casamento, de facto partner e outros familiares: quem pode usar EU Treaty Rights?",
  seoTitle: "EU Treaty Rights: cônjuge, de facto partner e familiares",
  seoDescription: "Veja quem é qualifying ou permitted family member de cidadão europeu na Irlanda e por que casamento e de facto partnership seguem enquadramentos diferentes.",
  excerpt: "Cônjuge, filho, ascendente dependente e de facto partner não entram necessariamente pela mesma categoria.",
  category: "imigracao",
  tags: ["EU Treaty Rights", "Cônjuge", "De facto partner", "Qualifying family member"],
  author: "jonatha-teixeira",
  date: "2026-08-24",
  updatedAt: "2026-08-24",
  heroImage: "/assets/og/articles/casamento-de-facto-partner-familiares-eu-treaty-rights.webp",
  heroImageAlt: "Família caminhando em bairro residencial na Irlanda",
  featured: false,
  draft: false,
  readTime: "4 min",
  showLastReviewed: true,
  sources: [
    { title: "Immigration Service Delivery — EU Treaty Rights", url: "https://www.irishimmigration.ie/coming-to-join-family-in-ireland/joining-an-eea-or-swiss-national/eu-treaty-rights/" },
    { title: "Directive 2004/38/EC", url: "https://eur-lex.europa.eu/legal-content/EN/TXT/?uri=CELEX:32004L0038" },
  ],
  content: (
    <>
      <p>{"“Familiar de europeu” não é uma categoria única."}</p>
      <ArticleCallout type="important" title="Resposta rápida">
        <p>{"O ISD diferencia qualifying family members e permitted family members. Cônjuge/civil partner e determinados descendentes ou ascendentes entram no primeiro grupo; de facto partner e alguns outros familiares podem entrar no segundo."}</p>
      </ArticleCallout>

      <h2>{"Qualifying family member"}</h2>
      <p>{"Inclui spouse/civil partner, descendentes diretos até 21 anos, descendentes 21+ dependentes e determinados ascendentes diretos dependentes. A aplicação típica é EUTR1."}</p>

      <h2>{"Permitted family member"}</h2>
      <p>{"Pode incluir de facto partner, familiar que dependia do europeu no país de origem, membro do household ou pessoa que necessite estritamente de cuidado pessoal por razões graves de saúde. A aplicação típica é EUTR1A."}</p>

      <h2>{"De facto partner não significa simplesmente namorado"}</h2>
      <p>{"O ISD avalia relação durável, vida compartilhada e intenção de continuidade. Uma categoria jurídica brasileira não deve ser automaticamente traduzida para o enquadramento migratório irlandês."}</p>

      <ArticleTable
        caption="Tabela rápida de enquadramento típico."
        columns={[
          { key: "relacao", label: "Relação" },
          { key: "categoria", label: "Categoria típica" },
          { key: "aplicacao", label: "Aplicação" },
        ]}
        rows={[
          { relacao: "Cônjuge/civil partner", categoria: "Qualifying", aplicacao: "EUTR1" },
          { relacao: "Descendente até 21", categoria: "Qualifying", aplicacao: "EUTR1" },
          { relacao: "Descendente 21+ dependente", categoria: "Qualifying", aplicacao: "EUTR1" },
          { relacao: "Ascendente dependente", categoria: "Qualifying", aplicacao: "EUTR1" },
          { relacao: "De facto partner", categoria: "Permitted", aplicacao: "EUTR1A" },
          { relacao: "Outros familiares elegíveis", categoria: "Permitted", aplicacao: "EUTR1A" },
        ]}
      />

      <h2>{"Cidadão irlandês"}</h2>
      <p>{"EU Treaty Rights normalmente tratam do cidadão EEA que se move para outro Estado participante. Em regra não se aplicam da mesma forma a irlandês vivendo na Irlanda, salvo situações específicas."}</p>

      <h2>{"Leia também"}</h2>
      <ArticleLink href="/artigos/stamp-4-eufam-guia-familiar-nao-europeu-irlanda" type="internal">Stamp 4 EUFAM: guia para o familiar não europeu na Irlanda</ArticleLink>
      <ArticleLink href="/artigos/eu-treaty-rights-cidadao-europeu-irlanda" type="internal">EU Treaty Rights: o que o cidadão europeu precisa cumprir na Irlanda</ArticleLink>
      <ArticleLink href="/artigos/documentos-stamp-4-eufam-checklist" type="internal">Documentos para o Stamp 4 EUFAM: checklist para organizar a aplicação</ArticleLink>
    </>
  ),
};

export default article;
