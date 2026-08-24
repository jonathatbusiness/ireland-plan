import { ArticleCallout, ArticleLink, ArticleTable } from "@/components/article";

const article = {
  slug: "acomodacao-temporaria-irlanda-enquanto-procura-aluguel",
  title: "Acomodação temporária na Irlanda: onde ficar enquanto procura aluguel",
  seoTitle: "Acomodação temporária na Irlanda enquanto procura aluguel",
  seoDescription: "Quanto tempo reservar e o que avaliar em hotel, aparthotel, quarto ou short-term rental enquanto procura casa definitiva na Irlanda.",
  excerpt: "A acomodação temporária compra tempo para visitar imóveis sem aceitar a primeira opção ruim por desespero.",
  category: "moradia",
  tags: ["Acomodação temporária", "Aluguel Irlanda", "Recém-chegado"],
  author: "jonatha-teixeira",
  date: "2026-08-24",
  updatedAt: "2026-08-24",
  heroImage: "/assets/og/articles/acomodacao-temporaria-irlanda-enquanto-procura-aluguel.webp",
  heroImageAlt: "Família chegando a acomodação temporária em bairro irlandês",
  featured: false,
  draft: false,
  readTime: "3 min",
  showLastReviewed: true,
  sources: [
    { title: "Residential Tenancies Board", url: "https://www.rtb.ie/" },
    { title: "Transport for Ireland", url: "https://www.transportforireland.ie/" },
  ],
  content: (
    <>
      <ArticleCallout type="important" title="Resposta rápida">
        <p>{"Reserve tempo suficiente para visitar imóveis e mantenha orçamento para extensão. Não construa o plano supondo que encontrará casa em poucos dias."}</p>
      </ArticleCallout>
      <p>{"Priorize endereço funcional, transporte, internet, segurança, possibilidade de cozinhar e flexibilidade."}</p>

      <ArticleTable
        caption="Opções comuns de acomodação temporária."
        columns={[
          { key: "opcao", label: "Opção" },
          { key: "uso", label: "Quando faz sentido" },
        ]}
        rows={[
          { opcao: "Hotel", uso: "Simples, mas caro no longo prazo." },
          { opcao: "Aparthotel", uso: "Melhor estrutura doméstica." },
          { opcao: "Short-term rental", uso: "Flexível, exige validação." },
          { opcao: "Quarto/house share", uso: "Ótimo para quem chega primeiro." },
          { opcao: "Conhecidos", uso: "Reduz custo, mas combine prazo." },
        ]}
      />

      <p>{"A localização temporária não precisa ser a definitiva. Use o período para testar commute, bairros, supermercado e transporte."}</p>
      <p>{"Para família com criança, cozinha, lavanderia, privacidade e previsibilidade valem dinheiro."}</p>
      <p>{"Defina rotina de busca e um limite financeiro para extensão."}</p>

      <h2>{"Leia também"}</h2>
      <ArticleLink href="/artigos/como-conseguir-moradia-irlanda-recem-chegado" type="internal">Como conseguir moradia na Irlanda sendo recém-chegado</ArticleLink>
      <ArticleLink href="/artigos/o-que-landlords-pedem-alugar-irlanda" type="internal">O que landlords e imobiliárias pedem para alugar na Irlanda?</ArticleLink>
      <ArticleLink href="/artigos/comprovante-endereco-irlanda-o-que-guardar" type="internal">Comprovante de endereço na Irlanda: o que guardar desde o primeiro dia</ArticleLink>
      <ArticleLink href="/artigos/primeiros-dias-irlanda-o-que-resolver-primeiro" type="internal">Primeiros dias na Irlanda: o que resolver primeiro</ArticleLink>
    </>
  ),
};

export default article;
