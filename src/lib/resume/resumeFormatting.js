import { normalizeWhitespace } from "./resumeSanitization";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

export function makeId(prefix = "item") {
  return `${prefix}-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

export function cleanLines(value) {
  return String(value || "")
    .split("\n")
    .map((line) => normalizeWhitespace(line))
    .filter(Boolean);
}

export function formatMonth(value) {
  if (!value) {
    return "";
  }

  const [year, month] = value.split("-");
  const index = Number(month) - 1;

  if (!year || index < 0 || index > 11) {
    return normalizeWhitespace(value);
  }

  return `${MONTHS[index]} ${year}`;
}

export function formatDateRange(startDate, endDate, current = false) {
  const start = formatMonth(startDate);
  const end = current ? "Present" : formatMonth(endDate);

  return [start, end].filter(Boolean).join(" - ");
}

export function sortReverseChronological(items = []) {
  return [...items].sort((a, b) => {
    const aDate = a.current ? "9999-12" : a.endDate || a.startDate || "";
    const bDate = b.current ? "9999-12" : b.endDate || b.startDate || "";
    return bDate.localeCompare(aDate);
  });
}
