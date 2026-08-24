export const coverLetterModels = [
  {
    id: "transferable",
    label: "Transferable Skills",
    description: "Bom para primeiro emprego, mudança de área ou vaga operacional.",
  },
  {
    id: "professional",
    label: "Professional",
    description: "Bom para vagas especializadas com experiência, formação ou portfolio.",
  },
  {
    id: "direct",
    label: "Direct Application",
    description: "Versão curta e objetiva para candidaturas digitais.",
  },
];

export function defaultCoverLetterModel(applicationType) {
  return applicationType === "professional" ? "professional" : "transferable";
}
