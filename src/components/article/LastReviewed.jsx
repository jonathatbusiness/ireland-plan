export function formatDate(date) {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  })
    .format(new Date(`${date}T00:00:00`))
    .replace(".", "");
}

export default function LastReviewed({ date }) {
  if (!date) {
    return null;
  }

  return <span>Revisado em {formatDate(date)}</span>;
}
