export const categories = [
  {
    id: "planejamento",
    slug: "planejamento",
    title: "Planejando a Mudança",
    description:
      "Estratégias, decisões e preparação para organizar a mudança antes mesmo de embarcar.",
    intro:
      "Antes de comprar passagem ou marcar uma data, vale entender o que realmente precisa estar no lugar. Esta seção ajuda você a transformar a vontade de mudar para a Irlanda em um plano mais claro: documentos, ordem das decisões, reserva financeira e escolhas que podem evitar pressão desnecessária nos primeiros meses.",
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
    intro:
      "A parte migratória costuma ser a que mais pesa na cabeça da família, porque uma decisão mal entendida pode afetar trabalho, rotina, prazos e sensação de segurança. Aqui você encontra guias para entender os direitos do cidadão europeu, os caminhos para o familiar não europeu e o que observar para chegar com menos dúvida e menos improviso.",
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
    intro:
      "Moradia não é só escolher uma casa bonita no mapa: ela muda custo de vida, escola, transporte, tempo de deslocamento e até a estratégia de chegada. Esta seção reúne conteúdos para ajudar você a pensar em acomodação temporária, aluguel e critérios de escolha antes que a busca por casa vire o principal estresse da mudança.",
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
    intro:
      "Trabalho e dinheiro definem o ritmo dos primeiros meses: quanto tempo a família consegue se manter, quando faz sentido buscar emprego e quais documentos entram no caminho. Aqui a ideia é organizar o lado prático da vida financeira e profissional para que a mudança não dependa só de otimismo.",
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
    intro:
      "Quando a mudança envolve filhos, cada escolha ganha outra camada: escola, childcare, rotina, adaptação, deslocamentos e rede de apoio. Esta seção ajuda você a olhar para a Irlanda como uma vida familiar completa, não apenas como um processo de imigração.",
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
    intro:
      "Escolher onde morar pode mudar completamente a experiência da família: custo de aluguel, oferta de trabalho, escolas, transporte e qualidade da rotina. Aqui você encontra comparações e critérios para sair do genérico 'Dublin ou interior' e pensar em uma cidade que faça sentido para a sua realidade.",
    seoTitle: "Melhores cidades da Irlanda para morar em família | Plano Irlanda",
    seoDescription:
      "Compare cidades da Irlanda considerando moradia, emprego, transporte, escolas, custo de vida e rotina familiar.",
  },
  {
    id: "vida-pratica",
    slug: "vida-pratica",
    title: "Vida Prática",
    description:
      "Transporte, direção, idioma, serviços e outras questões que fazem parte da rotina na Irlanda.",
    intro:
      "Depois da chegada, são os detalhes do dia a dia que mostram se a mudança está funcionando: transporte, serviços, idioma, compras, documentos e pequenos problemas práticos. Esta seção existe para ajudar você a antecipar essa rotina e reduzir o atrito dos primeiros dias na Irlanda.",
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
