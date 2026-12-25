import type { ReactNode } from 'react'

interface DataTableProps {
  columns: string[]
  rows: ReactNode[][]
  caption?: string
  className?: string
}

export function DataTable({ columns, rows, caption, className = '' }: DataTableProps) {
  return (
    <div className={`rounded-[20px] border border-[#262626] bg-[#070707] overflow-hidden ${className}`}>
      <div className="overflow-x-auto table-scroll">
        <table className="w-full text-left border-collapse min-w-[540px]">
          {caption && <caption className="sr-only">{caption}</caption>}
          <thead>
            <tr className="border-b border-[#262626]">
              {columns.map((col, idx) => (
                <th
                  key={idx}
                  scope="col"
                  className="px-5 py-4 md:px-6 font-mono-label text-[11px] text-[#9A9A9A] font-medium"
                >
                  {col}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row, rIdx) => (
              <tr
                key={rIdx}
                className="border-b border-[#1E1E1E] last:border-b-0 hover:bg-white/[0.02] transition-colors"
              >
                {row.map((cell, cIdx) => (
                  <td
                    key={cIdx}
                    className={`px-5 py-4 md:px-6 text-[14px] md:text-[15px] align-top ${
                      cIdx === 0 ? 'text-[#F5F5F5] font-medium' : 'text-[#CCCCCC]'
                    }`}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
