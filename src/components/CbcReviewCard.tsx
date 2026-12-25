import { useState } from 'react'
import { Check, Flag } from 'lucide-react'
import { CBC_COPY } from '../content/cbc'
import { DemoShell } from './DemoShell'
import { StatusBadge } from './StatusBadge'
import { PrimaryButton, SecondaryButton } from './Buttons'

export function CbcReviewCard() {
  const review = CBC_COPY.demo.reviewPreview
  const [decision, setDecision] = useState<'flagged' | 'approved'>('flagged')
  const [overrideVal, setOverrideVal] = useState(review.originalValue)

  const changed = overrideVal.trim() !== review.originalValue

  return (
    <DemoShell
      title={`${review.eyebrow} — ${review.caseId}`}
      tag="Sample data, illustration only"
      banner={review.banner}
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        {/* Left: Source PDF snippet */}
        <div className="lg:col-span-5 rounded-[16px] border border-[#3A3A3A] bg-black p-5 flex flex-col">
          <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-[#262626]">
            <span className="font-mono-label text-[10px] text-[#F5F5F5]">
              Source PDF page (excerpt)
            </span>
            <span className="font-mono-label text-[9px] text-[#9A9A9A]">{review.caseId}</span>
          </div>
          <dl className="space-y-3 text-[13px] flex-1">
            {review.sourceExcerpt.map((row) => (
              <div
                key={row.label}
                className={`flex items-center justify-between gap-3 rounded-[10px] px-3 py-2 border ${
                  row.flagged
                    ? 'border-dashed border-[#A3A3A3] bg-white/[0.04]'
                    : 'border-transparent'
                }`}
              >
                <dt className="text-[#9A9A9A]">{row.label}</dt>
                <dd className="font-mono tabular text-[#F5F5F5] text-right">{row.value}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* Right: Extracted value + reviewer controls */}
        <div className="lg:col-span-7 rounded-[16px] border border-[#262626] bg-[#0C0C0C] p-5 md:p-6 flex flex-col justify-between gap-5">
          <div className="space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-[#262626]">
              <div>
                <p className="font-mono-label text-[10px] text-[#9A9A9A] mb-0.5">
                  Extracted field
                </p>
                <h3 className="font-display text-[20px] font-medium text-[#F5F5F5]">
                  {review.extractedField}
                </h3>
              </div>
              <StatusBadge
                status={decision === 'approved' ? 'live' : 'planned'}
                label={decision === 'approved' ? 'Approved (sample)' : 'Flagged · awaits review'}
              />
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div className="rounded-[12px] border border-[#262626] bg-black p-3.5">
                <p className="font-mono-label text-[9.5px] text-[#9A9A9A] mb-1">
                  Original printed value (kept)
                </p>
                <p className="font-mono tabular text-[18px] text-[#F5F5F5]">
                  {review.originalValue} <span className="text-[12px] text-[#9A9A9A]">{review.unit}</span>
                </p>
              </div>

              <div className="rounded-[12px] border border-[#3A3A3A] bg-black p-3.5">
                <label
                  htmlFor="cbc-review-override"
                  className="block font-mono-label text-[9.5px] text-[#9A9A9A] mb-1"
                >
                  Reviewer entry (separate)
                </label>
                <div className="flex items-baseline gap-2">
                  <input
                    id="cbc-review-override"
                    type="text"
                    value={overrideVal}
                    onChange={(e) => setOverrideVal(e.target.value)}
                    className="w-24 bg-transparent border-b border-[#525252] focus:border-white focus:outline-none font-mono tabular text-[18px] text-[#F5F5F5]"
                  />
                  <span className="text-[12px] font-mono text-[#9A9A9A]">{review.unit}</span>
                </div>
              </div>
            </div>

            <p className="text-[13px] md:text-[14px] leading-relaxed text-[#B5B5B5]">
              {changed
                ? `Original value (${review.originalValue} ${review.unit}) stays preserved. Reviewer edit (${overrideVal.trim() || '—'} ${review.unit}) would be logged separately.`
                : review.reason}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 pt-2">
            <PrimaryButton size="sm" onClick={() => setDecision('approved')}>
              <Check className="w-3.5 h-3.5" aria-hidden="true" />
              Approve sample
            </PrimaryButton>
            <SecondaryButton size="sm" onClick={() => setDecision('flagged')}>
              <Flag className="w-3.5 h-3.5" aria-hidden="true" />
              Keep flagged
            </SecondaryButton>
            {changed && (
              <button
                type="button"
                onClick={() => {
                  setOverrideVal(review.originalValue)
                  setDecision('flagged')
                }}
                className="font-mono-label text-[10px] text-[#9A9A9A] hover:text-white underline underline-offset-4 cursor-pointer ml-auto"
              >
                Reset sample
              </button>
            )}
          </div>
        </div>
      </div>
    </DemoShell>
  )
}
