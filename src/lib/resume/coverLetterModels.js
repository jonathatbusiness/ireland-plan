export const coverLetterModels = [
  {
    id: "standard",
    label: "Standard",
    description: "Uso geral: equilibra experiência, habilidades e interesse pela vaga.",
  },
  {
    id: "professional",
    label: "Professional",
    description: "Melhor para vagas qualificadas, com foco em experiência, especialização e impacto.",
  },
  {
    id: "transferable",
    label: "Transferable Skills",
    description: "Melhor para entry-level, primeiro emprego na Irlanda ou mudança de área.",
  },
];

export function defaultCoverLetterModel(applicationType) {
  return applicationType === "professional" ? "professional" : "transferable";
}
