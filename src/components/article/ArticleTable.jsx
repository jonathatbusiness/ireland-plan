export default function ArticleTable({ caption, columns = [], rows = [] }) {
  if (!columns.length || !rows.length) {
    return null;
  }

  return (
    <figure className="article-component">
      <div className="overflow-x-auto rounded-md border border-[color:var(--stone)]">
        <table className="min-w-[680px] w-full border-collapse bg-white/45 text-left text-base">
          {caption ? (
            <caption className="caption-bottom bg-[color:var(--green-500)] px-4 py-3 text-left text-base font-semibold text-white">
              {caption}
            </caption>
          ) : null}
          <thead className="bg-[color:var(--green-900)] text-white">
            <tr>
              {columns.map((column) => (
                <th key={column.key} scope="col" className="px-4 py-3 font-bold">
                  {column.label}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, rowIndex) => (
              <tr key={row.id || rowIndex} className="border-t border-[color:var(--stone)]">
                {columns.map((column, columnIndex) => (
                  <td
                    key={column.key}
                    className={`px-4 py-4 align-top leading-6 ${
                      columnIndex === 0
                        ? "font-bold text-[color:var(--green-900)]"
                        : "text-[color:var(--text)]"
                    }`}
                  >
                    {row[column.key]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </figure>
  );
}
