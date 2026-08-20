import Link from "next/link";

export function FlagMark({ className = "h-9 w-9" }) {
  return (
    <span
      className={`inline-grid overflow-hidden rounded-full border border-[color:var(--stone)] bg-white shadow-sm ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 48 48" className="h-full w-full">
        <clipPath id="flag-circle">
          <circle cx="24" cy="24" r="24" />
        </clipPath>
        <g clipPath="url(#flag-circle)">
          <rect width="16" height="48" fill="#173f35" />
          <rect x="16" width="16" height="48" fill="#fffaf0" />
          <rect x="32" width="16" height="48" fill="#d9783d" />
        </g>
      </svg>
    </span>
  );
}

export default function Logo({ href = "/", light = false }) {
  return (
    <Link href={href} className="inline-flex items-center gap-3 font-serif text-xl font-bold">
      <FlagMark />
      <span className={light ? "text-white" : "text-[color:var(--green-900)]"}>
        Plano Irlanda
      </span>
    </Link>
  );
}
