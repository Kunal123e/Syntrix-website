import { useState, useEffect, useRef } from 'react'
import { m, useReducedMotion } from 'framer-motion'
import { Check, X, FileText, ClipboardList, ScanFace, Coins, LayoutDashboard } from 'lucide-react'
import { B2C_COPY } from '../content/b2c'
import { DemoShell } from './DemoShell'
import { StatusBadge } from './StatusBadge'
import { PrimaryButton, SecondaryButton } from './Buttons'

type DemoTab = 'dashboard' | 'document' | 'survey' | 'selfie' | 'rewards'

function AbstractDocSvg({ variant }: { variant: 'notes' | 'receipt' | 'blur' }) {
  return (
    <svg viewBox="0 0 180 120" className="w-full h-28 rounded-[10px] border border-[#262626] bg-black" aria-hidden="true">
      <rect x="26" y="14" width="128" height="92" rx="6" fill="#0C0C0C" stroke={variant === 'blur' ? '#525252' : '#A3A3A3'} strokeWidth="1" strokeDasharray={variant === 'blur' ? '4 4' : undefined} />
      {variant === 'notes' && (
        <g stroke="#E5E5E5" strokeWidth="1.5" strokeLinecap="round" opacity="0.85">
          <path d="M44 34 H116" />
          <path d="M44 48 H134" opacity="0.65" />
          <path d="M44 62 H122" opacity="0.65" />
          <path d="M44 76 H130" opacity="0.5" />
          <path d="M44 90 H98" opacity="0.4" />
        </g>
      )}
      {variant === 'receipt' && (
        <g>
          <rect x="44" y="28" width="92" height="10" rx="2" fill="#E5E5E5" opacity="0.7" />
          <line x1="44" y1="50" x2="108" y2="50" stroke="#B5B5B5" strokeWidth="2" />
          <line x1="120" y1="50" x2="136" y2="50" stroke="#F5F5F5" strokeWidth="2" />
          <line x1="44" y1="64" x2="100" y2="64" stroke="#B5B5B5" strokeWidth="2" />
          <line x1="120" y1="64" x2="136" y2="64" stroke="#F5F5F5" strokeWidth="2" />
          <polygon points="26,76 154,106 26,106" fill="rgba(255,255,255,0.06)" />
        </g>
      )}
      {variant === 'blur' && (
        <g stroke="#737373" strokeWidth="3" strokeLinecap="round" opacity="0.5">
          <path d="M36 30 L108 38" />
          <path d="M42 52 L144 44" />
          <path d="M34 72 L120 82" />
          <path d="M48 92 L138 86" />
        </g>
      )}
    </svg>
  )
}

export function B2CDemo() {
  const prefersReduced = useReducedMotion()

  const tabs: { id: DemoTab; label: string; icon: typeof LayoutDashboard }[] = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'document', label: 'Document Mode', icon: FileText },
    { id: 'survey', label: 'Survey Mode', icon: ClipboardList },
    { id: 'selfie', label: 'Selfie Mode', icon: ScanFace },
    ...(__SHOW_SYNX__ ? [{ id: 'rewards' as const, label: 'SYNX Rewards', icon: Coins }] : []),
  ]

  const [tab, setTab] = useState<DemoTab>('dashboard')

  // Document sample state (zero file input)
  const timerRef = useRef<number | null>(null)
  useEffect(() => () => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current)
  }, [])
  const [selectedDoc, setSelectedDoc] = useState<string>('notes')
  const [docStage, setDocStage] = useState<'idle' | 'processing' | 'done'>('idle')
  const activeDoc = B2C_COPY.demo.samples.find((s) => s.id === selectedDoc) ?? B2C_COPY.demo.samples[0]

  const runDocSim = () => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current)
    setDocStage('processing')
    timerRef.current = window.setTimeout(() => setDocStage('done'), prefersReduced ? 50 : 950)
  }

  // Survey sample state
  const [answers, setAnswers] = useState<Record<string, string>>({})
  const [surveySubmitted, setSurveySubmitted] = useState(false)
  const answeredCount = Object.keys(answers).length
  const totalQ = B2C_COPY.demo.surveyQuestions.length

  // Selfie sample state (illustration only, zero camera)
  const [selfieStage, setSelfieStage] = useState<'idle' | 'validating' | 'approved'>('idle')
  const runSelfieSim = () => {
    if (timerRef.current !== null) window.clearTimeout(timerRef.current)
    setSelfieStage('validating')
    timerRef.current = window.setTimeout(() => setSelfieStage('approved'), prefersReduced ? 50 : 950)
  }

  return (
    <DemoShell
      title="Syntrix Hub — Contributor Preview"
      tag="Sample data, illustration only"
      banner={B2C_COPY.demo.banner}
    >
      {/* Tab switcher */}
      <div
        role="tablist"
        aria-label="Interactive demo modes"
        className="flex flex-wrap gap-2 pb-6 mb-6 border-b border-[#262626]"
      >
        {tabs.map((t) => {
          const Icon = t.icon
          const active = tab === t.id
          return (
            <button
              key={t.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setTab(t.id)}
              className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-[13px] border transition-all cursor-pointer ${
                active
                  ? 'bg-[#F5F5F5] text-black border-[#F5F5F5] font-medium'
                  : 'bg-transparent text-[#B5B5B5] border-[#262626] hover:border-[#525252] hover:text-white'
              }`}
            >
              <Icon className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{t.label}</span>
            </button>
          )
        })}
      </div>

      {/* DASHBOARD */}
      {tab === 'dashboard' && (
        <div className="space-y-6">
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="font-mono-label text-[10px] text-[#9A9A9A] mb-1">Sample contributor account</p>
              <h3 className="font-display text-[22px] font-medium text-[#F5F5F5]">
                Contributor Dashboard
              </h3>
            </div>
            {__SHOW_SYNX__ && (
              <div className="rounded-[14px] border border-[#3A3A3A] bg-black px-4 py-2.5 text-right">
                <p className="font-mono-label text-[9px] text-[#9A9A9A]">Sample SYNX balance</p>
                <p className="font-display tabular text-[22px] font-medium text-[#F5F5F5]">70 SYNX</p>
              </div>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              { id: 'document' as DemoTab, title: 'Document Mode', desc: 'Pick a sample illustration & run quality scoring.' },
              { id: 'survey' as DemoTab, title: 'Survey Mode', desc: 'Answer 3 sample questions with live progress.' },
              { id: 'selfie' as DemoTab, title: 'Selfie Mode', desc: 'Simulated framing check using an abstract outline.' },
            ].map((card) => (
              <button
                key={card.id}
                type="button"
                onClick={() => setTab(card.id)}
                className="text-left rounded-[16px] border border-[#262626] bg-[#0C0C0C] p-5 hover:border-[#737373] transition-colors cursor-pointer"
              >
                <p className="font-display text-[17px] font-medium text-[#F5F5F5] mb-1.5">
                  {card.title}
                </p>
                <p className="text-[13px] text-[#9A9A9A] leading-relaxed">{card.desc}</p>
              </button>
            ))}
          </div>
        </div>
      )}

      {/* DOCUMENT MODE */}
      {tab === 'document' && (
        <div className="space-y-6">
          <div>
            <p className="font-mono-label text-[10px] text-[#9A9A9A] mb-1">
              Instructions · No file upload in this preview
            </p>
            <p className="text-[15px] text-[#CCCCCC]">
              Select one of the three built-in sample document illustrations below to preview quality scoring and review.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {B2C_COPY.demo.samples.map((sample) => {
              const selected = sample.id === selectedDoc
              return (
                <button
                  key={sample.id}
                  type="button"
                  onClick={() => {
                    setSelectedDoc(sample.id)
                    setDocStage('idle')
                  }}
                  className={`text-left rounded-[16px] border p-4 transition-all cursor-pointer ${
                    selected
                      ? 'border-[#F5F5F5] bg-[#121212]'
                      : 'border-[#262626] bg-[#0C0C0C] hover:border-[#525252]'
                  }`}
                >
                  <AbstractDocSvg variant={sample.id as 'notes' | 'receipt' | 'blur'} />
                  <p className="font-display text-[15px] font-medium text-[#F5F5F5] mt-3">
                    {sample.title}
                  </p>
                  <p className="text-[12px] text-[#9A9A9A] mt-1">{sample.subtitle}</p>
                </button>
              )
            })}
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <PrimaryButton onClick={runDocSim} disabled={docStage === 'processing'}>
              {docStage === 'processing' ? 'Evaluating sample...' : 'Run sample evaluation'}
            </PrimaryButton>
            {docStage === 'done' && (
              <SecondaryButton onClick={() => setDocStage('idle')}>Reset preview</SecondaryButton>
            )}
          </div>

          {docStage === 'processing' && (
            <div className="rounded-[16px] border border-[#262626] bg-black p-5">
              <p className="font-mono-label text-[10px] text-[#9A9A9A] mb-3">
                Checking readability, completeness & OCR structure...
              </p>
              <div className="h-1.5 w-full rounded-full bg-[#1C1C1C] overflow-hidden">
                <m.div
                  className="h-full bg-[#F5F5F5]"
                  initial={{ width: '0%' }}
                  animate={{ width: '100%' }}
                  transition={{ duration: prefersReduced ? 0.05 : 0.9, ease: [0.22, 1, 0.36, 1] }}
                />
              </div>
            </div>
          )}

          {docStage === 'done' && (
            <div className="rounded-[16px] border border-[#3A3A3A] bg-black p-5 md:p-6 space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="font-mono-label text-[10px] text-[#9A9A9A]">Sample quality score</p>
                  <p className="font-display tabular text-[36px] font-medium text-[#F5F5F5] leading-none mt-1">
                    {activeDoc.score} <span className="text-[16px] text-[#9A9A9A]">/ 100</span>
                  </p>
                </div>
                <div className="flex flex-wrap items-center gap-3">
                  <StatusBadge
                    status={activeDoc.status === 'Approved' ? 'live' : 'planned'}
                    label={activeDoc.status}
                  />
                  {__SHOW_SYNX__ && (
                    <span className="rounded-full border border-[#3A3A3A] px-3 py-1 font-mono-label text-[11px] text-[#F5F5F5]">
                      {activeDoc.status === 'Approved' ? `+${activeDoc.reward} SYNX` : '0 SYNX'}
                    </span>
                  )}
                </div>
              </div>
              <div className="h-1.5 w-full rounded-full bg-[#1C1C1C] overflow-hidden">
                <div
                  className="h-full bg-[#F5F5F5] transition-all duration-500"
                  style={{ width: `${activeDoc.score}%` }}
                />
              </div>
              <p className="text-[14px] text-[#B5B5B5] flex items-start gap-2">
                {activeDoc.status === 'Approved' ? (
                  <Check className="w-4 h-4 mt-0.5 shrink-0 text-[#F5F5F5]" aria-hidden="true" />
                ) : (
                  <X className="w-4 h-4 mt-0.5 shrink-0 text-[#B5B5B5]" aria-hidden="true" />
                )}
                <span>{activeDoc.reason}</span>
              </p>
            </div>
          )}
        </div>
      )}

      {/* SURVEY MODE */}
      {tab === 'survey' && (
        <div className="space-y-6">
          <div className="flex items-center justify-between gap-4">
            <p className="font-mono-label text-[10px] text-[#9A9A9A]">
              Sample survey · {answeredCount} of {totalQ} answered
            </p>
            <div className="w-36 h-1.5 rounded-full bg-[#1C1C1C] overflow-hidden">
              <div
                className="h-full bg-[#F5F5F5] transition-all duration-300"
                style={{ width: `${(answeredCount / totalQ) * 100}%` }}
              />
            </div>
          </div>

          <div className="space-y-5">
            {B2C_COPY.demo.surveyQuestions.map((q, idx) => (
              <fieldset key={q.id} className="rounded-[16px] border border-[#262626] bg-[#0C0C0C] p-5">
                <legend className="text-[15px] font-medium text-[#F5F5F5] mb-3 px-1">
                  0{idx + 1}. {q.prompt}
                </legend>
                <div className="flex flex-wrap gap-2">
                  {q.options.map((opt) => {
                    const checked = answers[q.id] === opt
                    return (
                      <button
                        key={opt}
                        type="button"
                        onClick={() => {
                          setAnswers((prev) => ({ ...prev, [q.id]: opt }))
                          setSurveySubmitted(false)
                        }}
                        className={`rounded-full px-4 py-2 text-[13px] border transition-colors cursor-pointer ${
                          checked
                            ? 'bg-[#F5F5F5] text-black border-[#F5F5F5] font-medium'
                            : 'bg-black text-[#CCCCCC] border-[#3A3A3A] hover:border-[#8A8A8A]'
                        }`}
                      >
                        {opt}
                      </button>
                    )
                  })}
                </div>
              </fieldset>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <PrimaryButton
              disabled={answeredCount < totalQ}
              onClick={() => setSurveySubmitted(true)}
            >
              Submit sample survey
            </PrimaryButton>
            {answeredCount < totalQ && (
              <span className="text-[13px] text-[#9A9A9A]">Answer all 3 sample questions to preview result.</span>
            )}
          </div>

          {surveySubmitted && (
            <div className="rounded-[16px] border border-[#3A3A3A] bg-black p-5 flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="font-mono-label text-[10px] text-[#9A9A9A] mb-1">Simulated submission status</p>
                <p className="text-[15px] text-[#F5F5F5]">
                  Completeness and validity check passed in this sample preview.
                </p>
              </div>
              <div className="flex items-center gap-3">
                <StatusBadge status="live" label="Approved" />
                {__SHOW_SYNX__ && (
                  <span className="rounded-full border border-[#3A3A3A] px-3 py-1 font-mono-label text-[11px] text-[#F5F5F5]">
                    +10 SYNX
                  </span>
                )}
              </div>
            </div>
          )}
        </div>
      )}

      {/* SELFIE MODE (NO CAMERA — illustration only) */}
      {tab === 'selfie' && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-center">
          <div className="flex items-center justify-center rounded-[16px] border border-[#262626] bg-black p-8">
            <svg viewBox="0 0 220 220" className="w-48 h-48" aria-label="Abstract framing guide illustration">
              <circle cx="110" cy="110" r="88" fill="none" stroke="#3A3A3A" strokeWidth="1" strokeDasharray="5 5" />
              <ellipse
                cx="110"
                cy="104"
                rx="42"
                ry="54"
                fill="none"
                stroke={selfieStage === 'approved' ? '#F5F5F5' : '#8A8A8A'}
                strokeWidth="1.5"
              />
              {/* Framing corner ticks */}
              <path d="M40 56 V40 H56 M164 40 H180 V56 M180 164 V180 H164 M56 180 H40 V164" fill="none" stroke="#F5F5F5" strokeWidth="1.5" strokeLinecap="round" opacity="0.7" />
              <circle cx="110" cy="104" r="3" fill="#F5F5F5" opacity="0.4" />
              <text x="110" y="206" textAnchor="middle" fill="#9A9A9A" fontSize="9" fontFamily="monospace" letterSpacing="1.4">
                ILLUSTRATION ONLY
              </text>
            </svg>
          </div>
          <div className="space-y-4">
            <p className="font-mono-label text-[10px] text-[#9A9A9A]">
              No camera access used in this preview
            </p>
            <h3 className="font-display text-[22px] font-medium text-[#F5F5F5]">
              Guided framing check
            </h3>
            <p className="text-[14px] md:text-[15px] leading-relaxed text-[#B5B5B5]">
              Contributors read the framing instructions, confirm informed consent, and submit a guided image. This preview simulates validation using only the outline illustration.
            </p>
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <PrimaryButton onClick={runSelfieSim} disabled={selfieStage === 'validating'}>
                {selfieStage === 'validating' ? 'Validating framing...' : 'Simulate capture & check'}
              </PrimaryButton>
              {selfieStage === 'approved' && (
                <SecondaryButton onClick={() => setSelfieStage('idle')}>Reset</SecondaryButton>
              )}
            </div>
            {selfieStage === 'approved' && (
              <div className="rounded-[14px] border border-[#3A3A3A] bg-black p-4 flex flex-wrap items-center justify-between gap-3">
                <StatusBadge status="live" label="Approved (sample)" />
                {__SHOW_SYNX__ && (
                  <span className="font-mono-label text-[11px] text-[#F5F5F5]">+40 SYNX (planned rule)</span>
                )}
              </div>
            )}
          </div>
        </div>
      )}

      {/* SYNX REWARDS */}
      {tab === 'rewards' && __SHOW_SYNX__ && (
        <div className="space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-4 rounded-[16px] border border-[#3A3A3A] bg-black p-5">
            <div>
              <p className="font-mono-label text-[10px] text-[#9A9A9A] mb-1">Sample internal balance</p>
              <p className="font-display tabular text-[32px] font-medium text-[#F5F5F5]">70 SYNX</p>
            </div>
            <p className="text-[13px] text-[#9A9A9A] max-w-xs">
              In-platform digital reward sample ledger. Not cash and not withdrawable cryptocurrency.
            </p>
          </div>
          <div className="rounded-[16px] border border-[#262626] overflow-x-auto table-scroll">
            <table className="w-full text-left min-w-[460px]">
              <thead>
                <tr className="border-b border-[#262626] bg-[#0C0C0C]">
                  <th className="px-4 py-3 font-mono-label text-[10px] text-[#9A9A9A]">Sample ID</th>
                  <th className="px-4 py-3 font-mono-label text-[10px] text-[#9A9A9A]">Mode</th>
                  <th className="px-4 py-3 font-mono-label text-[10px] text-[#9A9A9A]">Detail</th>
                  <th className="px-4 py-3 font-mono-label text-[10px] text-[#9A9A9A]">Status</th>
                  <th className="px-4 py-3 font-mono-label text-[10px] text-[#9A9A9A] text-right">SYNX</th>
                </tr>
              </thead>
              <tbody>
                {B2C_COPY.demo.ledger.map((row) => (
                  <tr key={row.id} className="border-b border-[#1E1E1E] last:border-b-0 text-[14px]">
                    <td className="px-4 py-3 font-mono text-[12px] text-[#D4D4D4]">{row.id}</td>
                    <td className="px-4 py-3 text-[#F5F5F5]">{row.mode}</td>
                    <td className="px-4 py-3 text-[#9A9A9A]">{row.detail}</td>
                    <td className="px-4 py-3">
                      <StatusBadge
                        status={row.status === 'Approved' ? 'live' : 'planned'}
                        label={row.status}
                      />
                    </td>
                    <td className="px-4 py-3 text-right font-mono text-[13px] text-[#F5F5F5]">
                      {row.synx}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </DemoShell>
  )
}
