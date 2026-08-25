import { normalizeWhitespace } from "./resumeSanitization";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MONTH_INDEX = MONTHS.reduce((map, month, index) => ({ ...map, [month.toLowerCase()]: index + 1 }), {});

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
  const clean = normalizeWhitespace(value);

  if (!clean || /^(undefined|null)$/i.test(clean)) {
    return "";
  }

  const [year, month] = clean.split("-");
  const index = Number(month) - 1;

  if (!year || !month || Number.isNaN(index) || index < 0 || index > 11) {
    const textMatch = clean.match(/^([A-Za-z]{3,9})\.?,?\s+(\d{4})$/);

    if (textMatch) {
      const monthIndex = MONTH_INDEX[textMatch[1].slice(0, 3).toLowerCase()];

      if (monthIndex) {
        return `${MONTHS[monthIndex - 1]} ${textMatch[2]}`;
      }
    }

    return clean;
  }

  return `${MONTHS[index]} ${year}`;
}

export function formatDateRange(startDate, endDate, current = false) {
  const start = formatMonth(startDate);
  const end = current ? "Present" : formatMonth(endDate);

  return [start, end].filter(Boolean).join(" - ");
}

function dateSortValue(value) {
  const clean = normalizeWhitespace(value);

  if (!clean || /^(undefined|null)$/i.test(clean)) {
    return "";
  }

  const isoMatch = clean.match(/^(\d{4})-(\d{1,2})$/);

  if (isoMatch) {
    return `${isoMatch[1]}-${isoMatch[2].padStart(2, "0")}`;
  }

  const textMatch = clean.match(/^([A-Za-z]{3,9})\.?\s+(\d{4})$/);

  if (textMatch) {
    const month = MONTH_INDEX[textMatch[1].slice(0, 3).toLowerCase()];

    if (month) {
      return `${textMatch[2]}-${String(month).padStart(2, "0")}`;
    }
  }

  const yearMatch = clean.match(/^(\d{4})$/);

  if (yearMatch) {
    return `${yearMatch[1]}-00`;
  }

  return clean;
}

export function sortReverseChronological(items = []) {
  return [...(Array.isArray(items) ? items : [])].filter(Boolean).sort((a, b) => {
    const aDate = a.current ? "9999-12" : dateSortValue(a.endDate || a.startDate);
    const bDate = b.current ? "9999-12" : dateSortValue(b.endDate || b.startDate);
    return bDate.localeCompare(aDate);
  });
}
