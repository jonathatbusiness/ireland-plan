import { FiAlertTriangle, FiBookOpen, FiInfo, FiMap, FiMessageCircle } from "react-icons/fi";

const calloutTypes = {
  info: {
    label: "Informação",
    icon: FiInfo,
    className: "border-[color:var(--green-500)] bg-white/45",
  },
  important: {
    label: "Importante",
    icon: FiBookOpen,
    className: "border-[color:var(--orange)] bg-[#fff7f1]",
  },
  warning: {
    label: "Atenção",
    icon: FiAlertTriangle,
    className: "border-[color:var(--orange-soft)] bg-[#fff7f1]",
  },
  practical: {
    label: "Na prática",
    icon: FiMap,
    className: "border-[color:var(--stone)] bg-white/55",
  },
  experience: {
    label: "Experiência",
    icon: FiMessageCircle,
    className: "border-[color:var(--green-700)] bg-[color:var(--cream-2)]",
  },
};

export default function ArticleCallout({ type = "info", title, children, items = [] }) {
  const config = calloutTypes[type] || calloutTypes.info;
  const Icon = config.icon;
  const hasItems = items.length > 0;

  return (
    <aside className={`article-component rounded-md border p-5 ${config.className}`}>
      <div>
        <div className="flex items-center gap-3">
          <Icon className="shrink-0 text-[color:var(--orange)]" size={20} aria-hidden="true" />
          <p className="article-callout-label text-base font-black uppercase tracking-[0.1em] text-[color:var(--muted)]">
            {config.label}
          </p>
        </div>
        <div className="ml-8">
          {title ? <h2 className="mt-1 font-serif text-xl font-bold leading-tight text-[color:var(--green-900)]">{title}</h2> : null}
          {children ? <div className="article-nested mt-3">{children}</div> : null}
          {hasItems ? (
            <div className={children ? "mt-5 grid gap-5" : "mt-3 grid gap-5"}>
              {items.map((item) => (
                <section key={item.title} className="border-t border-[color:var(--stone)] pt-4 first:border-t-0 first:pt-0">
                  <h3 className="font-serif text-lg font-bold leading-tight text-[color:var(--green-900)]">
                    {item.title}
                  </h3>
                  <div className="article-nested mt-2">
                    {item.children || <p>{item.description}</p>}
                  </div>
                </section>
              ))}
            </div>
          ) : null}
        </div>
      </div>
    </aside>
  );
}
