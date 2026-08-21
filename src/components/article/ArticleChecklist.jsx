import { FiCheck } from "react-icons/fi";

function ChecklistItems({ items = [] }) {
  return (
    <ul className="mt-3 grid gap-3">
      {items.map((item) => (
        <li key={item} className="flex gap-3 text-base leading-7 text-[color:var(--text)]">
          <FiCheck className="mt-1 shrink-0 text-[color:var(--orange)]" size={18} aria-hidden="true" />
          <span>{item}</span>
        </li>
      ))}
    </ul>
  );
}

export default function ArticleChecklist({ title, groups = [], items = [] }) {
  const hasGroups = groups.length > 0;
  const hasItems = items.length > 0;

  if (!hasGroups && !hasItems) {
    return null;
  }

  return (
    <section className="article-component rounded-md border border-[color:var(--stone)] bg-white/45 p-5">
      {title ? (
        <h2 className="font-serif text-2xl font-bold leading-tight text-[color:var(--green-900)]">
          {title}
        </h2>
      ) : null}
      {hasItems ? <ChecklistItems items={items} /> : null}
      {hasGroups ? (
        <div className={title ? "mt-5 grid gap-5" : "grid gap-5"}>
          {groups.map((group) => (
            <div key={group.title}>
              {group.title ? (
                <h3 className="text-base font-black uppercase tracking-[0.08em] text-[color:var(--green-900)]">
                  {group.title}
                </h3>
              ) : null}
              <ChecklistItems items={group.items} />
            </div>
          ))}
        </div>
      ) : null}
    </section>
  );
}
