import { useState } from 'react'
import { B2B_PII_COPY } from '../content/b2bPii'
import { DemoShell } from './DemoShell'
import { StatusBadge } from './StatusBadge'

interface Span {
  text: string
  mask?: string
  cat?: string
}

export function RedactionPreview() {
  const [masked, setMasked] = useState(true)
  const sample = B2B_PII_COPY.pipeline.redactionSample
  const lines = sample.lines as Span[][]

  const categories = Array.from(
    new Set(lines.flatMap((line) => line.filter((s) => s.cat).map((s) => s.cat!)))
  )
  const [activeCat, setActiveCat] = useState<string | null>(null)

  return (
    <div className="space-y-3">
      <DemoShell title={sample.title} tag="Sample data, illustration only" banner={sample.banner}>
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div
              className="inline-flex rounded-full border border-[#262626] bg-black p-1 gap-1"
              role="group"
              aria-label="Toggle raw or masked sample text"
            >
              <button
                type="button"
                aria-pressed={!masked}
                onClick={() => setMasked(false)}
                className={`rounded-full px-4 py-1.5 font-mono-label text-[10px] transition-colors cursor-pointer ${
                  !masked ? 'bg-[#F5F5F5] text-black' : 'text-[#B5B5B5] hover:text-white'
                }`}
              >
                Raw sample text
              </button>
              <button
                type="button"
                aria-pressed={masked}
                onClick={() => setMasked(true)}
                className={`rounded-full px-4 py-1.5 font-mono-label text-[10px] transition-colors cursor-pointer ${
                  masked ? 'bg-[#F5F5F5] text-black' : 'text-[#B5B5B5] hover:text-white'
                }`}
              >
                Masked output
              </button>
            </div>

            <StatusBadge
              status={masked ? 'prototype' : 'planned'}
              label={masked ? 'Masked preview · leak check runs next' : 'Unmasked · gate closed'}
            />
          </div>

          {/* Synthetic text block */}
          <div className="rounded-[16px] border border-[#262626] bg-black p-5 md:p-6 font-mono text-[13px] md:text-[14px] leading-[2] text-[#D4D4D4] overflow-x-auto">
            {lines.map((line, lIdx) => (
              <p key={lIdx} className="whitespace-pre-wrap break-words">
                {line.map((span, sIdx) => {
                  if (!span.mask) {
                    return <span key={sIdx}>{span.text}</span>
                  }
                  const highlighted = !activeCat || activeCat === span.cat
                  return masked ? (
                    <span
                      key={sIdx}
                      title={`Category: ${span.cat}`}
                      className={`inline-block rounded-md border px-1.5 py-0 mx-0.5 text-[12px] align-baseline transition-opacity ${
                        highlighted
                          ? 'border-[#F5F5F5] bg-[#161616] text-[#F5F5F5]'
                          : 'border-[#333333] bg-[#0A0A0A] text-[#9A9A9A]'
                      }`}
                    >
                      {span.mask}
                    </span>
                  ) : (
                    <span
                      key={sIdx}
                      title={`Detected as: ${span.cat}`}
                      className={`inline-block rounded-md border border-dashed px-1.5 py-0 mx-0.5 text-[12px] align-baseline transition-opacity ${
                        highlighted
                          ? 'border-[#A3A3A3] bg-white/[0.06] text-white'
                          : 'border-[#333333] text-[#9A9A9A]'
                      }`}
                    >
                      {span.text}
                    </span>
                  )
                })}
              </p>
            ))}
          </div>

          {/* Category highlight filter pills */}
          <div className="flex flex-wrap items-center gap-2 pt-1">
            <button
              type="button"
              onClick={() => setActiveCat(null)}
              className={`rounded-full px-3 py-1 font-mono-label text-[9.5px] border transition-colors cursor-pointer ${
                activeCat === null
                  ? 'border-[#F5F5F5] bg-[#141414] text-[#F5F5F5]'
                  : 'border-[#262626] text-[#9A9A9A] hover:text-white'
              }`}
            >
              All ({categories.length})
            </button>
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setActiveCat(activeCat === cat ? null : cat)}
                className={`rounded-full px-3 py-1 font-mono-label text-[9.5px] border transition-colors cursor-pointer ${
                  activeCat === cat
                    ? 'border-[#F5F5F5] bg-[#141414] text-[#F5F5F5]'
                    : 'border-[#262626] text-[#9A9A9A] hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </DemoShell>
      <p className="text-[13.5px] md:text-[14px] leading-relaxed text-[#A3A3A3] text-center px-2">
        Illustration of the intended output on fictional text. Not a test result. The engine is still being tuned and can miss identifiers.
      </p>
    </div>
  )
}
