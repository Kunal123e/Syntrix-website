import type { ReactNode } from 'react'
import { SampleDataTag } from './SampleDataTag'

interface DemoShellProps {
  title: string
  tag?: string
  banner?: string
  children: ReactNode
  className?: string
}

export function DemoShell({
  title,
  tag = 'Sample data',
  banner,
  children,
  className = '',
}: DemoShellProps) {
  return (
    <div className={`rounded-[20px] border border-[#262626] bg-[#070707] overflow-hidden ${className}`}>
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 md:px-6 border-b border-[#262626] bg-[#0C0C0C]">
        <div className="flex items-center gap-3 min-w-0">
          <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
            <span className="h-2.5 w-2.5 rounded-full border border-[#525252]" />
            <span className="h-2.5 w-2.5 rounded-full border border-[#525252]" />
            <span className="h-2.5 w-2.5 rounded-full border border-[#525252]" />
          </div>
          <span className="font-mono-label text-[11px] text-[#B5B5B5] truncate">{title}</span>
        </div>
        {tag && <SampleDataTag label={tag} />}
      </div>
      {banner && (
        <div className="border-b border-[#262626] bg-black px-4 py-2.5 md:px-6 text-center">
          <p className="font-mono-label text-[10px] md:text-[11px] text-[#E5E5E5]">{banner}</p>
        </div>
      )}
      <div className="p-5 md:p-8">{children}</div>
    </div>
  )
}
