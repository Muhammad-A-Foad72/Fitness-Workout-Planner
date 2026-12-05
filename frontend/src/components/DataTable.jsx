import Icon from "./Icon";

export default function DataTable({ caption, headings, rows }) {
  return (
    <details className="group">
      <summary className="inline-flex items-center gap-2 text-sm font-medium text-primary underline underline-offset-4">
        <Icon name="chevron-down" className="size-5 group-open:rotate-180" />
        Show the numbers as a table
      </summary>
      <table className="mt-3 w-full text-left text-sm">
        <caption className="sr-only">{caption}</caption>
        <thead>
          <tr className="border-b border-line text-ink-muted">
            <th scope="col" className="py-2 font-medium">{headings[0]}</th>
            <th scope="col" className="py-2 text-right font-medium">{headings[1]}</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-line">
          {rows.map(([label, value]) => (
            <tr key={label}>
              <th scope="row" className="py-2 font-normal">{label}</th>
              <td className="py-2 text-right tabular-nums">{value}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </details>
  );
}
