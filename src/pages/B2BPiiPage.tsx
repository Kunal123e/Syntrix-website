import { useState } from 'react'
import { m, useReducedMotion } from 'framer-motion'
import { B2B_PII_COPY } from '../content/b2bPii'
import { SEO_PAGES } from '../content/common'
import { usePageMeta } from '../lib/seo'
import { SpineNav } from '../components/SpineNav'
import { GateRing } from '../components/GateRing'
import { GlassCard } from '../components/GlassCard'
import { StatusBadge } from '../components/StatusBadge'
import { DisclaimerBanner } from '../components/DisclaimerBanner'
import { RedactionPreview } from '../components/RedactionPreview'
import { FAQAccordion } from '../components/FAQAccordion'
import { PartnerCTA } from '../components/PartnerCTA'
import { Reveal } from '../components/Reveal'

interface B2BPiiPageProps {
  onOpenContact: (topic?: string) => void
}

const SECTIONS = [
  { id: 'hero', label: 'Intro' },
  { id: 'why', label: 'Why it matters' },
  { id: 'pipeline', label: 'Pipeline' },
  { id: 'categories', label: '10 categories' },
  { id: 'messy', label: 'Messy text' },
  { id: 'testing', label: 'Testing' },
  { id: 'stack', label: 'Stack' },
  { id: 'faq', label: 'FAQ' },
]

export function B2BPiiPage({ onOpenContact }: B2BPiiPageProps) {
  usePageMeta(SEO_PAGES.b2bPii)
  const prefersReduced = useReducedMotion()
  const [gateSim, setGateSim] = useState<'pass' | 'fail'>('fail')

  return (
    <>
      <SpineNav sections={SECTIONS} />

      {/* HERO — motif: ribbon passing through the GateRing */}
      <section
        id="hero"
        className="relative pt-32 pb-24 md:pt-40 md:pb-28 px-5 md:px-8 overflow-x-clip"
      >
        <div className="mx-auto max-w-[1200px] grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="font-mono-label text-[11px] text-[#9A9A9A]">
                {B2B_PII_COPY.hero.eyebrow}
              </span>
              <StatusBadge status={B2B_PII_COPY.badge} label={B2B_PII_COPY.badgeLabel} />
            </div>
            <h1 className="hero-h1 mb-6">{B2B_PII_COPY.hero.headline}</h1>
            <p className="text-[17px] md:text-[19px] leading-relaxed text-[#B5B5B5] max-w-2xl">
              {B2B_PII_COPY.hero.sub}
            </p>
          </div>

          {/* Motif graphic: horizontal 3-stroke ribbon passing through GateRing */}
          <div className="lg:col-span-5 flex items-center justify-center relative py-6">
            <svg
              viewBox="0 0 380 120"
              className="absolute w-full max-w-[380px] pointer-events-none"
              fill="none"
              aria-hidden="true"
            >
              {[50, 60, 70].map((y, idx) => (
                <m.line
                  key={y}
                  x1="0"
                  y1={y}
                  x2="380"
                  y2={y}
                  stroke="#F5F5F5"
                  strokeWidth="1.5"
                  strokeOpacity={[0.9, 0.5, 0.25][idx]}
                  strokeLinecap="round"
                  initial={prefersReduced ? { pathLength: 1 } : { pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={
                    prefersReduced
                      ? { duration: 0 }
                      : { duration: 1, delay: idx * 0.1, ease: [0.22, 1, 0.36, 1] }
                  }
                />
              ))}
            </svg>
            <GateRing
              size="lg"
              label="CLOUD GATE"
              sublabel="Local-first"
              state="pass"
              className="relative z-10"
            />
          </div>
        </div>
      </section>

      {/* WHY IT MATTERS */}
      <section id="why" className="py-24 md:py-32 px-5 md:px-8 border-t border-[#1C1C1C]">
        <div className="mx-auto max-w-[1200px] grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <Reveal className="lg:col-span-5">
            <p className="font-mono-label text-[11px] text-[#9A9A9A] mb-4">
              {B2B_PII_COPY.why.eyebrow}
            </p>
            <h2 className="section-h2">{B2B_PII_COPY.why.heading}</h2>
          </Reveal>
          <Reveal delay={0.08} className="lg:col-span-7 space-y-6">
            <p className="text-[16px] md:text-[18px] leading-relaxed text-[#B5B5B5]">
              {B2B_PII_COPY.why.body}
            </p>
            <div className="flex flex-wrap gap-3">
              {B2B_PII_COPY.why.docTypes.map((doc) => (
                <span
                  key={doc}
                  className="rounded-full border border-[#3A3A3A] bg-[#0C0C0C] px-4 py-2 font-mono-label text-[11px] text-[#E5E5E5]"
                >
                  {doc}
                </span>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* ANIMATED PIPELINE WITH GATERING */}
      <section id="pipeline" className="py-24 md:py-32 px-5 md:px-8 bg-[#050505] border-y border-[#1C1C1C]">
        <div className="mx-auto max-w-[1200px]">
          <Reveal className="max-w-2xl mb-14">
            <p className="font-mono-label text-[11px] text-[#9A9A9A] mb-4">
              {B2B_PII_COPY.pipeline.eyebrow}
            </p>
            <h2 className="section-h2 mb-3">{B2B_PII_COPY.pipeline.heading}</h2>
          </Reveal>

          <Reveal delay={0.06}>
            <div className="rounded-[20px] border border-[#262626] bg-black p-6 md:p-10 space-y-8">
              {/* Interactive gate simulation toggle */}
              <div className="flex flex-wrap items-center justify-between gap-4 pb-6 border-b border-[#1F1F1F]">
                <span className="font-mono-label text-[10.5px] text-[#9A9A9A]">
                  Interactive gate design preview (not operational)
                </span>
                <div className="inline-flex rounded-full border border-[#262626] bg-[#070707] p-1 gap-1" role="group" aria-label="Simulate leak gate outcome">
                  <button
                    type="button"
                    aria-pressed={gateSim === 'fail'}
                    onClick={() => setGateSim('fail')}
                    className={`rounded-full px-3.5 py-1.5 font-mono-label text-[10px] transition-colors cursor-pointer ${
                      gateSim === 'fail'
                        ? 'bg-[#F5F5F5] text-black'
                        : 'text-[#B5B5B5] hover:text-white'
                    }`}
                  >
                    Identifier caught (offline)
                  </button>
                  <button
                    type="button"
                    aria-pressed={gateSim === 'pass'}
                    onClick={() => setGateSim('pass')}
                    className={`rounded-full px-3.5 py-1.5 font-mono-label text-[10px] transition-colors cursor-pointer ${
                      gateSim === 'pass'
                        ? 'bg-[#F5F5F5] text-black'
                        : 'text-[#B5B5B5] hover:text-white'
                    }`}
                  >
                    Document passes check
                  </button>
                </div>
              </div>

              {/* Pre-gate stages */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                {B2B_PII_COPY.pipeline.preGate.map((stage) => (
                  <div
                    key={stage.id}
                    className="rounded-[14px] border border-[#262626] bg-[#0C0C0C] p-4"
                  >
                    <p className="font-mono-label text-[10px] text-[#F5F5F5] mb-1.5">
                      {stage.label}
                    </p>
                    <p className="text-[13px] text-[#9A9A9A]">{stage.detail}</p>
                  </div>
                ))}
              </div>

              {/* Gate Ring + Pass (solid) / Fail (dashed) branches */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-center py-5 border-y border-[#1F1F1F]">
                <div className="lg:col-span-3 flex flex-col items-center gap-3">
                  <GateRing
                    size="lg"
                    label="LEAK GATE"
                    sublabel={gateSim === 'pass' ? 'Check passed' : 'Gate closed'}
                    state={gateSim}
                    active={gateSim === 'pass'}
                  />
                  <span className="font-mono-label text-[9.5px] text-[#9A9A9A]">
                    {gateSim === 'pass' ? 'Solid path active' : 'Dashed path active'}
                  </span>
                </div>

                <div className="lg:col-span-9 space-y-4">
                  {/* PASS — solid line */}
                  <div className="flex items-center gap-4">
                    <svg viewBox="0 0 64 8" className="hidden sm:block w-16 h-2 shrink-0" fill="none" aria-hidden="true">
                      <line x1="0" y1="4" x2="64" y2="4" stroke="#F5F5F5" strokeOpacity={gateSim === 'pass' ? 1 : 0.35} strokeWidth="2" />
                      {gateSim === 'pass' && !prefersReduced && (
                        <circle r="2.5" fill="#F5F5F5">
                          <animateMotion dur="1.6s" repeatCount="indefinite" path="M0 4 L64 4" />
                        </circle>
                      )}
                    </svg>
                    <div className={`flex-1 rounded-[14px] border border-solid bg-[#0C0C0C] p-4 transition-all duration-300 ${gateSim === 'pass' ? 'border-[#F5F5F5] shadow-[0_0_24px_rgba(255,255,255,0.14)]' : 'border-[#333333]'}`}>
                      <p className={`font-mono-label text-[10px] mb-1 ${gateSim === 'pass' ? 'text-[#F5F5F5]' : 'text-[#9A9A9A]'}`}>
                        {B2B_PII_COPY.pipeline.passBranch.label}
                      </p>
                      <p className={`font-display text-[17px] font-medium ${gateSim === 'pass' ? 'text-[#F5F5F5]' : 'text-[#A3A3A3]'}`}>
                        {B2B_PII_COPY.pipeline.passBranch.title}
                      </p>
                      <p className={`text-[13px] mt-1 ${gateSim === 'pass' ? 'text-[#B5B5B5]' : 'text-[#9A9A9A]'}`}>
                        {B2B_PII_COPY.pipeline.passBranch.body}
                      </p>
                    </div>
                  </div>

                  {/* FAIL — dashed line */}
                  <div className="flex items-center gap-4">
                    <svg viewBox="0 0 64 8" className="hidden sm:block w-16 h-2 shrink-0" fill="none" aria-hidden="true">
                      <line x1="0" y1="4" x2="64" y2="4" stroke="#F5F5F5" strokeOpacity={gateSim === 'fail' ? 1 : 0.35} strokeWidth="2" strokeDasharray="5 4" />
                      {gateSim === 'fail' && !prefersReduced && (
                        <circle r="2.5" fill="#F5F5F5">
                          <animateMotion dur="1.9s" repeatCount="indefinite" path="M0 4 L64 4" />
                        </circle>
                      )}
                    </svg>
                    <div className={`flex-1 rounded-[14px] border border-dashed bg-[#070707] p-4 transition-all duration-300 ${gateSim === 'fail' ? 'border-[#F5F5F5]' : 'border-[#333333]'}`}>
                      <p className={`font-mono-label text-[10px] mb-1 ${gateSim === 'fail' ? 'text-[#F5F5F5]' : 'text-[#9A9A9A]'}`}>
                        {B2B_PII_COPY.pipeline.failBranch.label}
                      </p>
                      <p className={`font-display text-[17px] font-medium ${gateSim === 'fail' ? 'text-[#F5F5F5]' : 'text-[#A3A3A3]'}`}>
                        {B2B_PII_COPY.pipeline.failBranch.title}
                      </p>
                      <p className="text-[13px] text-[#9A9A9A] mt-1">
                        {B2B_PII_COPY.pipeline.failBranch.body}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Post-gate stages */}
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {B2B_PII_COPY.pipeline.postGate.map((stage) => (
                  <div
                    key={stage.id}
                    className="rounded-[14px] border border-[#262626] bg-[#0C0C0C] p-4"
                  >
                    <p className="font-mono-label text-[10px] text-[#F5F5F5] mb-1.5">
                      {stage.label}
                    </p>
                    <p className="text-[13px] text-[#9A9A9A]">{stage.detail}</p>
                  </div>
                ))}
              </div>

              <p className="font-mono-label text-[11px] text-[#E5E5E5] text-center pt-2">
                {B2B_PII_COPY.pipeline.caption}
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.1} className="mt-10">
            <RedactionPreview />
          </Reveal>
        </div>
      </section>

      {/* 10 IDENTIFIER CATEGORIES */}
      <section id="categories" className="py-24 md:py-32 px-5 md:px-8">
        <div className="mx-auto max-w-[1200px]">
          <Reveal className="max-w-2xl mb-14">
            <p className="font-mono-label text-[11px] text-[#9A9A9A] mb-4">
              {B2B_PII_COPY.categories.eyebrow}
            </p>
            <h2 className="section-h2 mb-4">{B2B_PII_COPY.categories.heading}</h2>
            <p className="text-[16px] md:text-[18px] text-[#B5B5B5]">
              {B2B_PII_COPY.categories.sub}
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
            {B2B_PII_COPY.categories.items.map((item, idx) => (
              <Reveal key={item.index} delay={(idx % 2) * 0.05}>
                <GlassCard className="h-full" padding="p-6">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <span className="font-mono-label text-[11px] text-[#9A9A9A]">
                      {item.index} / CATEGORY
                    </span>
                    <span className="font-mono text-[10px] text-[#B5B5B5]">{item.tag}</span>
                  </div>
                  <h3 className="font-display text-[20px] font-medium tracking-[-0.02em] text-[#F5F5F5] mb-2">
                    {item.title}
                  </h3>
                  <p className="text-[14px] leading-relaxed text-[#B5B5B5]">
                    <span className="text-[#E5E5E5] font-medium">Why it matters: </span>
                    {item.why}
                  </p>
                </GlassCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* BUILT FOR MESSY TEXT */}
      <section id="messy" className="py-24 md:py-32 px-5 md:px-8 bg-[#050505] border-y border-[#1C1C1C]">
        <div className="mx-auto max-w-[1200px]">
          <Reveal className="max-w-2xl mb-14">
            <p className="font-mono-label text-[11px] text-[#9A9A9A] mb-4">
              {B2B_PII_COPY.messyText.eyebrow}
            </p>
            <h2 className="section-h2 mb-4">{B2B_PII_COPY.messyText.heading}</h2>
            <p className="text-[16px] md:text-[18px] text-[#B5B5B5]">
              {B2B_PII_COPY.messyText.sub}
            </p>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {B2B_PII_COPY.messyText.items.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.06}>
                <GlassCard className="h-full">
                  <p className="font-mono-label text-[10px] text-[#9A9A9A] mb-3">
                    0{idx + 1} / INPUT CHALLENGE
                  </p>
                  <h3 className="font-display text-[22px] font-medium text-[#F5F5F5] mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-[15px] leading-relaxed text-[#B5B5B5]">{item.body}</p>
                </GlassCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* HOW WE TEST */}
      <section id="testing" className="py-24 md:py-32 px-5 md:px-8">
        <div className="mx-auto max-w-[1200px] space-y-10">
          <Reveal className="max-w-2xl">
            <p className="font-mono-label text-[11px] text-[#9A9A9A] mb-4">
              {B2B_PII_COPY.testing.eyebrow}
            </p>
            <h2 className="section-h2 mb-4">{B2B_PII_COPY.testing.heading}</h2>
            <p className="text-[16px] md:text-[18px] text-[#B5B5B5]">
              {B2B_PII_COPY.testing.body}
            </p>
          </Reveal>

          <Reveal>
            <DisclaimerBanner eyebrow="Honest boundary" text={B2B_PII_COPY.testing.honestyLine} />
          </Reveal>

          <div className="pt-2">
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <StatusBadge status="planned" label={B2B_PII_COPY.testing.goalsBadge} />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {B2B_PII_COPY.testing.goals.map((goal, idx) => (
                <Reveal key={goal.metric} delay={idx * 0.05}>
                  <GlassCard className="h-full" padding="p-6">
                    <p className="font-mono-label text-[10px] text-[#9A9A9A] mb-3">
                      {goal.metric}
                    </p>
                    <p className="font-display text-[28px] md:text-[32px] font-medium text-[#F5F5F5] mb-2">
                      {goal.target}
                    </p>
                    <p className="text-[13px] text-[#9A9A9A]">{goal.note}</p>
                  </GlassCard>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* LANGUAGES & TECHNOLOGY */}
      <section id="stack" className="py-24 md:py-32 px-5 md:px-8 bg-[#050505] border-y border-[#1C1C1C]">
        <div className="mx-auto max-w-[1200px] grid grid-cols-1 lg:grid-cols-12 gap-12">
          <Reveal className="lg:col-span-5">
            <p className="font-mono-label text-[11px] text-[#9A9A9A] mb-4">
              {B2B_PII_COPY.languages.eyebrow}
            </p>
            <h2 className="font-display text-[28px] md:text-[34px] font-medium tracking-[-0.03em] text-[#F5F5F5] mb-4">
              {B2B_PII_COPY.languages.languageTitle}
            </h2>
            <StatusBadge status="idea" label={B2B_PII_COPY.languages.languageLabel} className="mb-6" />
            <div className="flex flex-wrap gap-3">
              {B2B_PII_COPY.languages.languages.map((lang) => (
                <span
                  key={lang}
                  className="rounded-full border border-[#3A3A3A] bg-[#0C0C0C] px-4 py-2 text-[14px] text-[#F5F5F5]"
                >
                  {lang}
                </span>
              ))}
            </div>
          </Reveal>

          <Reveal delay={0.08} className="lg:col-span-7">
            <h2 className="font-display text-[28px] md:text-[34px] font-medium tracking-[-0.03em] text-[#F5F5F5] mb-6">
              {B2B_PII_COPY.languages.techTitle}
            </h2>
            <div className="border-t border-[#262626]">
              {B2B_PII_COPY.languages.tech.map((t) => (
                <div
                  key={t.name}
                  className="py-4 border-b border-[#262626] flex flex-col sm:flex-row sm:items-baseline justify-between gap-2"
                >
                  <span className="font-display text-[17px] font-medium text-[#F5F5F5]">
                    {t.name}
                  </span>
                  <span className="text-[14px] text-[#9A9A9A]">{t.role}</span>
                </div>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24 md:py-32 px-5 md:px-8">
        <div className="mx-auto max-w-[1200px]">
          <Reveal className="max-w-2xl mb-12">
            <p className="font-mono-label text-[11px] text-[#9A9A9A] mb-4">
              {B2B_PII_COPY.faqs.eyebrow}
            </p>
            <h2 className="section-h2">{B2B_PII_COPY.faqs.heading}</h2>
          </Reveal>
          <Reveal delay={0.06}>
            <FAQAccordion items={B2B_PII_COPY.faqs.items} />
          </Reveal>
        </div>
      </section>

      <PartnerCTA onOpenContact={onOpenContact} />
    </>
  )
}
