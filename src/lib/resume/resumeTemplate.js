import { formatDateRange, sortReverseChronological } from "./resumeFormatting";
import { escapeHtml, sanitizeUrl } from "./resumeSanitization";
import { getWorkAuthorisationOutput } from "./resumeRules";

function documentShell(title, body) {
  return `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>${escapeHtml(title)}</title>
  <script src="https://unpkg.com/pagedjs/dist/paged.polyfill.js"></script>
  <style>
    @page { size: A4; margin: 18mm 16mm; }
    * { box-sizing: border-box; }
    body { margin: 0; color: #1f2933; background: #f4f4f2; font-family: Arial, Helvetica, sans-serif; font-size: 10.5pt; line-height: 1.45; }
    .page { width: 210mm; min-height: 297mm; margin: 0 auto; background: #fff; padding: 18mm 16mm; }
    h1, h2, h3, p { margin: 0; }
    h1 { font-size: 22pt; line-height: 1.1; letter-spacing: 0; text-transform: uppercase; }
    h2 { margin-top: 16pt; border-bottom: 1px solid #b8bec4; padding-bottom: 3pt; font-size: 10pt; letter-spacing: .08em; text-transform: uppercase; }
    h3 { font-size: 10.5pt; }
    a { color: #1f2933; text-decoration: none; }
    ul { margin: 5pt 0 0 14pt; padding: 0; }
    li { margin: 2pt 0; }
    .contact { margin-top: 6pt; color: #39434d; }
    .contact span + span::before { content: " | "; color: #7b8794; }
    .section { break-inside: avoid; }
    .item { margin-top: 9pt; break-inside: avoid; }
    .item-head { display: flex; justify-content: space-between; gap: 14pt; font-weight: 700; }
    .item-meta { color: #52606d; font-weight: 400; }
    .skills { display: flex; flex-wrap: wrap; gap: 4pt 8pt; margin-top: 6pt; padding: 0; list-style: none; }
    .skills li::after { content: ","; }
    .skills li:last-child::after { content: ""; }
    .small { color: #52606d; }
    @media screen { body { padding: 18px; } .page { box-shadow: 0 18px 40px rgba(0,0,0,.15); } }
    @media print { body { background: #fff; } .page { width: auto; min-height: 0; margin: 0; padding: 0; box-shadow: none; } }
  </style>
</head>
<body>
  <main class="page">${body}</main>
</body>
</html>`;
}

function link(label, href) {
  const safeHref = sanitizeUrl(href);
  const safeLabel = escapeHtml(label);

  return safeHref ? `<a href="${escapeHtml(safeHref)}">${safeLabel}</a>` : safeLabel;
}

function contactLine(data) {
  const personal = data.personal || {};
  const parts = [
    personal.address,
    personal.phone ? link(personal.phone, `tel:${personal.phone}`) : "",
    personal.email ? link(personal.email, `mailto:${personal.email}`) : "",
    personal.linkedin ? link("LinkedIn", personal.linkedin) : "",
    personal.portfolio ? link("Portfolio", personal.portfolio) : "",
  ].filter(Boolean);

  return parts.length ? `<p class="contact">${parts.map((part) => `<span>${part}</span>`).join("")}</p>` : "";
}

function bullets(items = []) {
  const clean = items.map(escapeHtml).filter(Boolean);
  return clean.length ? `<ul>${clean.map((item) => `<li>${item}</li>`).join("")}</ul>` : "";
}

function renderExperience(data) {
  const items = sortReverseChronological(data.experiences).filter(
    (item) => item.jobTitle || item.company || item.bullets?.some(Boolean),
  );

  if (!items.length) {
    return "";
  }

  return `<section class="section">
    <h2>Professional Experience</h2>
    ${items
      .map((item) => {
        const title = [item.jobTitle, item.company].map(escapeHtml).filter(Boolean).join(" | ");
        const date = formatDateRange(item.startDate, item.endDate, item.current);
        const location = escapeHtml(item.location);
        const context = escapeHtml(item.companyContext);

        return `<article class="item">
          <div class="item-head"><h3>${title || "Experience"}</h3><p class="item-meta">${escapeHtml(date)}</p></div>
          ${location ? `<p class="small">${location}</p>` : ""}
          ${context ? `<p class="small">${context}</p>` : ""}
          ${bullets(item.bullets)}
        </article>`;
      })
      .join("")}
  </section>`;
}

function renderEducation(data) {
  const items = sortReverseChronological(data.education).filter((item) => item.course || item.institution);

  if (!items.length) {
    return "";
  }

  return `<section class="section">
    <h2>Education</h2>
    ${items
      .map((item) => {
        const title = [item.course, item.institution].map(escapeHtml).filter(Boolean).join(" | ");
        const date = formatDateRange(item.startDate, item.endDate, item.current);
        return `<article class="item">
          <div class="item-head"><h3>${title}</h3><p class="item-meta">${escapeHtml(date)}</p></div>
          ${item.location ? `<p class="small">${escapeHtml(item.location)}</p>` : ""}
        </article>`;
      })
      .join("")}
  </section>`;
}

function renderSimpleSection(title, items) {
  const clean = (items || []).map(escapeHtml).filter(Boolean);

  if (!clean.length) {
    return "";
  }

  return `<section class="section"><h2>${escapeHtml(title)}</h2>${bullets(clean)}</section>`;
}

export function buildResumeHTML(data) {
  const personal = data.personal || {};
  const name = escapeHtml(personal.fullName || "Your Name");
  const profile = escapeHtml(data.profile);
  const skills = (data.skills || []).map(escapeHtml).filter(Boolean);
  const workAuthorisation = escapeHtml(getWorkAuthorisationOutput(personal.workAuthorisation));

  const body = `
    <header>
      <h1>${name}</h1>
      ${contactLine(data)}
    </header>
    ${profile ? `<section class="section"><h2>Professional Profile</h2><p>${profile}</p></section>` : ""}
    ${skills.length ? `<section class="section"><h2>Key Skills</h2><ul class="skills">${skills.map((item) => `<li>${item}</li>`).join("")}</ul></section>` : ""}
    ${renderExperience(data)}
    ${renderEducation(data)}
    ${renderSimpleSection("Certifications & Training", data.certifications)}
    ${renderSimpleSection("Additional Information", [workAuthorisation, ...(data.additional || [])])}
  `;

  return documentShell(`${personal.fullName || "CV"} - CV`, body);
}
