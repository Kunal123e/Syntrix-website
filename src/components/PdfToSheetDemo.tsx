import { useState, useEffect, useRef } from 'react'
import { m, useReducedMotion } from 'framer-motion'
import { RotateCcw } from 'lucide-react'
import { CBC_COPY } from '../content/cbc'
import { DemoShell } from './DemoShell'
import { FlowLines } from './FlowLines'

export function PdfToSheetDemo() {
  const prefersReduced = useReducedMotion()
  const [step, setStep] = useState(3)
  const timersRef = useRef<number[]>([])

  const clearTimers = () => {
    timersRef.current.forEach((id) => window.clearTimeout(id))
    timersRef.current = []
  }

  useEffect(() => clearTimers, [])

  const replay = () => {
    clearTimers()
    if (prefersReduced) {
      setStep(3)
      return
    }
    setStep(0)
    timersRef.current.push(
      window.setTimeout(() => setStep(1), 380),
      window.setTimeout(() => setStep(2), 920),
      window.setTimeout(() => setStep(3), 1460)
    )
  }

  return (
    <DemoShell title="CBC Report PDF → Structured Rows" tag={CBC_COPY.demo.tag}>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-6">
        <span className="font-mono-label text-[10px] text-[#9A9A9A]">
          {step < 3 ? `Mapping sample row ${step + 1} of 3...` : 'Ready for staff review (sample)'}
        </span>
        <button
          type="button"
          onClick={replay}
          className="inline-flex items-center gap-2 rounded-full border border-[#3A3A3A] bg-black px-3.5 py-1.5 font-mono-label text-[10px] text-[#F5F5F5] hover:border-white/60 transition-colors cursor-pointer"
        >
          <RotateCcw className="w-3 h-3" aria-hidden="true" />
          Replay flow
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center">
        {/* Fake PDF card */}
        <div className="lg:col-span-4 rounded-[16px] border border-[#3A3A3A] bg-black p-5">
          <div className="flex items-center justify-between gap-2 pb-3 mb-4 border-b border-[#262626]">
            <span className="font-mono-label text-[10px] text-[#F5F5F5]">
              {CBC_COPY.demo.pdfTitle}
            </span>
            <span className="font-mono-label text-[9px] text-[#9A9A9A]">PDF</span>
          </div>
          <div className="space-y-3">
            {CBC_COPY.demo.pdfRows.map((row, idx) => (
              <m.div
                key={row.label}
                initial={prefersReduced ? false : { opacity: 0.45, x: -6 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.45, delay: idx * 0.08, ease: [0.22, 1, 0.36, 1] }}
                className="flex items-center justify-between gap-2 text-[13px] pb-2 border-b border-[#1A1A1A] last:border-b-0"
              >
                <span className="text-[#9A9A9A]">{row.label}</span>
                <span className="font-mono tabular text-[#F5F5F5]">{row.value}</span>
              </m.div>
            ))}
          </div>
        </div>

        {/* Ribbon connector */}
        <div className="lg:col-span-3 flex items-center justify-center py-2">
          <div className="w-full max-w-[200px]">
            <FlowLines variant="pdf-to-sheet" dotDuration={3.8} drawOnView={false} />
          </div>
        </div>

        {/* Structured spreadsheet rows */}
        <div className="lg:col-span-5 rounded-[16px] border border-[#262626] bg-[#0C0C0C] overflow-hidden">
          <div className="px-4 py-2.5 border-b border-[#262626] flex items-center justify-between">
            <span className="font-mono-label text-[10px] text-[#CCCCCC]">Structured output</span>
            <span className="font-mono-label text-[9px] text-[#9A9A9A]">Sample rows</span>
          </div>
          <div className="overflow-x-auto table-scroll">
            <table className="w-full text-left min-w-[380px]">
              <thead>
                <tr className="border-b border-[#262626] bg-black">
                  {CBC_COPY.demo.sheetColumns.map((col) => (
                    <th key={col} className="px-3 py-2.5 font-mono-label text-[9px] text-[#9A9A9A]">
                      {col}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {CBC_COPY.demo.sheetRows.map((row, rIdx) => {
                  const visible = rIdx < step
                  const isCurrent = rIdx === step - 1 && step < 3
                  return (
                    <tr
                      key={row[0]}
                      className={`border-b border-[#1E1E1E] last:border-b-0 text-[12px] font-mono tabular transition-all duration-400 ${
                        visible ? 'opacity-100' : 'opacity-20'
                      } ${isCurrent ? 'bg-white/[0.06]' : ''}`}
                    >
                      {row.map((cell, cIdx) => (
                        <td
                          key={cIdx}
                          className={`px-3 py-3 ${cIdx === 0 ? 'text-[#F5F5F5]' : 'text-[#CCCCCC]'}`}
                        >
                          {cell}
                        </td>
                      ))}
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <p className="mt-5 text-[13px] text-[#9A9A9A] text-center">{CBC_COPY.demo.footnote}</p>
    </DemoShell>
  )
}
