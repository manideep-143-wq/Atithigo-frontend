export default function DataTable({ columns, rows, empty = 'Nothing to show yet.', rowKey = 'id' }) {
  return (
    <div className="card overflow-x-auto">
      <table className="w-full min-w-[32rem] text-left text-sm">
        <thead><tr className="border-b border-ink/10 bg-cream">{columns.map((c) => <th key={c.key} scope="col" className="px-4 py-3 font-bold">{c.label}</th>)}</tr></thead>
        <tbody>
          {rows.length === 0 && <tr><td colSpan={columns.length} className="px-4 py-8 text-center text-ink-soft">{empty}</td></tr>}
          {rows.map((r) => <tr key={r[rowKey]} className="border-b border-ink/5">{columns.map((c) => <td key={c.key} className="px-4 py-3 align-top">{c.render ? c.render(r) : r[c.key]}</td>)}</tr>)}
        </tbody>
      </table>
    </div>
  )
}
