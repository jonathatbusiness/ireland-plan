import { escapeHtml, escapeMultiline } from "./resumeSanitization";

export function buildCoverLetterText(data, model = "transferable") {
  const rolePhrase = data.targetRole ? `the ${data.targetRole} position` : "the advertised position";
  const company = data.targetCompany ? ` at ${data.targetCompany}` : "";
  const name = data.personal?.fullName || "";
  const profile = data.profile || "";
  const skills = (data.skills || []).filter(Boolean).slice(0, 5).join(", ");
  const firstExperience = (data.experiences || []).find((item) => item.jobTitle || item.company);
  const experienceLine = firstExperience
    ? `My background includes experience as ${firstExperience.jobTitle || "a professional"}${firstExperience.company ? ` with ${firstExperience.company}` : ""}.`
    : "I am ready to bring a reliable, organised and practical approach to the role.";

  const opener = `Dear Hiring Manager,\n\nI am applying for ${rolePhrase}${company}.`;

  if (model === "professional") {
    return `${opener} I am interested in this opportunity because it aligns with my professional experience, skills and career focus.\n\n${profile || experienceLine} ${skills ? `My relevant skills include ${skills}.` : ""}\n\nI aim to bring clear communication, ownership and practical problem-solving to the role, while adapting my experience to the needs of the team and organisation.\n\nThank you for considering my application. I would welcome the opportunity to discuss my fit for the position.\n\nKind regards,\n${name}`.trim();
  }

  if (model === "transferable") {
    return `${opener} I am keen to contribute to the team and bring a reliable, practical and customer-focused approach to the role.\n\n${experienceLine} ${skills ? `Relevant transferable skills include ${skills}.` : ""}\n\nI understand the importance of punctuality, teamwork, following procedures and maintaining a high standard of work in a busy environment.\n\nThank you for considering my application. I would welcome the opportunity to discuss the role further.\n\nKind regards,\n${name}`.trim();
  }

  return `${opener} I believe my background, skills and interest in the position provide a solid match for the role.\n\n${profile || experienceLine} ${skills ? `Relevant strengths include ${skills}.` : ""}\n\nI would bring a dependable, collaborative approach and a willingness to contribute to the team while continuing to develop in the role.\n\nThank you for considering my application. I would welcome the opportunity to discuss how I can contribute to your team.\n\nKind regards,\n${name}`.trim();
}

export function buildCoverLetterSubject(data) {
  const role = data.targetRole || "Job Application";
  const company = data.targetCompany ? ` - ${data.targetCompany}` : "";
  const name = data.personal?.fullName ? ` - ${data.personal.fullName}` : "";

  return `Application for ${role}${company}${name}`;
}

export function buildCoverLetterHTML(data, model) {
  const text = buildCoverLetterText(data, model);

  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(buildCoverLetterSubject(data))}</title>
  <script src="https://unpkg.com/pagedjs/dist/paged.polyfill.js"></script>
  <style>
    @page { size: A4; margin: 22mm 18mm; }
    * { box-sizing: border-box; }
    body { margin: 0; color: #1f2933; background: #f4f4f2; font-family: Arial, Helvetica, sans-serif; font-size: 11pt; line-height: 1.6; }
    .page { width: 210mm; min-height: 297mm; margin: 0 auto; background: #fff; padding: 22mm 18mm; }
    .letter { max-width: 162mm; white-space: normal; }
    p { margin: 0 0 14pt; }
    @media screen { body { padding: 18px; } .page { box-shadow: 0 18px 40px rgba(0,0,0,.15); } }
    @media print { body { background: #fff; } .page { width: auto; min-height: 0; margin: 0; padding: 0; box-shadow: none; } }
  </style>
</head>
<body>
  <main class="page"><section class="letter">${escapeMultiline(text)
    .split("<br><br>")
    .map((paragraph) => `<p>${paragraph}</p>`)
    .join("")}</section></main>
</body>
</html>`;
}
