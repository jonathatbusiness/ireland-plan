import { ArticleCallout, ArticleLink, ArticleSteps } from "@/components/article";

const article = {
  slug: "emergency-tax-irlanda-como-sair",
  title: "Emergency Tax na Irlanda: por que acontece e como sair dele",
  seoTitle: "Emergency Tax na Irlanda: por que acontece e como resolver",
  seoDescription: "Entenda por que o Revenue aplica Emergency Tax, como PPSN e registro do primeiro emprego liberam o RPN e como regularizar.",
  excerpt: "Emergency Tax não é imposto para estrangeiros: é tributação provisória quando o empregador não consegue obter seu RPN.",
  category: "trabalho",
  tags: ["Emergency Tax", "Revenue", "PPSN", "Primeiro emprego"],
  author: "jonatha-teixeira",
  date: "2026-08-24",
  updatedAt: "2026-08-24",
  heroImage: "/assets/og/articles/emergency-tax-irlanda-como-sair.webp",
  heroImageAlt: "Profissional em seu primeiro emprego na Irlanda",
  featured: false,
  draft: false,
  readTime: "3 min",
  showLastReviewed: true,
  sources: [
    { title: "Revenue — Emergency Tax", url: "https://www.revenue.ie/en/jobs-and-pensions/emergency-tax/index.aspx" },
    { title: "Revenue — How to stop paying Emergency Tax", url: "https://www.revenue.ie/en/jobs-and-pensions/emergency-tax/how-to-stop-paying-emergency-tax.aspx" },
    { title: "Revenue — Starting your first job", url: "https://www.revenue.ie/en/jobs-and-pensions/starting-your-first-job/" },
  ],
  content: (
    <>
      <ArticleCallout type="important" title="Resposta rápida">
        <p>{"Emergency Tax pode ser aplicado quando o empregador não possui seu PPSN ou não consegue obter um RPN. No primeiro emprego no Estado, obtenha PPSN, crie myAccount e registre o emprego rapidamente."}</p>
      </ArticleCallout>
      <p>{"Não é multa nem imposto de imigração."}</p>

      <h2>{"Como resolver"}</h2>
      <ArticleSteps items={[
        { title: "solicitar PPSN se necessário;" },
        { title: "entregar PPSN ao empregador;" },
        { title: "criar/acessar myAccount;" },
        { title: "registrar o primeiro emprego;" },
        { title: "permitir que o empregador obtenha o RPN." },
      ]} />

      <p>{"O Revenue informa que, quando um cumulative RPN fica disponível, valores de Income Tax/USC pagos em excesso podem ser reembolsados pelo payroll quando apropriado."}</p>
      <p>{"Emergency Tax e Week 1 basis não são a mesma coisa."}</p>

      <h2>{"Leia também"}</h2>
      <ArticleLink href="/artigos/trabalhar-irlanda-cidadania-europeia" type="internal">Trabalhar na Irlanda com cidadania europeia: o que muda na prática</ArticleLink>
      <ArticleLink href="/artigos/pps-number-quando-pedir-para-que-serve" type="internal">PPS Number: quando pedir, para que serve e o que o recém-chegado precisa saber</ArticleLink>
      <ArticleLink href="/artigos/primeiro-salario-irlanda-income-tax-usc-prsi-payslip" type="internal">Primeiro salário na Irlanda: Income Tax, USC, PRSI e payslip</ArticleLink>
    </>
  ),
};

export default article;
