interface ModuleMiniIllustrationProps {
  kind: 'b2c' | 'pii' | 'cbc' | 'xray'
}

/**
 * Abstract looping CSS/SVG illustrations for the Home module bento grid.
 * Uses transform and opacity animations only; no real data.
 */
export function ModuleMiniIllustration({ kind }: ModuleMiniIllustrationProps) {
  if (kind === 'b2c') {
    return (
      <div
        aria-hidden="true"
        className="w-full h-24 rounded-[14px] border border-[var(--border)] bg-black/80 flex items-center justify-center overflow-hidden px-4"
      >
        <svg viewBox="0 0 220 76" fill="none" className="w-full max-w-[240px] h-16">
          <path d="M12 16 C64 16, 86 38, 134 38" stroke="#F5F5F5" strokeOpacity="0.6" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M12 38 L134 38" stroke="#F5F5F5" strokeOpacity="0.95" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M12 60 C64 60, 86 38, 134 38" stroke="#F5F5F5" strokeOpacity="0.35" strokeWidth="1.5" strokeLinecap="round" />
          <circle cx="164" cy="38" r="22" stroke="#3A3A3A" strokeWidth="1" />
          <circle cx="164" cy="38" r="14" stroke="var(--accent)" strokeOpacity="0.6" strokeWidth="1.2" />
          <circle cx="164" cy="38" r="3" fill="var(--accent)" />
          <circle cx="38" cy="38" r="2.6" fill="var(--accent)" className="mini-flow-dot" />
        </svg>
      </div>
    )
  }

  if (kind === 'pii') {
    const rows = [
      { widths: [46, 28, 34], mask: 1, delay: '0s' },
      { widths: [26, 48, 30], mask: 0, delay: '0.9s' },
      { widths: [38, 36, 36], mask: 2, delay: '1.8s' },
      { widths: [52, 24, 28], mask: 1, delay: '2.7s' },
    ]
    return (
      <div
        aria-hidden="true"
        className="w-full h-24 rounded-[14px] border border-[var(--border)] bg-black/80 flex flex-col justify-center gap-2.5 px-5 overflow-hidden"
      >
        {rows.map((row, rIdx) => (
          <div key={rIdx} className="flex items-center gap-2">
            {row.widths.map((w, cIdx) => {
              const isMasked = cIdx === row.mask
              return (
                <span
                  key={cIdx}
                  className="relative h-2.5 rounded-[3px] bg-[#2C2C2C] overflow-hidden shrink-0"
                  style={{ width: `${w}%`, maxWidth: `${w * 1.15}px` }}
                >
                  {isMasked && (
                    <span
                      className="mini-mask-block absolute inset-0 rounded-[3px] bg-[var(--accent)]"
                      style={{ animationDelay: row.delay }}
                    />
                  )}
                </span>
              )
            })}
          </div>
        ))}
      </div>
    )
  }

  if (kind === 'cbc') {
    return (
      <div
        aria-hidden="true"
        className="w-full h-24 rounded-[14px] border border-[var(--border)] bg-black/80 flex items-center justify-center gap-4 px-5 overflow-hidden"
      >
        {/* Page outline */}
        <div className="w-12 h-16 rounded-[6px] border border-[#525252] bg-[var(--surface)] p-2 flex flex-col justify-between shrink-0">
          <div className="space-y-1">
            <div className="h-1 rounded bg-[#E5E5E5]/70" />
            <div className="h-1 rounded bg-[#A3A3A3]/55 w-4/5" />
            <div className="h-1 rounded bg-[#A3A3A3]/40" />
          </div>
          <div className="h-1 w-2/3 rounded bg-[var(--accent)]/60" />
        </div>

        {/* Arrow hairline */}
        <div className="relative w-8 h-px bg-[#3A3A3A] shrink-0">
          <span className="absolute right-0 -top-[2.5px] h-1.5 w-1.5 rotate-45 border-t border-r border-[#A3A3A3]" />
        </div>

        {/* Spreadsheet rows with one dashed flagged cell */}
        <div className="w-32 space-y-1.5 shrink-0">
          {[0, 1, 2].map((r) => (
            <div key={r} className="grid grid-cols-3 gap-1.5">
              <div className="h-3.5 rounded-[3px] border border-[#262626] bg-[#141414]" />
              <div
                className={`h-3.5 rounded-[3px] ${
                  r === 1
                    ? 'border border-dashed border-[var(--accent)] bg-[var(--accent)]/12 mini-cell-highlight'
                    : 'border border-[#262626] bg-[#181818]'
                }`}
              />
              <div className="h-3.5 rounded-[3px] border border-[#262626] bg-[#121212]" />
            </div>
          ))}
        </div>
      </div>
    )
  }

  // xray
  return (
    <div
      aria-hidden="true"
      className="relative w-full h-24 rounded-[14px] border border-[var(--border)] bg-black/80 flex items-center justify-center overflow-hidden p-3"
    >
      <div className="relative w-28 h-[72px] rounded-[12px] border border-[#3A3A3A] bg-[#141414] overflow-hidden flex items-center justify-center">
        <div className="w-16 h-11 rounded-[18px] border border-[#2A2A2A] bg-[#1D1D1D]" />
        <div className="absolute inset-x-0 top-0 h-px bg-[var(--accent)] shadow-[0_0_12px_var(--accent-glow)] mini-scan-line" />
      </div>
    </div>
  )
}
