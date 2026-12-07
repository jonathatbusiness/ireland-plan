import Link from "next/link";
import ResumeGenerator from "@/components/resume/ResumeGenerator";
import { absoluteUrl, siteConfig } from "@/config/site";

const title = "Como fazer currículo para Irlanda";
const description =
  "Veja como fazer um currículo em inglês para trabalhar na Irlanda e monte seu CV com passo a passo, Cover Letter, prompts para IA e PDF.";

export const metadata = {
  title,
  description,
  keywords: [
    "currículo Irlanda",
    "CV Irlanda",
    "currículo em inglês",
    "modelo de currículo Irlanda",
    "cover letter Irlanda",
    "trabalhar na Irlanda",
    "gerador de currículo",
  ],
  authors: [{ name: siteConfig.author }],
  creator: siteConfig.author,
  publisher: siteConfig.name,
  category: "career",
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
  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "WebApplication",
      name: "Gerador de CV e Cover Letter para a Irlanda",
      alternateName: "Gerador de currículo para Irlanda",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      inLanguage: "pt-BR",
      url: absoluteUrl("/criar-curriculo"),
      description,
      isAccessibleForFree: true,
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "EUR",
      },
      featureList: [
        "Currículo em inglês para vagas na Irlanda",
        "Cover Letter em inglês",
        "Prompts para adaptar o texto com IA",
        "Pré-visualização em formato A4",
        "Geração local e download direto do PDF",
      ],
      audience: {
        "@type": "Audience",
        audienceType: "Brasileiros planejando trabalhar na Irlanda",
      },
      about: [
        {
          "@type": "Thing",
          name: "Currículo para Irlanda",
        },
        {
          "@type": "Thing",
          name: "Cover Letter",
        },
        {
          "@type": "Thing",
          name: "Trabalho na Irlanda",
        },
      ],
      creator: {
        "@type": "Person",
        name: siteConfig.author,
      },
      provider: {
        "@type": "Organization",
        name: siteConfig.name,
        url: siteConfig.url,
      },
      mainEntityOfPage: {
        "@type": "WebPage",
        "@id": absoluteUrl("/criar-curriculo"),
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Início",
          item: absoluteUrl("/"),
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Criar currículo",
          item: absoluteUrl("/criar-curriculo"),
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: [
        {
          "@type": "Question",
          name: "O gerador envia meus dados para alguma IA?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Não. O currículo, a descrição da vaga e os dados pessoais ficam no navegador. A ferramenta apenas cria prompts para você copiar quando quiser usar uma IA externa.",
          },
        },
        {
          "@type": "Question",
          name: "Posso usar o currículo para vagas operacionais e profissionais?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Sim. O gerador adapta campos, exemplos e prompts para vagas de entrada, como Barista e Cleaner, ou para funções profissionais e especializadas.",
          },
        },
        {
          "@type": "Question",
          name: "O currículo pode ser salvo em PDF?",
          acceptedAnswer: {
            "@type": "Answer",
            text: "Sim. O CV e a Cover Letter são gerados localmente em PDF e baixados diretamente, sem abrir a janela de impressão do navegador.",
          },
        },
      ],
    },
  ];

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
