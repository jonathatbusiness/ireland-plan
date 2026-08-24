import { ArticleCallout, ArticleChecklist, ArticleLink } from "@/components/article";

const article = {
  slug: "comprovante-endereco-irlanda-o-que-guardar",
  title: "Comprovante de endereço na Irlanda: o que guardar desde o primeiro dia",
  seoTitle: "Comprovante de endereço na Irlanda: documentos que guardar",
  seoDescription: "Tenancy agreement, utility bill, bank statement e correspondência oficial: veja por que construir proof of address desde a chegada.",
  excerpt: "O endereço aparece repetidamente na instalação do recém-chegado, mas cada órgão possui sua própria lista de provas aceitas.",
  category: "moradia",
  tags: ["Comprovante de endereço", "PPSN", "Moradia", "Documentos Irlanda"],
  author: "jonatha-teixeira",
  date: "2026-08-24",
  updatedAt: "2026-08-24",
  heroImage: "/assets/og/articles/comprovante-endereco-irlanda-o-que-guardar.webp",
  heroImageAlt: "Morador recebendo correspondência em residência na Irlanda",
  featured: false,
  draft: false,
  readTime: "3 min",
  showLastReviewed: true,
  sources: [
    { title: "Department of Social Protection — Get a PPS Number", url: "https://www.gov.ie/en/department-of-social-protection/services/get-a-personal-public-service-pps-number/" },
    { title: "Immigration Service Delivery — EU Treaty Rights", url: "https://www.irishimmigration.ie/coming-to-join-family-in-ireland/joining-an-eea-or-swiss-national/eu-treaty-rights/" },
  ],
  content: (
    <>
      <ArticleCallout type="important" title="Resposta rápida">
        <p>{"Não existe lista universal de proof of address. Guarde documentos que liguem claramente seu nome, endereço e emissor/data confiáveis e confira o requisito de cada processo."}</p>
      </ArticleCallout>
      <p>{"Para PPSN, o DSP cita exemplos como utility bill, documento oficial, financial statement e lease/tenancy agreement, além de alternativa específica para quem mora com amigos/parentes."}</p>

      <ArticleChecklist
        title="O que organizar"
        items={[
          "PDFs originais;",
          "nome e endereço consistentes;",
          "tenancy e accommodation;",
          "utilities;",
          "correspondência governamental;",
          "bank statements.",
        ]}
      />

      <p>{"Um documento aceito pelo PPSN não é automaticamente aceito por banco ou imigração."}</p>

      <h2>{"Leia também"}</h2>
      <ArticleLink href="/artigos/como-conseguir-moradia-irlanda-recem-chegado" type="internal">Como conseguir moradia na Irlanda sendo recém-chegado</ArticleLink>
      <ArticleLink href="/artigos/pps-number-quando-pedir-para-que-serve" type="internal">PPS Number: quando pedir, para que serve e o que o recém-chegado precisa saber</ArticleLink>
      <ArticleLink href="/artigos/documentos-stamp-4-eufam-checklist" type="internal">Documentos para o Stamp 4 EUFAM: checklist para organizar a aplicação</ArticleLink>
      <ArticleLink href="/artigos/o-que-landlords-pedem-alugar-irlanda" type="internal">O que landlords e imobiliárias pedem para alugar na Irlanda?</ArticleLink>
    </>
  ),
};

export default article;
