import { ArticleCallout, ArticleLink } from "@/components/article";

const article = {
  slug: "conta-bancaria-irlanda-recem-chegado",
  title: "Conta bancária na Irlanda para recém-chegados: o que você realmente precisa",
  seoTitle: "Conta bancária na Irlanda para recém-chegados: guia prático",
  seoDescription: "Entenda salário, IBAN/SEPA, prova de identidade/endereço e como evitar transformar a conta bancária em gargalo da mudança.",
  excerpt: "Conta bancária é infraestrutura, não necessariamente a primeira emergência do dia 1.",
  category: "trabalho",
  tags: ["Conta bancária", "Banco Irlanda", "Recém-chegado", "Salário"],
  author: "jonatha-teixeira",
  date: "2026-08-24",
  updatedAt: "2026-08-24",
  heroImage: "/assets/og/articles/conta-bancaria-irlanda-recem-chegado.webp",
  heroImageAlt: "Pessoa realizando pagamento cotidiano em estabelecimento na Irlanda",
  featured: false,
  draft: false,
  readTime: "3 min",
  showLastReviewed: true,
  sources: [
    { title: "Citizens Information — bank accounts", url: "https://www.citizensinformation.ie/en/money-and-tax/personal-finance/banking/" },
    { title: "CCPC", url: "https://www.ccpc.ie/consumers/money/banking/" },
    { title: "Central Bank of Ireland", url: "https://www.centralbank.ie/" },
    { title: "Termos oficiais da instituição escolhida", url: "" },
  ],
  content: (
    <>
      <ArticleCallout type="important" title="Resposta rápida">
        <p>{"Descubra o que empregador e vida financeira exigem. Instituições podem pedir identidade e proof of address; requisitos variam."}</p>
      </ArticleCallout>
      <p>{"Compare banco tradicional e soluções digitais por fees, IBAN, atendimento, cash services, statements e proteção regulatória."}</p>
      <p>{"Proof of address costuma ser gargalo; leia a checklist da instituição antes de iniciar."}</p>
      <p>{"Uma conta local pode simplificar serviços e documentação, mas não aceite automaticamente exigências incompatíveis com regras SEPA."}</p>
      <p>{"Statements com endereço correto podem se tornar parte útil da infraestrutura documental."}</p>

      <h2>{"Segurança"}</h2>
      <p>{"Nunca compartilhe códigos; confirme beneficiários; cuidado com phishing; depósito de aluguel exige validação independente."}</p>

      <h2>{"Leia também"}</h2>
      <ArticleLink href="/artigos/pps-number-quando-pedir-para-que-serve" type="internal">PPS Number: quando pedir, para que serve e o que o recém-chegado precisa saber</ArticleLink>
      <ArticleLink href="/artigos/comprovante-endereco-irlanda-o-que-guardar" type="internal">Comprovante de endereço na Irlanda: o que guardar desde o primeiro dia</ArticleLink>
      <ArticleLink href="/artigos/primeiro-salario-irlanda-income-tax-usc-prsi-payslip" type="internal">Primeiro salário na Irlanda: Income Tax, USC, PRSI e payslip</ArticleLink>
    </>
  ),
};

export default article;
