import Link from "next/link";
import ResumeGenerator from "@/components/resume/ResumeGenerator";
import { absoluteUrl, siteConfig } from "@/config/site";

const title = "Como fazer currículo para Irlanda";
const description =
  "Veja como fazer um currículo em inglês para trabalhar na Irlanda e monte seu CV com passo a passo, Cover Letter, prompts para IA e PDF.";

export const metadata = {
  title,
  description,
  alternates: {
    canonical: absoluteUrl("/criar-curriculo"),
  },
  openGraph: {
    title: `${title} | ${siteConfig.name}`,
    description,
    url: absoluteUrl("/criar-curriculo"),
    locale: siteConfig.locale,
    type: "website",
    images: [siteConfig.socialImage],
  },
  twitter: {
    card: "summary_large_image",
    title: `${title} | ${siteConfig.name}`,
    description,
    images: [siteConfig.socialImage],
  },
};

export default function CriarCurriculoPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "WebApplication",
    name: "Gerador de CV e Cover Letter para a Irlanda",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Web",
    inLanguage: "pt-BR",
    url: absoluteUrl("/criar-curriculo"),
    description,
    provider: {
      "@type": "Organization",
      name: siteConfig.name,
      url: siteConfig.url,
    },
  };

  return (
    <div className="resume-page">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <section className="resume-hero">
        <div className="mx-auto max-w-7xl px-5 py-12 lg:px-8 lg:py-16">
          <div className="max-w-4xl">
            <p className="eyebrow">Ferramenta gratuita</p>
            <h1>Como fazer currículo para Irlanda em inglês</h1>
            <p>
              Monte um CV irlandês em inglês seguindo um passo a passo pensado para quem
              quer trabalhar na Irlanda. A ferramenta ajuda a organizar suas informações,
              adaptar o texto ao tipo de vaga e preparar uma Cover Letter para copiar ou
              salvar em PDF.
            </p>
            <a className="btn-primary mt-7" href="#gerador">Começar meu currículo</a>
          </div>
          <ul className="resume-benefits" aria-label="Beneficios do gerador">
            <li>CV em inglês</li>
            <li>Vagas operacionais e profissionais</li>
            <li>Prompts para usar com qualquer IA</li>
            <li>Cover Letter</li>
            <li>Salvar em PDF</li>
          </ul>
        </div>
      </section>
      <section className="mx-auto max-w-7xl px-5 py-10 lg:px-8">
        <div className="resume-seo-intro">
          <h2>Um passo a passo para montar seu CV para Irlanda</h2>
          <p>
            Fazer um currículo para Irlanda é diferente de apenas traduzir o currículo
            brasileiro. O assistente ajuda brasileiros a montar um CV direto, em inglês e
            adaptado ao mercado irlandês, seja para vagas de entrada como Barista, Cleaner
            e Retail Assistant ou para funções profissionais. Seus dados ficam no navegador:
            o Plano Irlanda não envia seu currículo, descrição da vaga ou dados pessoais
            para uma IA. Antes de preencher, vale ler o guia completo sobre{" "}
            <Link
              href="/artigos/como-fazer-curriculo-irlanda?utm_source=criar_curriculo&utm_medium=internal_link&utm_campaign=curriculo_irlanda"
              className="font-bold text-[color:var(--orange)] hover:underline"
            >
              como fazer um currículo para a Irlanda
            </Link>
            .
          </p>
        </div>
        <ResumeGenerator />
      </section>
    </div>
  );
}
