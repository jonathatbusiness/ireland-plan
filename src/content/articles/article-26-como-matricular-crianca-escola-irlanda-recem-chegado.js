import { ArticleCallout, ArticleChecklist, ArticleLink } from "@/components/article";

const article = {
  slug: "como-matricular-crianca-escola-irlanda-recem-chegado",
  title: "Como matricular uma criança na escola na Irlanda sendo recém-chegado",
  seoTitle: "Como matricular criança na escola na Irlanda sendo recém-chegado",
  seoDescription: "Como pesquisar escolas, admissions policy, vagas e documentos para matricular criança depois de mudar para a Irlanda.",
  excerpt: "Matrícula precisa fazer parte da pesquisa de bairro e da rotina de trabalho, não ser descoberta depois do aluguel.",
  category: "familia",
  tags: ["Escola Irlanda", "Matrícula", "Filhos", "Educação"],
  author: "jonatha-teixeira",
  date: "2026-08-24",
  updatedAt: "2026-08-24",
  heroImage: "/assets/og/articles/como-matricular-crianca-escola-irlanda-recem-chegado.webp",
  heroImageAlt: "Criança chegando a escola na Irlanda com responsável",
  featured: true,
  draft: false,
  readTime: "3 min",
  showLastReviewed: true,
  sources: [
    { title: "Department of Education", url: "https://www.gov.ie/en/organisation/department-of-education/" },
    { title: "Citizens Information", url: "https://www.citizensinformation.ie/en/education/" },
    { title: "Admissions policy da escola escolhida", url: "" },
  ],
  content: (
    <>
      <ArticleCallout type="important" title="Resposta rápida">
        <p>{"Pesquise várias escolas na área, leia a admissions policy e contate cada instituição para disponibilidade e procedimento."}</p>
      </ArticleCallout>
      <p>{"Não existe uma matrícula nacional única para todas as escolas."}</p>
      <p>{"Antes de fechar casa, monte shortlist com escola, distância, transporte, horário, admissions policy e contato."}</p>

      <ArticleChecklist
        title="Documentos e critérios"
        items={[
          "identificação;",
          "certidão;",
          "documentação escolar anterior;",
          "endereço;",
          "demais documentos pedidos pela escola;",
          "ethos/patronage;",
          "idioma;",
          "coeducational/single-sex;",
          "serviços.",
        ]}
      />

      <p>{"Se não houver vaga, amplie a busca. Não assine uma casa dependendo de uma única escola."}</p>

      <h2>{"Leia também"}</h2>
      <ArticleLink href="/artigos/mudar-irlanda-com-filhos-planejamento" type="internal">Mudar para a Irlanda com filhos: o que muda no planejamento</ArticleLink>
      <ArticleLink href="/artigos/escola-childcare-irlanda-rotina-trabalho" type="internal">Escola e childcare na Irlanda: como encaixar isso na rotina de trabalho</ArticleLink>
      <ArticleLink href="/artigos/national-childcare-scheme-como-funciona" type="internal">National Childcare Scheme: como funciona o subsídio para childcare</ArticleLink>
      <ArticleLink href="/artigos/5-cidades-irlanda-familia-cidadao-europeu" type="internal">As 5 cidades da Irlanda que mais fazem sentido para uma família nesse perfil</ArticleLink>
    </>
  ),
};

export default article;
