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
    className: "border-[color:var(--orange-soft)] bg-[color:var(--cream-2)]",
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

export default function ArticleCallout({ type = "info", title, children }) {
  const config = calloutTypes[type] || calloutTypes.info;
  const Icon = config.icon;

  return (
    <aside className={`article-component rounded-md border p-5 ${config.className}`}>
      <div className="flex gap-3">
        <Icon className="mt-1 shrink-0 text-[color:var(--orange)]" size={20} aria-hidden="true" />
        <div>
          <p className="text-base font-black uppercase tracking-[0.1em] text-[color:var(--muted)]">
            {config.label}
          </p>
          {title ? (
            <h2 className="mt-1 font-serif text-xl font-bold leading-tight text-[color:var(--green-900)]">
              {title}
            </h2>
          ) : null}
          <div className="article-nested mt-3">{children}</div>
        </div>
      </div>
    </aside>
  );
}
