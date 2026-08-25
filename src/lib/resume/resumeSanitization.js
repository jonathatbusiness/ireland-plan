export function normalizeWhitespace(value) {
  const clean = String(value ?? "").replace(/\s+/g, " ").trim();
  return /^(undefined|null)$/i.test(clean) ? "" : clean;
}

export function escapeHtml(value) {
  return normalizeWhitespace(value)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

export function escapeMultiline(value) {
  return String(value || "")
    .trim()
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;")
    .replace(/\r\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .replace(/\n/g, "<br>");
}

export function sanitizeUrl(value, fallbackProtocol = "https:") {
  const raw = normalizeWhitespace(value);

  if (!raw) {
    return "";
  }

  const withProtocol = /^[a-zA-Z][a-zA-Z\d+.-]*:/.test(raw) ? raw : `${fallbackProtocol}//${raw}`;

  try {
    const url = new URL(withProtocol);
    const allowed = ["https:", "mailto:", "tel:"];

    return allowed.includes(url.protocol) ? url.toString() : "";
  } catch {
    return "";
  }
}
