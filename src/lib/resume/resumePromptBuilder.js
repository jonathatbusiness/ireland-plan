const applicationGuidance = {
  entry:
    "For entry-level or operational roles, prioritise transferable skills, reliability, availability, customer service, teamwork, following procedures, cleaning/organisation, safety and fast-paced routines. Keep the wording compact and practical. Avoid overemphasising unrelated specialist background.",
  professional:
    "For professional or specialised roles, prioritise relevant expertise, tools, processes, scope, ownership, stakeholders, outcomes and technical skills. Give more weight to experience, education, certifications, LinkedIn or portfolio only when they are relevant and provided.",
};

function context(data) {
  const applicationType = data.applicationType || "entry";

  return [
    "You are helping me prepare a CV and Cover Letter for the Irish job market.",
    `Target role: ${data.targetRole || "Not provided"}`,
    `Target company: ${data.targetCompany || "Not provided"}`,
    `Application type: ${applicationType}`,
    `Application guidance: ${applicationGuidance[applicationType] || applicationGuidance.entry}`,
    data.jobDescription ? `Job description:\n${data.jobDescription}` : "Job description: Not provided",
    "My notes may be written in Portuguese or English.",
    "Translate Portuguese content into natural English when needed.",
    "Use only facts provided by me.",
    "Do not invent achievements, experience, qualifications, companies, dates or numbers.",
    "Quantify results only when I have supplied real numbers. Never invent percentages, revenue, volumes, team sizes or performance metrics.",
  ].join("\n");
}

export function buildProfilePrompt(data) {
  return `${context(data)}\n\nRewrite the notes below as a concise PROFESSIONAL PROFILE in natural English for an Irish CV. Keep it short, relevant to the target role and free from generic cliches.\n\nMy notes:\n${data.profile || "[paste my notes here]"}`;
}

export function buildExperiencePrompt(data, experience) {
  return `${context(data)}\n\nRewrite the experience below as concise CV bullet points in English. Use action verbs, focus on responsibilities and real outcomes, and adapt the emphasis to the target role. Use keywords only when they are true.\n\nExperience:\nJob title: ${experience.jobTitle || "Not provided"}\nCompany: ${experience.company || "Not provided"}\nLocation: ${experience.location || "Not provided"}\nCompany context: ${experience.companyContext || "Not provided"}\nMy notes:\n${(experience.bullets || []).join("\n") || "[paste my notes here]"}`;
}

export function buildCoverLetterPrompt(data, coverLetterText) {
  return `${context(data)}\n\nImprove the cover letter below for the Irish job market. Keep it professional, natural and concise. Make it relevant to the target role and company if provided. Do not add facts I did not provide.\n\nCover letter draft:\n${coverLetterText}`;
}
