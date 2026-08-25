import Link from "next/link";
import { FiExternalLink, FiFileText, FiLink } from "react-icons/fi";

const linkTypes = {
  official: {
    label: "Fonte oficial",
    icon: FiFileText,
    className: "border-[color:var(--green-500)] bg-[color:var(--cream-2)]",
  },
  internal: {
    label: "Leia também",
    icon: FiLink,
    className: "border-[color:var(--stone)] bg-white/45",
  },
  external: {
    label: "Link externo",
    icon: FiExternalLink,
    className: "border-[color:var(--orange-soft)] bg-[#fff7f1]",
  },
};

export default function ArticleLink({
  href,
  type = "external",
  title,
  children,
  items = [],
}) {
  const config = linkTypes[type] || linkTypes.external;
  const Icon = config.icon;
  const hasItems = items.length > 0;
  const className = `article-component flex gap-3 rounded-md border p-4 transition-colors hover:border-[color:var(--orange)] ${config.className}`;

  if (hasItems) {
    return (
      <aside className={className}>
        <Icon className="mt-1 shrink-0 text-[color:var(--orange)]" size={18} aria-hidden="true" />
        <span className="min-w-0 flex-1">
          <span className="block text-base font-black uppercase tracking-[0.1em] text-[color:var(--muted)]">
            {title || config.label}
          </span>
          <span className="mt-2 grid gap-2.5">
            {items.map((item) => {
              const isItemInternal = item.href?.startsWith("/");
              const itemClassName = "block font-bold leading-6 text-[color:var(--green-900)] transition-colors hover:text-[color:var(--orange)]";

              if (isItemInternal) {
                return (
                  <Link key={item.href} href={item.href} className={itemClassName}>
                    {item.label}
                  </Link>
                );
              }

              return (
                <a key={item.href || item.label} href={item.href} className={itemClassName} target="_blank" rel="noopener noreferrer">
                  {item.label}
                </a>
              );
            })}
          </span>
        </span>
      </aside>
    );
  }

  const isInternal = href?.startsWith("/");
  const content = (
    <>
      <Icon className="mt-1 shrink-0 text-[color:var(--orange)]" size={18} aria-hidden="true" />
      <span>
        <span className="block text-base font-black uppercase tracking-[0.1em] text-[color:var(--muted)]">
          {title || config.label}
        </span>
        <span className="mt-1 block font-bold leading-6 text-[color:var(--green-900)]">
          {children}
        </span>
      </span>
    </>
  );

  if (isInternal) {
    return (
      <Link href={href} className={className}>
        {content}
      </Link>
    );
  }

  return (
    <a href={href} className={className} target="_blank" rel="noopener noreferrer">
      {content}
    </a>
  );
}
