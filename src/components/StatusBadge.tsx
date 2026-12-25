import type { BadgeStatus } from '../content/common'

interface StatusBadgeProps {
  status: BadgeStatus
  label: string
  className?: string
}

const DEFAULT_STYLES: Record<BadgeStatus, string> = {
  live: 'bg-[var(--accent)] text-[var(--accent-ink)] border border-[var(--accent)]',
  prototype: 'bg-transparent text-[var(--text)] border border-[var(--border-strong)]',
  research: 'bg-transparent text-[var(--text)] border border-[var(--border-strong)]',
  planned: 'bg-transparent text-[#E5E5E5] border border-dashed border-[#6B6B6B]',
  idea: 'bg-transparent text-[#D4D4D4] border border-dotted border-[#7A7A7A]',
}

export function StatusBadge({ status, label, className = '' }: StatusBadgeProps) {
  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full px-3 py-1 font-mono-label text-[11px] leading-tight max-w-full whitespace-normal text-left ${DEFAULT_STYLES[status]} ${className}`}
    >
      {status === 'research' && (
        <span className="h-1.5 w-1.5 rounded-full bg-[var(--accent)] shrink-0" aria-hidden="true" />
      )}
      <span>{label}</span>
    </span>
  )
}
