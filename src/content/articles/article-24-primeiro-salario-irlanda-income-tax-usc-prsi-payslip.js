import { ArticleCallout, ArticleChecklist, ArticleLink } from "@/components/article";

const article = {
  slug: "primeiro-salario-irlanda-income-tax-usc-prsi-payslip",
  title: "Primeiro salário na Irlanda: Income Tax, USC, PRSI e payslip sem complicação",
  seoTitle: "Salário na Irlanda: Income Tax, USC, PRSI e payslip",
  seoDescription: "Entenda o primeiro payslip irlandês: bruto, Income Tax, USC, PRSI, tax credits e por que planejar a família pelo líquido.",
  excerpt: "A oferta mostra o bruto; a vida é paga com o líquido. Entenda as principais deduções sem transformar isso em curso de contabilidade.",
  category: "trabalho",
  tags: ["Salário Irlanda", "Income Tax", "USC", "PRSI", "Payslip"],
  author: "jonatha-teixeira",
  date: "2026-08-24",
  updatedAt: "2026-08-24",
  heroImage: "/assets/og/articles/primeiro-salario-irlanda-income-tax-usc-prsi-payslip.webp",
  heroImageAlt: "Profissionais após dia de trabalho em cidade irlandesa",
  featured: false,
  draft: false,
  readTime: "3 min",
  showLastReviewed: true,
  sources: [
    { title: "Revenue — How your tax is calculated", url: "https://www.revenue.ie/en/jobs-and-pensions/calculating-your-income-tax/index.aspx" },
    { title: "Revenue — Starting your first job", url: "https://www.revenue.ie/en/jobs-and-pensions/starting-your-first-job/" },
    { title: "Department of Social Protection — PRSI", url: "https://www.gov.ie/en/department-of-social-protection/services/pay-related-social-insurance-prsi/" },
  ],
  content: (
    <>
      <ArticleCallout type="important" title="Resposta rápida">
        <p>{"Em emprego PAYE, podem ser descontados Income Tax, USC e PRSI. Tax credits e rate bands influenciam o Income Tax. Planeje despesas pelo net pay."}</p>
      </ArticleCallout>
      <p>{"O Revenue fornece ao empregador o RPN com as informações necessárias."}</p>

      <ArticleChecklist
        title="No payslip"
        items={[
          "earnings/gross;",
          "Income Tax/PAYE;",
          "USC;",
          "PRSI;",
          "outras deduções/benefícios quando aplicáveis;",
          "net pay.",
        ]}
      />

      <p>{"Benefícios do empregador também podem ser tributáveis conforme as regras."}</p>
      <p>{"Ao comparar vagas, inclua commute, childcare e flexibilidade: salário bruto maior não garante renda familiar disponível maior."}</p>
      <p>{"Tax bands e taxas mudam. Use as regras do ano corrente."}</p>

      <h2>{"Leia também"}</h2>
      <ArticleLink href="/artigos/trabalhar-irlanda-cidadania-europeia" type="internal">Trabalhar na Irlanda com cidadania europeia: o que muda na prática</ArticleLink>
      <ArticleLink href="/artigos/emergency-tax-irlanda-como-sair" type="internal">Emergency Tax na Irlanda: por que acontece e como sair dele</ArticleLink>
      <ArticleLink href="/artigos/quanto-dinheiro-preparar-mudar-irlanda-familia" type="internal">Quanto dinheiro preparar para mudar para a Irlanda em família?</ArticleLink>
    </>
  ),
};

export default article;
