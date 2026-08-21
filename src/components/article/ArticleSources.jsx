export default function ArticleSources({ sources = [] }) {
  if (!sources.length) {
    return null;
  }

  return (
    <section id="fontes" className="mt-12">
      <h2 className="section-title">Fontes e referências</h2>
      <ul className="mt-4 grid gap-3">
        {sources.map((source) => (
          <li key={source.url || source.title}>
            {source.url ? (
              <a className="font-semibold text-[color:var(--orange)]" href={source.url} target="_blank" rel="noreferrer">
                {source.title}
              </a>
            ) : (
              <span className="font-semibold text-[color:var(--green-900)]">{source.title}</span>
            )}
            {source.description ? <p className="text-base text-[color:var(--muted)]">{source.description}</p> : null}
          </li>
        ))}
      </ul>
    </section>
  );
}
