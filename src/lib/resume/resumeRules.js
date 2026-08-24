export const TOTAL_STEPS = 9;

export const workAuthorisationOptions = [
  {
    value: "",
    label: "Prefiro não informar no CV",
    output: "",
  },
  {
    value: "eu",
    label: "Cidadão da União Europeia/EEE/Suíça",
    output: "EU/EEA citizen - eligible to work in Ireland without an employment permit.",
  },
  {
    value: "valid_permission",
    label: "Tenho permissão válida para trabalhar na Irlanda",
    output: "Eligible to work in Ireland.",
  },
  {
    value: "sponsorship",
    label: "Preciso de employment permit/sponsorship",
    output: "Requires employment permit sponsorship.",
  },
];

export const sectionHelp = {
  application: {
    entry:
      "Escolha entrada para vagas operacionais, atendimento, limpeza, cozinha, varejo e primeiro emprego. O gerador vai priorizar habilidades transferíveis e um CV compacto.",
    professional:
      "Escolha professional para vagas que valorizam formação, portfolio, certificações, ferramentas e histórico especializado.",
  },
  personal: {
    entry:
      "Use apenas dados reais. Telefone, e-mail e uma localização honesta são mais importantes que redes sociais para muitas vagas de entrada.",
    professional:
      "Inclua LinkedIn e portfolio quando eles estiverem atualizados e ajudarem o recrutador a avaliar seu perfil.",
  },
  profile: {
    entry:
      "Escreva um resumo curto, direto e relevante para a vaga. Foque disponibilidade, confiabilidade, atendimento, organização e rotina operacional quando isso for verdadeiro.",
    professional:
      "Mostre o tipo de problema que você resolve, sua área de especialidade e as competências mais relevantes para a vaga. Evite frases genéricas.",
  },
  skills: {
    entry:
      "Priorize habilidades úteis para a função: customer service, teamwork, cleaning, cash handling, food preparation, safety, time management e outras que você realmente possui.",
    professional:
      "Priorize competências técnicas e profissionais que aparecem na vaga ou ajudam o recrutador a entender rapidamente seu perfil.",
  },
  experience: {
    entry:
      "Não esconda experiência de outra área. Reescreva responsabilidades antigas pelo que elas transferem para a vaga atual.",
    professional:
      "Dê mais espaço às experiências que comprovam sua capacidade para a função desejada. Experiências antigas ou pouco relacionadas podem ser resumidas.",
  },
  education: {
    entry:
      "Inclua formação quando ela fortalece a candidatura. Cursos práticos e certificados podem ter mais peso para vagas operacionais.",
    professional:
      "Inclua formação relevante, especializações e cursos que ajudem a comprovar sua trajetória profissional.",
  },
  certifications: {
    entry:
      "Certificados práticos como Manual Handling, HACCP, First Aid ou treinamentos de segurança podem ajudar bastante quando forem reais.",
    professional:
      "Inclua certificações reconhecidas, cursos de ferramentas e treinamentos relacionados à vaga.",
  },
  additional: {
    entry:
      "Use apenas informações adicionais que ajudem a candidatura, como disponibilidade, idiomas, trabalho voluntário ou carteira de motorista.",
    professional:
      "Inclua idiomas, disponibilidade, autorização de trabalho, publicações, projetos ou interesses somente quando forem relevantes.",
  },
  review: {
    entry:
      "Antes de salvar, revise se o CV está curto, claro e adaptado à vaga. O documento final fica em inglês.",
    professional:
      "Antes de salvar, confira se profile, skills e experiências conversam com a vaga e não listam informações sem relação.",
  },
};

export function getWorkAuthorisationOutput(value) {
  return workAuthorisationOptions.find((item) => item.value === value)?.output || "";
}
