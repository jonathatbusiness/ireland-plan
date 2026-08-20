export default function ArticleFaq({ title = "Perguntas frequentes", children }) {
  return (
    <section className="article-component">
      <h2 className="font-serif text-2xl font-bold leading-tight text-[color:var(--green-900)]">
        {title}
      </h2>
      <div className="mt-4 divide-y divide-[color:var(--stone)] rounded-md border border-[color:var(--stone)] bg-white/45">
        {children}
      </div>
    </section>
  );
}
