import { ArticleCallout, ArticleChecklist, ArticleLink } from "@/components/article";

const article = {
  slug: "national-childcare-scheme-como-funciona",
  title: "National Childcare Scheme: como funciona o subsídio para childcare",
  seoTitle: "National Childcare Scheme: como funciona o childcare na Irlanda",
  seoDescription: "Entenda o NCS, subsídios para childcare, serviços participantes e por que benefício e disponibilidade de vaga são problemas diferentes.",
  excerpt: "O NCS pode reduzir custo de childcare elegível, mas não cria vagas.",
  category: "familia",
  tags: ["National Childcare Scheme", "NCS", "Childcare", "Filhos"],
  author: "jonatha-teixeira",
  date: "2026-08-24",
  updatedAt: "2026-08-24",
  heroImage: "/assets/og/articles/national-childcare-scheme-como-funciona.webp",
  heroImageAlt: "Crianças em ambiente de childcare na Irlanda",
  featured: false,
  draft: false,
  readTime: "3 min",
  showLastReviewed: true,
  sources: [
    { title: "National Childcare Scheme — ncs.gov.ie", url: "https://www.ncs.gov.ie/" },
    { title: "Citizens Information — childcare", url: "https://www.citizensinformation.ie/en/education/pre-school-education-and-childcare/" },
    { title: "Órgão governamental responsável pelo programa", url: "https://www.gov.ie/" },
  ],
  content: (
    <>
      <ArticleCallout type="important" title="Resposta rápida">
        <p>{"O NCS oferece apoio financeiro para childcare elegível conforme as regras atuais. Receber subsídio e encontrar vaga compatível são problemas diferentes."}</p>
      </ArticleCallout>
      <p>{"Defina primeiro necessidade real: full-day, poucas horas, after-school, dias e horários."}</p>
      <p>{"Valores e critérios podem mudar; use a ferramenta oficial do NCS em vez de congelar números."}</p>

      <ArticleChecklist
        title="Ao pesquisar serviço"
        items={[
          "participação no NCS;",
          "vaga;",
          "horário;",
          "preço antes do subsídio;",
          "calendário;",
          "after-school.",
        ]}
      />

      <p>{"Childcare deve entrar na escolha do bairro e na comparação de empregos. Trabalho híbrido pode reduzir horas pagas de cuidado."}</p>

      <h2>{"Leia também"}</h2>
      <ArticleLink href="/artigos/mudar-irlanda-com-filhos-planejamento" type="internal">Mudar para a Irlanda com filhos: o que muda no planejamento</ArticleLink>
      <ArticleLink href="/artigos/escola-childcare-irlanda-rotina-trabalho" type="internal">Escola e childcare na Irlanda: como encaixar isso na rotina de trabalho</ArticleLink>
      <ArticleLink href="/artigos/como-matricular-crianca-escola-irlanda-recem-chegado" type="internal">Como matricular uma criança na escola na Irlanda sendo recém-chegado</ArticleLink>
    </>
  ),
};

export default article;
