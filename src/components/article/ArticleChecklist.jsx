"use client";

import { useState } from "react";
import { FiCheck } from "react-icons/fi";

function ChecklistItems({ items = [] }) {
  const [checkedItems, setCheckedItems] = useState(() => new Set());

  function toggle(item) {
    setCheckedItems((current) => {
      const next = new Set(current);

      if (next.has(item)) {
        next.delete(item);
      } else {
        next.add(item);
      }

      return next;
    });
  }

  return (
    <ul className="mt-3 grid gap-3.5">
      {items.map((item) => {
        const checked = checkedItems.has(item);

        return (
        <li key={item} className="flex gap-3 text-base leading-7 text-[color:var(--text)]">
          <button
            type="button"
            aria-pressed={checked}
            onClick={() => toggle(item)}
            className={`mt-1 flex h-5 w-5 shrink-0 cursor-pointer items-center justify-center rounded-[4px] border transition-all duration-200 ease-out ${
              checked
                ? "border-[color:var(--orange)] bg-[color:var(--orange)] shadow-[0_4px_10px_rgba(217,120,61,0.22)]"
                : "border-[color:var(--green-500)] bg-white hover:border-[color:var(--orange)] hover:bg-[#fff7f1]"
            }`}
          >
            <FiCheck
              className={`text-white transition-all duration-200 ease-out ${
                checked ? "scale-100 opacity-100" : "scale-50 opacity-0"
              }`}
              size={14}
              aria-hidden="true"
            />
            <span className="sr-only">{checked ? "Desmarcar item" : "Marcar item"}</span>
          </button>
          <span>{item}</span>
        </li>
        );
      })}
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
