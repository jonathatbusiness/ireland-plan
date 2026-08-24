import { ArticleCallout, ArticleChecklist, ArticleLink } from "@/components/article";

const article = {
  slug: "documentos-stamp-4-eufam-checklist",
  title: "Documentos para o Stamp 4 EUFAM: checklist para organizar a aplicação",
  seoTitle: "Documentos do Stamp 4 EUFAM: checklist EUTR1 na Irlanda",
  seoDescription: "Organize os documentos do Stamp 4 EUFAM por identidade, relação familiar, residência e Treaty Rights antes de enviar o EUTR1 na Irlanda.",
  excerpt: "Organize a aplicação em quatro blocos de prova: quem vocês são, qual é a relação, onde vivem e como o cidadão europeu exerce Treaty Rights.",
  category: "imigracao",
  tags: ["Stamp 4 EUFAM", "EUTR1", "Documentos", "EU Treaty Rights"],
  author: "jonatha-teixeira",
  date: "2026-08-24",
  updatedAt: "2026-08-24",
  heroImage: "/assets/og/articles/documentos-stamp-4-eufam-checklist.webp",
  heroImageAlt: "Casal organizando a vida familiar em uma residência na Irlanda",
  featured: true,
  draft: false,
  readTime: "4 min",
  showLastReviewed: true,
  sources: [
    { title: "Immigration Service Delivery — EU Treaty Rights", url: "https://www.irishimmigration.ie/coming-to-join-family-in-ireland/joining-an-eea-or-swiss-national/eu-treaty-rights/" },
    { title: "Immigration Service Delivery — Explanatory leaflet for EUTR1/EUTR1A", url: "https://www.irishimmigration.ie/" },
    { title: "ISD Customer Portal", url: "https://portal.irishimmigration.ie/" },
  ],
  content: (
    <>
      <p>{"Uma aplicação de EU Treaty Rights não é forte porque tem muitos arquivos. Ela é forte quando os documentos provam de maneira coerente aquilo que a aplicação precisa demonstrar."}</p>
      <ArticleCallout type="important" title="Resposta rápida">
        <p>{"Para cônjuge não europeu como qualifying family member, organize quatro blocos: identidade, relação familiar, residência na Irlanda e exercício de Treaty Rights pelo cidadão europeu. A lista exata deve ser conferida no EUTR1/Customer Portal."}</p>
      </ArticleCallout>

      <h2>{"1. Identidade"}</h2>
      <p>{"Separe passaporte do requerente, passaporte ou national identity card do cidadão EU/EEA/Swiss e demais documentos pedidos no formulário."}</p>

      <h2>{"2. Relação familiar"}</h2>
      <p>{"Prepare certidão de casamento, tradução/formalidades quando necessárias e as informações de histórico solicitadas. Não presuma que regras simplificadas para documentos emitidos no EEA se aplicam a certidões brasileiras."}</p>

      <h2>{"3. Residência na Irlanda"}</h2>
      <p>{"A aplicação é in-country e ambos devem estar vivendo na Irlanda. Guarde tenancy/accommodation, correspondências, contas e documentos oficiais aceitos pela aplicação."}</p>

      <h2>{"4. Treaty Rights"}</h2>
      <p>{"Se o europeu estiver empregado, organize contrato/carta do empregador, payslips e registros pertinentes. Self-employment, estudo ou autossuficiência exigem provas diferentes."}</p>

      <ArticleChecklist
        title="Estrutura de pastas"
        items={[
          "01-identidade",
          "02-relacao-familiar",
          "03-residencia",
          "04-treaty-rights",
          "05-historico-imigratorio",
          "06-comunicacoes-isd",
        ]}
      />

      <h2>{"Antes de enviar"}</h2>
      <p>{"Revise por pergunta: identidade está clara? relação comprovada? ambos vivem na Irlanda? Treaty Rights demonstrados? datas e endereços são consistentes? tudo que o portal pediu está anexado?"}</p>
      <p>{"Não envie arquivos irrelevantes “só para garantir”. Priorize prova relevante, legível e coerente."}</p>

      <h2>{"Leia também"}</h2>
      <ArticleLink href="/artigos/stamp-4-eufam-guia-familiar-nao-europeu-irlanda" type="internal">Stamp 4 EUFAM: guia para o familiar não europeu na Irlanda</ArticleLink>
      <ArticleLink href="/artigos/eu-treaty-rights-cidadao-europeu-irlanda" type="internal">EU Treaty Rights: o que o cidadão europeu precisa cumprir na Irlanda</ArticleLink>
      <ArticleLink href="/artigos/quanto-tempo-demora-stamp-4-eufam-etapas" type="internal">Quanto tempo demora o Stamp 4 EUFAM?</ArticleLink>
      <ArticleLink href="/artigos/comprovante-endereco-irlanda-o-que-guardar" type="internal">Comprovante de endereço na Irlanda: o que guardar desde o primeiro dia</ArticleLink>
    </>
  ),
};

export default article;
