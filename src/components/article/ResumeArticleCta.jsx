import Link from "next/link";

const relatedSlugs = new Set([
  "trabalhar-irlanda-cidadania-europeia",
  "como-procurar-emprego-irlanda-estando-brasil",
  "chegando-irlanda-cidadao-europeu-conjuge-nao-europeu",
  "primeiros-dias-irlanda-o-que-resolver-primeiro",
  "primeiro-salario-irlanda-income-tax-usc-prsi-payslip",
]);

export function shouldShowResumeCta(article) {
  if (article.hideAutoResumeCta) {
    return false;
  }

  return relatedSlugs.has(article.slug) || article.category === "trabalho";
}

export default function ResumeArticleCta() {
  return (
    <aside className="resume-article-cta">
      <div>
        <strong>Vai se candidatar a uma vaga na Irlanda?</strong>
        <p>Grátis: monte um CV em inglês e uma Cover Letter adaptados ao tipo de vaga.</p>
      </div>
      <Link href="/criar-curriculo" className="btn-primary">
        Criar currículo grátis
      </Link>
    </aside>
  );
}
