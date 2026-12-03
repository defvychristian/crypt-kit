import type { ReactNode } from 'react'

/**
 * A table styled as tombstones. Generic: headers + rows of nodes.
 * The caller decides the content; the kit decides the look.
 */
export default function TombstoneTable({
  headers,
  rows,
  total,
}: {
  headers: string[]
  rows: ReactNode[][]
  /** Optional total row, same length as headers (empty strings for blank cells). */
  total?: ReactNode[]
}) {
  return (
    <div style={{ overflowX: 'auto' }}>
      <table className="ck-table">
        <thead>
          <tr>
            {headers.map((h, i) => (
              <th key={i} className={i === headers.length - 1 ? 'ck-table__num' : undefined}>
                {h}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, ri) => (
            <tr key={ri}>
              {row.map((cell, ci) => (
                <td key={ci} className={ci === row.length - 1 ? 'ck-table__num' : undefined}>
                  {cell}
                </td>
              ))}
            </tr>
          ))}
          {total ? (
            <tr className="ck-table__total">
              {total.map((cell, ci) => (
                <td key={ci} className={ci === total.length - 1 ? 'ck-table__num' : undefined}>
                  {cell}
                </td>
              ))}
            </tr>
          ) : null}
        </tbody>
      </table>
    </div>
  )
}
