import Reveal from "@/components/ui/Reveal";
import { absoluteUrl, siteConfig } from "@/config/site";

export const metadata = {
  title: "Sobre o Plano Irlanda | Guia de mudança familiar para a Irlanda",
  description:
    "Conheça o Plano Irlanda, um projeto criado para organizar informações, experiências e fontes úteis para famílias planejando morar na Irlanda.",
  alternates: {
    canonical: absoluteUrl("/sobre"),
  },
};

const sections = [
  {
    title: "Um plano real transformado em guia",
    paragraphs: [
      "O projeto começou como uma forma de organizar um plano real de mudança familiar para a Irlanda. Com o tempo, ficou claro que muitas das dúvidas, decisões e dificuldades encontradas nesse processo também poderiam ajudar outras pessoas vivendo uma situação semelhante.",
      "Em vez de guardar essas pesquisas em anotações dispersas, o Plano Irlanda reúne o conteúdo em uma estrutura que pode continuar crescendo e sendo atualizada.",
    ],
  },
  {
    title: "Para quem é o Plano Irlanda",
    paragraphs: [
      "O foco principal são famílias em que um dos integrantes possui cidadania de um país da União Europeia e outros familiares não são cidadãos europeus.",
      "Isso cria uma realidade diferente daquela vivida por turistas, intercambistas ou pessoas que dependem de um visto de trabalho tradicional. Ao mesmo tempo, possuir cidadania europeia não elimina desafios como encontrar moradia, conseguir emprego, organizar documentos, escolher uma cidade ou adaptar a rotina da família.",
    ],
  },
  {
    title: "De onde vêm as informações",
    paragraphs: [
      "O Plano Irlanda combina diferentes tipos de fonte. Sempre que possível, regras e procedimentos são confrontados com informações oficiais. Relatos de pessoas que vivem ou viveram o processo ajudam a entender como essas regras aparecem na prática, enquanto pesquisas complementares permitem comparar alternativas e tomar decisões com mais contexto.",
      "Experiência pessoal e informação oficial não são tratadas como a mesma coisa. Nos artigos, a intenção é deixar claro quando uma informação representa uma regra, um relato ou uma análise prática.",
    ],
  },
  {
    title: "Um guia que continua mudando",
    paragraphs: [
      "Imigração, mercado de trabalho, custos, serviços e procedimentos mudam. Por isso, este website não foi pensado como um manual fechado.",
      "Os conteúdos podem ser revisados, ampliados ou substituídos conforme novas informações surgem. Sempre que relevante, os artigos devem informar quando foram revisados e quais fontes foram utilizadas.",
    ],
  },
  {
    title: "Quem organiza o projeto",
    paragraphs: ["O Plano Irlanda é organizado por Jonatha Teixeira."],
  },
];

export default function AboutPage() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "AboutPage",
    name: metadata.title,
    description: metadata.description,
    inLanguage: siteConfig.language,
    ...(siteConfig.url ? { url: absoluteUrl("/sobre") } : {}),
  };

  return (
    <div className="mx-auto max-w-4xl px-5 py-14 lg:px-8">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Reveal variant="up">
        <p className="eyebrow">Sobre</p>
        <h1 className="mt-3 font-serif text-5xl font-bold leading-tight text-[color:var(--green-900)]">
          Sobre o Plano Irlanda
        </h1>
        <p className="mt-6 text-xl leading-9 text-[color:var(--text)]">
          O Plano Irlanda nasceu da necessidade de transformar uma grande quantidade de informações sobre imigração, trabalho, moradia e vida na Irlanda em algo mais fácil de consultar, comparar e atualizar.
        </p>
      </Reveal>
      <div className="mt-12 space-y-12">
        {sections.map((section, index) => (
          <Reveal as="section" key={section.title} delay={index * 70} variant="up">
            <h2 className="section-title">{section.title}</h2>
            <div className="mt-4 space-y-4 text-lg leading-8 text-[color:var(--text)]">
              {section.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </Reveal>
        ))}
      </div>
    </div>
  );
}
