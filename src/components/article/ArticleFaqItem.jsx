export default function ArticleFaqItem({ question, children }) {
  return (
    <details className="group">
      <summary className="cursor-pointer list-none px-5 py-4 font-bold text-[color:var(--green-900)] outline-offset-[-2px] marker:hidden">
        <span className="flex items-center justify-between gap-4">
          <span>{question}</span>
          <span className="text-xl text-[color:var(--orange)] transition-transform group-open:rotate-45" aria-hidden="true">
            +
          </span>
        </span>
      </summary>
      <div className="article-nested px-5 pb-5 text-[color:var(--text)]">{children}</div>
    </details>
  );
}
