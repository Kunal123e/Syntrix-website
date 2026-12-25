import { useState } from 'react'
import { XRAY_COPY } from '../content/xray'
import { DemoShell } from './DemoShell'

const REGION_COORDS: Record<string, { cx: number; cy: number; r: number }> = {
  f1: { cx: 80, cy: 102, r: 24 },
  f2: { cx: 160, cy: 112, r: 26 },
  f3: { cx: 120, cy: 146, r: 22 },
}

export function XrayDemo() {
  const [focusedId, setFocusedId] = useState<string>('f2')
  const region = REGION_COORDS[focusedId] ?? REGION_COORDS.f2

  return (
    <DemoShell
      title={XRAY_COPY.demo.caseCode}
      tag={XRAY_COPY.demo.tag}
      banner={XRAY_COPY.demo.banner}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Abstract grey geometric illustration — deliberately NOT a realistic X-ray */}
        <div className="lg:col-span-5">
          <div className="relative rounded-[16px] border border-[#262626] bg-[#0C0C0C] aspect-[4/4.3] flex flex-col items-center justify-center p-6 overflow-hidden">
            {/* Horizontal subtle monochrome scan beam */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-0 right-0 top-0 h-10 bg-gradient-to-b from-transparent via-white/[0.06] to-transparent animate-scan-beam"
            />

            {/* Scanning lens highlight */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-6 rounded-full border border-[#3A3A3A] animate-lens-sweep"
              style={{
                background:
                  'conic-gradient(from 0deg, transparent 0deg, rgba(255,255,255,0.16) 24deg, transparent 58deg)',
                WebkitMask: 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)',
                WebkitMaskComposite: 'xor',
                maskComposite: 'exclude',
                padding: '1px',
              }}
            />

            <svg
              viewBox="0 0 240 240"
              className="w-full max-w-[230px] relative z-10"
              role="img"
              aria-label="Abstract monochrome schematic illustration representing an imaging frame, not a real X-ray"
            >
              <rect x="20" y="16" width="200" height="208" rx="14" fill="#111111" stroke="#3A3A3A" strokeWidth="1" />
              {/* Geometric grid + abstract symmetrical contours */}
              <g stroke="#262626" strokeWidth="1">
                <line x1="120" y1="28" x2="120" y2="212" />
                <line x1="36" y1="90" x2="204" y2="90" strokeDasharray="3 4" />
                <line x1="36" y1="150" x2="204" y2="150" strokeDasharray="3 4" />
              </g>
              <rect x="52" y="54" width="56" height="114" rx="26" fill="#1C1C1C" stroke="#525252" strokeWidth="1" />
              <rect x="132" y="54" width="56" height="114" rx="26" fill="#1C1C1C" stroke="#525252" strokeWidth="1" />
              {/* Active focus reticle synced to selected finding */}
              <g className="transition-all duration-300">
                <circle
                  cx={region.cx}
                  cy={region.cy}
                  r={region.r}
                  fill="rgba(255,255,255,0.06)"
                  stroke="#F5F5F5"
                  strokeWidth="1.2"
                  strokeDasharray="3 3"
                />
                <path
                  d={`M${region.cx - 10} ${region.cy} H${region.cx + 10} M${region.cx} ${region.cy - 10} V${region.cy + 10}`}
                  stroke="#F5F5F5"
                  strokeOpacity="0.7"
                  strokeWidth="1"
                />
              </g>
              {/* Corner crop marks */}
              <path d="M36 48 V36 H48 M192 36 H204 V48 M204 192 V204 H192 M48 204 H36 V192" stroke="#F5F5F5" strokeOpacity="0.6" strokeWidth="1.5" fill="none" strokeLinecap="round" />
            </svg>

            <p className="relative z-10 mt-4 font-mono-label text-[9.5px] text-[#9A9A9A] text-center">
              {XRAY_COPY.demo.imageCaption}
            </p>
          </div>
        </div>

        {/* Placeholder draft findings + non-functional review controls */}
        <div className="lg:col-span-7 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-[#262626]">
            <h3 className="font-display text-[20px] font-medium text-[#F5F5F5]">
              Draft template findings (planned)
            </h3>
            <span className="font-mono-label text-[10px] text-[#9A9A9A]">
              Concept preview · Fixed sentences only
            </span>
          </div>

          <div className="space-y-4">
            {XRAY_COPY.demo.findings.map((finding) => {
              const isFocused = focusedId === finding.id
              return (
                <div
                  key={finding.id}
                  onClick={() => setFocusedId(finding.id)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault()
                      setFocusedId(finding.id)
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  aria-pressed={isFocused}
                  className={`rounded-[16px] border p-5 space-y-3 transition-all cursor-pointer ${
                    isFocused
                      ? 'border-[#737373] bg-[#111111]'
                      : 'border-[#262626] bg-[#0C0C0C] hover:border-[#404040]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-4">
                    <p className="font-display text-[17px] font-medium text-[#F5F5F5]">
                      {finding.label}
                    </p>
                    <span className="font-mono tabular text-[13px] text-[#E5E5E5]">
                      {finding.score}% <span className="text-[#8A8A8A] text-[10px] uppercase">(sample)</span>
                    </span>
                  </div>

                  {/* Monochrome probability bar */}
                  <div className="h-1.5 w-full rounded-full bg-[#1C1C1C] overflow-hidden">
                    <div
                      className="h-full bg-[#E5E5E5] rounded-full"
                      style={{ width: `${finding.score}%` }}
                    />
                  </div>

                  <p className="text-[13px] text-[#B5B5B5] leading-relaxed">{finding.template}</p>

                  {/* Non-functional review buttons as explicitly required */}
                  <div className="flex flex-wrap items-center gap-2 pt-1">
                    {['Accept', 'Change', 'Reject'].map((action) => (
                      <button
                        key={action}
                        type="button"
                        disabled
                        aria-disabled="true"
                        onClick={(e) => e.stopPropagation()}
                        className="rounded-full border border-[#3A3A3A] bg-black px-4 py-1.5 font-mono-label text-[10px] text-[#9A9A9A] cursor-not-allowed opacity-75"
                      >
                        {action}
                      </button>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>

          <p className="text-[13px] text-[#9A9A9A] pt-1">
            {XRAY_COPY.demo.actionsNote}
          </p>
        </div>
      </div>
    </DemoShell>
  )
}
