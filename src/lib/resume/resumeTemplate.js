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
    body { margin: 0; color: #1f2933; background: #f4f4f2; font-family: Arial, Helvetica, sans-serif; font-size: 10.3pt; line-height: 1.45; }
    .page { width: 210mm; min-height: 297mm; margin: 0 auto; background: #fff; padding: 18mm 16mm; }
    h1, h2, h3, p { margin: 0; }
    h1 { font-size: 22pt; line-height: 1.08; letter-spacing: 0; font-weight: 700; }
    h2 { margin: 0 0 5pt; border-bottom: 1px solid #c7cdd3; padding-bottom: 3pt; font-size: 10.8pt; line-height: 1.25; letter-spacing: 0; text-transform: uppercase; font-weight: 700; }
    h3 { font-size: 10.5pt; line-height: 1.3; }
    a { color: #1f2933; text-decoration: none; }
    ul { margin: 5pt 0 0 14pt; padding: 0; }
    li { margin: 2.2pt 0; padding-left: 1pt; }
    .contact { display: flex; flex-wrap: wrap; align-items: center; gap: 3pt 7pt; margin-top: 7pt; color: #39434d; line-height: 1.35; }
    .contact-sep { color: #8a949d; }
    .section { margin-top: 14pt; }
    .section, .item { break-inside: avoid; }
    .item { margin-top: 9pt; }
    .item:first-of-type { margin-top: 7pt; }
    .item-head { display: flex; align-items: baseline; justify-content: space-between; gap: 14pt; font-weight: 700; }
    .item-head h3 { flex: 1; min-width: 0; }
    .item-meta { flex: 0 0 auto; color: #52606d; font-weight: 400; white-space: nowrap; }
    .small { margin-top: 1.5pt; color: #52606d; }
    .skills { display: grid; grid-template-columns: repeat(2, minmax(0, 1fr)); column-gap: 24pt; row-gap: 2.2pt; margin-top: 6pt; padding-left: 14pt; }
    .skills li { margin: 0; }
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
    personal.address ? escapeHtml(personal.address) : "",
    personal.phone ? link(personal.phone, `tel:${personal.phone}`) : "",
    personal.email ? link(personal.email, `mailto:${personal.email}`) : "",
    personal.linkedin ? link("LinkedIn", personal.linkedin) : "",
    personal.portfolio ? link("Portfolio", personal.portfolio) : "",
  ].filter(Boolean);

  if (!parts.length) {
    return "";
  }

  return `<p class="contact">${parts
    .map((part, index) => `${index ? '<span class="contact-sep" aria-hidden="true">|</span>' : ""}<span>${part}</span>`)
    .join("")}</p>`;
}

function normaliseBulletItems(items = []) {
  const source = Array.isArray(items) ? items : [items];

  return source
    .flatMap((item) => String(item || "").split(/\r?\n/))
    .map((item) => item.trim())
    .filter((item) => item && item.toLowerCase() !== "undefined" && item.toLowerCase() !== "null");
}

function bullets(items = []) {
  const clean = normaliseBulletItems(items).map(escapeHtml);
  return clean.length ? `<ul>${clean.map((item) => `<li>${item}</li>`).join("")}</ul>` : "";
}

function renderExperience(data) {
  const items = sortReverseChronological(data.experiences || []).filter(
    (item) => item && (item.jobTitle || item.company || normaliseBulletItems(item.bullets).length),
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
          <div class="item-head"><h3>${title || "Experience"}</h3>${date ? `<p class="item-meta">${escapeHtml(date)}</p>` : ""}</div>
          ${location ? `<p class="small">${location}</p>` : ""}
          ${context ? `<p class="small">${context}</p>` : ""}
          ${bullets(item.bullets)}
        </article>`;
      })
      .join("")}
  </section>`;
}

function renderEducation(data) {
  const items = sortReverseChronological(data.education || []).filter((item) => item && (item.course || item.institution));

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
          <div class="item-head"><h3>${title}</h3>${date ? `<p class="item-meta">${escapeHtml(date)}</p>` : ""}</div>
          ${item.location ? `<p class="small">${escapeHtml(item.location)}</p>` : ""}
        </article>`;
      })
      .join("")}
  </section>`;
}

function renderSimpleSection(title, items) {
  const clean = normaliseBulletItems(items);

  if (!clean.length) {
    return "";
  }

  return `<section class="section"><h2>${escapeHtml(title)}</h2>${bullets(clean)}</section>`;
}

export function buildResumeHTML(data) {
  const personal = data.personal || {};
  const name = escapeHtml(personal.fullName || "Your Name");
  const profile = escapeHtml(data.profile);
  const skills = normaliseBulletItems(data.skills).slice(0, 10).map(escapeHtml);
  const workAuthorisation = escapeHtml(getWorkAuthorisationOutput(personal.workAuthorisation));
  const experience = renderExperience(data);
  const education = renderEducation(data);
  const certifications = renderSimpleSection("Certifications & Training", data.certifications);
  const additional = renderSimpleSection("Additional Information", [workAuthorisation, ...(data.additional || [])]);

  const coreSections = data.applicationType === "entry"
    ? [experience, certifications, education]
    : [experience, education, certifications];

  const body = `
    <header>
      <h1>${name}</h1>
      ${contactLine(data)}
    </header>
    ${profile ? `<section class="section"><h2>Professional Profile</h2><p>${profile}</p></section>` : ""}
    ${skills.length ? `<section class="section"><h2>Key Skills</h2><ul class="skills">${skills.map((item) => `<li>${item}</li>`).join("")}</ul></section>` : ""}
    ${coreSections.join("")}
    ${additional}
  `;

  return documentShell(`${personal.fullName || "CV"} - CV`, body);
}
