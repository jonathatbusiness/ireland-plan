export default function ArticleSteps({ items = [] }) {
  if (!items.length) {
    return null;
  }

  const compact = items.every((item) => !item.description && !item.children);

  if (compact) {
    return (
      <ol className="article-component grid gap-3 rounded-md border border-[color:var(--stone)] bg-white/35 p-4">
        {items.map((item, index) => (
          <li
            key={item.title || index}
            className="grid grid-cols-[2rem_1fr] items-center gap-3"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[color:var(--green-900)] text-base font-black text-white">
              {index + 1}
            </span>
            <strong
              className={`py-2 font-serif text-base leading-snug text-[color:var(--green-900)] ${
                index < items.length - 1 ? "border-b border-[color:var(--stone)]" : ""
              }`}
            >
              {item.title}
            </strong>
          </li>
        ))}
      </ol>
    );
  }

  return (
    <ol className="article-component space-y-6">
      {items.map((item, index) => (
        <li key={item.title || index} className="relative grid grid-cols-[2.25rem_1fr] gap-4">
          {index < items.length - 1 ? (
            <span
              className="absolute left-[1.08rem] top-10 h-[calc(100%+1.5rem)] w-px bg-[color:var(--stone)]"
              aria-hidden="true"
            />
          ) : null}
          <span className="relative z-10 flex h-9 w-9 items-center justify-center rounded-full bg-[color:var(--green-900)] text-base font-black text-white">
            {index + 1}
          </span>
          <span className="rounded-md border border-[color:var(--stone)] bg-white/45 p-4">
            <strong className="block font-serif text-xl leading-tight text-[color:var(--green-900)]">
              {item.title}
            </strong>
            {item.description ? (
              <span className="mt-2 block text-base leading-7 text-[color:var(--text)]">
                {item.description}
              </span>
            ) : null}
            {item.children ? <span className="article-nested mt-3 block">{item.children}</span> : null}
          </span>
        </li>
      ))}
    </ol>
  );
}
