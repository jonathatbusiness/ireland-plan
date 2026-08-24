import { ArticleCallout, ArticleLink, ArticleSteps } from "@/components/article";

const article = {
  slug: "quanto-tempo-demora-stamp-4-eufam-etapas",
  title: "Quanto tempo demora o Stamp 4 EUFAM? Etapas, espera e o que acontece durante o processo",
  seoTitle: "Quanto tempo demora o Stamp 4 EUFAM na Irlanda?",
  seoDescription: "O ISD informa prazo de até seis meses para decisão de EU Treaty Rights. Entenda etapas, pedidos adicionais, temporary permission e aprovação.",
  excerpt: "“Até seis meses” é o horizonte oficial informado pelo ISD, mas o planejamento precisa considerar o que acontece antes, durante e depois.",
  category: "imigracao",
  tags: ["Stamp 4 EUFAM", "Prazo", "EUTR1", "Residence Card"],
  author: "jonatha-teixeira",
  date: "2026-08-24",
  updatedAt: "2026-08-24",
  heroImage: "/assets/og/articles/quanto-tempo-demora-stamp-4-eufam-etapas.webp",
  heroImageAlt: "Casal vivendo a rotina na Irlanda durante período de adaptação",
  featured: false,
  draft: false,
  readTime: "3 min",
  showLastReviewed: true,
  sources: [
    { title: "Immigration Service Delivery — EU Treaty Rights", url: "https://www.irishimmigration.ie/coming-to-join-family-in-ireland/joining-an-eea-or-swiss-national/eu-treaty-rights/" },
    { title: "ISD Customer Portal", url: "https://portal.irishimmigration.ie/" },
  ],
  content: (
    <>
      <p>{"O ISD informa atualmente que pode levar até seis meses para receber uma decisão."}</p>
      <ArticleCallout type="important" title="Resposta rápida">
        <p>{"Use seis meses como horizonte conservador, mas não como promessa de duração exata."}</p>
      </ArticleCallout>

      <h2>{"Timeline"}</h2>
      <ArticleSteps items={[
        { title: "Preparar residência, Treaty Rights e documentos." },
        { title: "Enviar EUTR1/EUTR1A pelo Customer Portal." },
        { title: "Acompanhar análise e pedidos adicionais." },
        { title: "Receber eventual temporary permission quando aplicável." },
        { title: "Receber decisão." },
        { title: "Se aprovado, registrar a permissão." },
      ]} />

      <p>{"Aplicações postais continuam possíveis conforme orientação do ISD, mas a página alerta para provável processamento mais longo e menos recursos de acompanhamento."}</p>

      <h2>{"Durante a espera"}</h2>
      <p>{"Mantenha payslips, provas de endereço e documentação atualizados; acompanhe o portal e responda rapidamente."}</p>

      <h2>{"Viagens"}</h2>
      <p>{"O ISD informa que viagens curtas não afetam a aplicação; períodos prolongados devem ser comunicados conforme orientação atual."}</p>

      <h2>{"Leia também"}</h2>
      <ArticleLink href="/artigos/stamp-4-eufam-guia-familiar-nao-europeu-irlanda" type="internal">Stamp 4 EUFAM: guia para o familiar não europeu na Irlanda</ArticleLink>
      <ArticleLink href="/artigos/conjuge-nao-europeu-trabalhar-enquanto-aguarda-stamp-4-eufam" type="internal">O cônjuge não europeu pode trabalhar enquanto aguarda o Stamp 4 EUFAM?</ArticleLink>
      <ArticleLink href="/artigos/depois-aprovacao-stamp-4-eufam-registro-irp" type="internal">Depois da aprovação do Stamp 4 EUFAM: registro, IRP e próximos passos</ArticleLink>
    </>
  ),
};

export default article;
