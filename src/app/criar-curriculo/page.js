import ResumeGenerator from "@/components/resume/ResumeGenerator";
import { absoluteUrl, siteConfig } from "@/config/site";

const title = "Criar currículo para trabalhar na Irlanda";
const description =
  "Crie um CV em inglês adaptado ao mercado irlandês, com ajuda passo a passo, prompts para IA, Cover Letter e exportação em PDF.";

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
            <h1>Crie seu currículo para trabalhar na Irlanda</h1>
            <p>
              Monte um CV em inglês seguindo um formato simples e adaptado ao tipo de vaga.
              A interface fica em português e, no final, você também recebe uma Cover Letter
              pronta para copiar ou salvar em PDF.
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
          <h2>Um assistente guiado para sua candidatura</h2>
          <p>
            O gerador ajuda brasileiros a montar um currículo em inglês para o mercado
            irlandês, seja para vagas de entrada como Barista, Cleaner e Retail Assistant
            ou para funções profissionais e especializadas. Seus dados ficam no seu
            navegador: o Plano Irlanda não envia seu currículo, descrição da vaga ou
            dados pessoais para uma IA.
          </p>
        </div>
        <ResumeGenerator />
      </section>
    </div>
  );
}
