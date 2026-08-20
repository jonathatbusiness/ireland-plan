export const categories = [
  {
    id: "planejamento",
    slug: "planejamento",
    title: "Planejando a Mudança",
    description:
      "Estratégias, decisões e preparação para organizar a mudança antes mesmo de embarcar.",
    seoTitle: "Planejar mudança para Irlanda | Plano Irlanda",
    seoDescription:
      "Guias para planejar uma mudança para a Irlanda: documentos, reserva financeira, estratégia de chegada e organização familiar.",
  },
  {
    id: "imigracao",
    slug: "imigracao",
    title: "Imigração & Residência",
    description:
      "Direitos do cidadão europeu e caminhos de residência para familiares não europeus na Irlanda.",
    seoTitle: "Imigração para Irlanda com cidadania europeia | Plano Irlanda",
    seoDescription:
      "Entenda residência na Irlanda para cidadãos europeus e familiares não europeus, documentação, direitos e principais etapas do processo.",
  },
  {
    id: "moradia",
    slug: "moradia",
    title: "Moradia",
    description:
      "Acomodação temporária, aluguel e os desafios de encontrar um lugar para viver na Irlanda.",
    seoTitle: "Moradia e aluguel na Irlanda | Plano Irlanda",
    seoDescription:
      "Informações práticas sobre acomodação, aluguel e os desafios de encontrar moradia na Irlanda como recém-chegado.",
  },
  {
    id: "trabalho",
    slug: "trabalho",
    title: "Trabalho & Finanças",
    description:
      "Emprego, documentação profissional, impostos, bancos e organização financeira depois da mudança.",
    seoTitle: "Trabalho e vida financeira na Irlanda | Plano Irlanda",
    seoDescription:
      "Guias sobre emprego na Irlanda, PPSN, impostos, bancos e organização financeira para quem está começando uma nova vida no país.",
  },
  {
    id: "familia",
    slug: "familia",
    title: "Família & Crianças",
    description:
      "Escola, childcare e as decisões que mudam quando a imigração envolve toda a família.",
    seoTitle: "Morar na Irlanda com filhos | Plano Irlanda",
    seoDescription:
      "Informações sobre mudança para a Irlanda com crianças, escolas, childcare, moradia e organização da rotina familiar.",
  },
  {
    id: "cidades",
    slug: "onde-morar",
    title: "Onde Morar",
    description:
      "Comparações práticas entre cidades irlandesas para ajudar na escolha de onde construir a nova vida.",
    seoTitle: "Melhores cidades da Irlanda para morar em família | Plano Irlanda",
    seoDescription:
      "Compare cidades da Irlanda considerando moradia, emprego, transporte, escolas, custo de vida e rotina familiar.",
  },
  {
    id: "vida-pratica",
    slug: "vida-pratica",
    title: "Vida Pratica",
    description:
      "Transporte, direção, idioma, serviços e outras questões que fazem parte da rotina na Irlanda.",
    seoTitle: "Vida na Irlanda: transporte, serviços e rotina | Plano Irlanda",
    seoDescription:
      "Guias práticos sobre transporte, direção, idioma, serviços e outras questões do dia a dia para quem vai morar na Irlanda.",
  },
];

export function getCategoryById(id) {
  return categories.find((category) => category.id === id);
}

export function getCategoryBySlug(slug) {
  return categories.find((category) => category.slug === slug);
}
