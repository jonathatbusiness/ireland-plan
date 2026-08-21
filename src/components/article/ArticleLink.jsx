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
}) {
  const config = linkTypes[type] || linkTypes.external;
  const Icon = config.icon;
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

  const className = `article-component flex gap-3 rounded-md border p-4 transition-colors hover:border-[color:var(--orange)] ${config.className}`;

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
