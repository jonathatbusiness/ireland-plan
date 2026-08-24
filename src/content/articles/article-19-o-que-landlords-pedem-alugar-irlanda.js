import { ArticleCallout, ArticleChecklist, ArticleLink } from "@/components/article";

const article = {
  slug: "o-que-landlords-pedem-alugar-irlanda",
  title: "O que landlords e imobiliárias pedem para alugar na Irlanda?",
  seoTitle: "O que pedem para alugar casa na Irlanda? Guia do recém-chegado",
  seoDescription: "Referências, emprego, depósito e documentos: veja o que preparar para disputar aluguel na Irlanda sendo recém-chegado.",
  excerpt: "Não existe checklist universal de landlord, mas referências, capacidade de pagamento e documentação organizada aparecem com frequência.",
  category: "moradia",
  tags: ["Aluguel Irlanda", "Landlord", "Referências", "Moradia"],
  author: "jonatha-teixeira",
  date: "2026-08-24",
  updatedAt: "2026-08-24",
  heroImage: "/assets/og/articles/o-que-landlords-pedem-alugar-irlanda.webp",
  heroImageAlt: "Casal visitando imóvel para aluguel na Irlanda",
  featured: true,
  draft: false,
  readTime: "3 min",
  showLastReviewed: true,
  sources: [
    { title: "RTB — Tenant checklist", url: "https://www.rtb.ie/" },
    { title: "RTB — Landlord checklist", url: "https://www.rtb.ie/" },
    { title: "RTB — Security deposits", url: "https://www.rtb.ie/" },
  ],
  content: (
    <>
      <ArticleCallout type="important" title="Resposta rápida">
        <p>{"Prepare identificação, referências, evidência de emprego/renda e informações dos moradores, mas compartilhe dados sensíveis apenas no momento apropriado."}</p>
      </ArticleCallout>
      <p>{"O RTB reconhece reference checks como parte da prática de início de tenancy."}</p>

      <ArticleChecklist
        title="Rental pack"
        items={[
          "identificação;",
          "contrato/carta do empregador;",
          "payslips quando existirem;",
          "referência de landlord anterior;",
          "referência profissional;",
          "informações básicas dos moradores.",
        ]}
      />

      <p>{"Recém-chegados sem payslip podem compensar com contrato, carta do empregador e referências."}</p>

      <h2>{"Depósito"}</h2>
      <p>{"O RTB informa que o security deposit não pode superar um mês de aluguel. O pagamento deve ser documentado e o tenant deve receber recibo. Só pague quando estiver satisfeito com imóvel e termos."}</p>

      <h2>{"Antes de pagar"}</h2>
      <p>{"Valide landlord/agente, leia termos, mantenha registro escrito, peça recibo e fotografe o estado inicial do imóvel."}</p>

      <h2>{"Leia também"}</h2>
      <ArticleLink href="/artigos/como-conseguir-moradia-irlanda-recem-chegado" type="internal">Como conseguir moradia na Irlanda sendo recém-chegado</ArticleLink>
      <ArticleLink href="/artigos/acomodacao-temporaria-irlanda-enquanto-procura-aluguel" type="internal">Acomodação temporária na Irlanda: onde ficar enquanto procura aluguel</ArticleLink>
      <ArticleLink href="/artigos/comprovante-endereco-irlanda-o-que-guardar" type="internal">Comprovante de endereço na Irlanda: o que guardar desde o primeiro dia</ArticleLink>
      <ArticleLink href="/artigos/mudar-irlanda-com-pet-documentos-aluguel" type="internal">Mudar para a Irlanda com pet: documentos, viagem, aluguel e problemas depois</ArticleLink>
    </>
  ),
};

export default article;
