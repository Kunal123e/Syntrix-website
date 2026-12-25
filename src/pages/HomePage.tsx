import { lazy, Suspense, useEffect, useRef, useState, type ReactNode } from 'react'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { HOME_COPY } from '../content/home'
import { SEO_PAGES } from '../content/common'
import { usePageMeta } from '../lib/seo'
import { HeroRing } from '../components/HeroRing'
import { SpineNav } from '../components/SpineNav'
import { FlowLines } from '../components/FlowLines'
import { GlassCard } from '../components/GlassCard'
import { PrimaryButton, SecondaryButton } from '../components/Buttons'
import { StatusBadge } from '../components/StatusBadge'
import { PartnerCTA } from '../components/PartnerCTA'
import { Reveal } from '../components/Reveal'
import { ModuleMiniIllustration } from '../components/ModuleMiniIllustration'
import { AudienceSwitcher } from '../components/AudienceSwitcher'

// Lazy-load below-the-fold and interactive home sections with fixed-height placeholders for low CLS.
const EcosystemDiagram = lazy(() =>
  import('../components/EcosystemDiagram').then((mod) => ({ default: mod.EcosystemDiagram }))
)
const DataTable = lazy(() =>
  import('../components/DataTable').then((mod) => ({ default: mod.DataTable }))
)
const HomeTeamSection = lazy(() =>
  import('../components/HomeTeamSection').then((mod) => ({ default: mod.HomeTeamSection }))
)

function BelowFold({
  children,
  fallback,
}: {
  children: ReactNode
  fallback: ReactNode
}) {
  const ref = useRef<HTMLDivElement>(null)
  const [mount, setMount] = useState(
    () => typeof window !== 'undefined' && !('IntersectionObserver' in window)
  )

  useEffect(() => {
    if (mount) return
    const el = ref.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setMount(true)
          io.disconnect()
        }
      },
      { rootMargin: '500px 0px' }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [mount])

  return <div ref={ref}>{mount ? <Suspense fallback={fallback}>{children}</Suspense> : fallback}</div>
}

interface HomePageProps {
  onOpenContact: (topic?: string) => void
}

const SECTIONS = [
  { id: 'hero', label: 'Intro' },
  { id: 'problem', label: 'Problem' },
  { id: 'ecosystem', label: 'Ecosystem' },
  { id: 'modules', label: 'Modules' },
  { id: 'principles', label: 'Principles' },
  { id: 'status', label: 'Status' },
  { id: 'team', label: 'Team' },
]

const HERO_STEPS = [
  {
    num: '01',
    title: 'Collect',
    body: 'Gather documents, surveys, reports and images with clear permission.',
  },
  {
    num: '02',
    title: 'Verify',
    body: 'Check quality, scrub identifiers and keep a qualified human in review.',
  },
  {
    num: '03',
    title: 'Prepare',
    body: 'Structure approved outputs cleanly for spreadsheets and AI workflows.',
  },
]

const MODULE_BENTO: { span: string; kind: 'b2c' | 'pii' | 'cbc' | 'xray' }[] = [
  { span: 'lg:col-span-7', kind: 'b2c' },
  { span: 'lg:col-span-5', kind: 'pii' },
  { span: 'lg:col-span-5', kind: 'cbc' },
  { span: 'lg:col-span-7', kind: 'xray' },
]

export function HomePage({ onOpenContact }: HomePageProps) {
  usePageMeta(SEO_PAGES.home)

  return (
    <>
      <SpineNav sections={SECTIONS} />

      {/* HERO — "the gate": logo ring bleeds off right edge with full-height vertical spine */}
      <section
        id="hero"
        className="hero-gate-section relative min-h-[100svh] pt-20 pb-8 md:pt-24 md:pb-10 px-5 md:px-8 flex flex-col justify-between overflow-x-clip bg-[var(--bg)]"
      >
        {/* Faint radial dot grid, inline SVG grain (< 6%), and 2 very faint FlowLines */}
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 hero-dot-grid" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-0 hero-grain" />
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 top-[22%] opacity-[0.10]">
          <FlowLines variant="wave" animateDot={false} drawOnView={false} />
        </div>
        <div aria-hidden="true" className="pointer-events-none absolute inset-x-0 bottom-[16%] opacity-[0.07]">
          <FlowLines variant="divider" animateDot={false} drawOnView={false} />
        </div>

        {/* Full-height 1px vertical hairline spine through the ring centre (desktop) */}
        <div
          aria-hidden="true"
          className="pointer-events-none hidden lg:block absolute top-0 bottom-0 left-[79%] xl:left-[81%] w-px overflow-hidden z-[5]"
        >
          <div className="w-full h-full bg-gradient-to-b from-transparent via-white/25 to-transparent" />
          <span className="animate-spine-dot absolute top-0 -left-[2.5px] h-1.5 w-1.5 rounded-full bg-[var(--accent)] shadow-[0_0_12px_var(--accent-glow)]" />
        </div>

        {/* Main 2-column gate stage */}
        <div className="relative z-10 mx-auto max-w-[1200px] w-full flex-1 flex items-center py-4 lg:py-2">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-6 items-center w-full">
            {/* LEFT (~7/12) */}
            <div className="lg:col-span-7 text-left order-2 lg:order-1">
              <p className="section-eyebrow mb-4 md:mb-5">
                {HOME_COPY.hero.monoStrip.join(' / ')}
              </p>

              <h1
                className="hero-gate-h1 font-display font-bold tracking-[-0.04em] leading-[0.96] text-[var(--text)] mb-5"
                style={{ fontSize: 'clamp(2.55rem, 5.4vw, 5.15rem)' }}
              >
                Real-world data,
                <br />
                made{' '}
                <span className="relative inline-block text-[var(--accent)]">
                  AI-lab-ready.
                  <svg
                    aria-hidden="true"
                    viewBox="0 0 320 14"
                    fill="none"
                    preserveAspectRatio="none"
                    className="pointer-events-none absolute left-0 -bottom-1.5 w-full h-3 overflow-visible"
                  >
                    <path
                      d="M2 8 C86 2, 224 12, 318 6"
                      pathLength={100}
                      stroke="var(--accent)"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      className="hero-line-draw"
                    />
                    <path
                      d="M8 12 C96 7, 230 14, 312 10"
                      pathLength={100}
                      stroke="var(--accent)"
                      strokeOpacity="0.4"
                      strokeWidth="1"
                      strokeLinecap="round"
                      className="hero-line-draw"
                      style={{ animationDelay: '120ms' }}
                    />
                  </svg>
                </span>
              </h1>

              <p className="hero-gate-sub text-[16px] md:text-[18px] leading-relaxed text-[var(--muted)] max-w-xl mb-6">
                {HOME_COPY.hero.sub}
              </p>

              <div className="hero-gate-ctas flex flex-col sm:flex-row sm:flex-wrap items-stretch sm:items-center gap-3.5 mb-4">
                <PrimaryButton href="#ecosystem" className="w-full sm:w-auto">
                  {HOME_COPY.hero.primaryCta}
                  <ArrowRight className="w-4 h-4" aria-hidden="true" />
                </PrimaryButton>
                <SecondaryButton
                  onClick={() => onOpenContact('Diagnostic lab pilot')}
                  className="w-full sm:w-auto"
                >
                  {HOME_COPY.hero.secondaryCta}
                </SecondaryButton>
              </div>

              <p className="font-mono-label text-[10.5px] text-[var(--muted)]">
                {HOME_COPY.hero.stageLine}
              </p>

              <div className="hero-gate-switcher">
                <AudienceSwitcher onOpenContact={onOpenContact} align="left" />
              </div>
            </div>

            {/* RIGHT (~5/12): existing HeroRing scaled large and bleeding slightly off right edge */}
            <div className="lg:col-span-5 order-1 lg:order-2 flex items-center justify-center lg:justify-end">
              <div className="hero-gate-ring-wrap flex items-center justify-center lg:translate-x-[22%] xl:translate-x-[28%] py-2 lg:py-0">
                <HeroRing size="gate" showHairlines={false} />
              </div>
            </div>
          </div>
        </div>

        {/* Bottom of hero, still above the fold: 3 compact step tiles */}
        <div className="hero-gate-steps relative z-10 mx-auto max-w-[1200px] w-full pt-5 lg:pt-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
            {HERO_STEPS.map((step) => (
              <div
                key={step.num}
                className="step-tile rounded-[14px] px-4 py-3.5 flex items-start gap-3.5"
              >
                <span className="font-mono-label text-[11px] text-[var(--accent)] pt-0.5 shrink-0">
                  {step.num}
                </span>
                <div className="min-w-0">
                  <p className="font-display text-[15px] font-medium text-[var(--text)] leading-snug">
                    {step.title}
                  </p>
                  <p className="text-[12.5px] leading-relaxed text-[var(--muted)] mt-0.5">
                    {step.body}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-[1200px] px-5 md:px-8" aria-hidden="true">
        <FlowLines variant="divider" className="opacity-50" />
      </div>

      {/* PROBLEM — asymmetric 2x2 with large white mono numerals */}
      <section id="problem" className="py-24 md:py-32 px-5 md:px-8">
        <div className="mx-auto max-w-[1200px]">
          <Reveal className="max-w-2xl mb-14 md:mb-16">
            <p className="section-eyebrow mb-4">{HOME_COPY.problem.eyebrow}</p>
            <h2 className="section-h2 mb-5">
              Raw real-world data is{' '}
              <span className="text-white font-semibold underline decoration-white/75 decoration-[2px] underline-offset-[6px]">
                rarely usable
              </span>{' '}
              as it arrives.
            </h2>
            <p className="text-[16px] md:text-[18px] text-[var(--muted)]">
              {HOME_COPY.problem.sub}
            </p>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 md:gap-6">
            {HOME_COPY.problem.cards.map((card, idx) => {
              const span =
                idx === 0 || idx === 3 ? 'lg:col-span-7' : 'lg:col-span-5'
              return (
                <Reveal key={card.index} delay={idx * 0.06} className={span}>
                  <GlassCard className="h-full" padding="p-7 md:p-9">
                    <div className="flex items-start justify-between gap-4 mb-6">
                      <span className="font-mono text-[42px] md:text-[54px] font-medium leading-none tracking-[-0.04em] text-[var(--accent)] tabular">
                        {card.index}
                      </span>
                      <span className="font-mono-label text-[10px] text-[var(--muted)] pt-2">
                        GAP
                      </span>
                    </div>
                    <h3 className="font-display text-[23px] md:text-[27px] font-medium tracking-[-0.025em] text-[var(--text)] mb-3">
                      {card.title}
                    </h3>
                    <p className="text-[15px] md:text-[16px] leading-relaxed text-[var(--muted)] max-w-xl">
                      {card.body}
                    </p>
                  </GlassCard>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* INTERACTIVE ECOSYSTEM DIAGRAM */}
      <section id="ecosystem" className="py-24 md:py-32 px-5 md:px-8 bg-[var(--surface)] border-y border-[var(--border)]">
        <div className="mx-auto max-w-[1200px]">
          <Reveal className="max-w-2xl mb-12 md:mb-14">
            <p className="section-eyebrow mb-4">{HOME_COPY.ecosystem.eyebrow}</p>
            <h2 className="section-h2 mb-5">
              One spine connecting{' '}
              <span className="text-white font-semibold underline decoration-white/75 decoration-[2px] underline-offset-[6px]">
                collection, protection,
              </span>{' '}
              and preparation.
            </h2>
            <p className="text-[16px] md:text-[18px] text-[var(--muted)]">
              {HOME_COPY.ecosystem.sub}
            </p>
          </Reveal>

          <BelowFold
            fallback={
              <div
                className="min-h-[540px] lg:min-h-[480px] rounded-[20px] border border-[var(--border)] bg-[var(--surface)]"
                aria-hidden="true"
              />
            }
          >
            <EcosystemDiagram />
          </BelowFold>
        </div>
      </section>

      {/* MODULES — 12-column BENTO grid with abstract looping mini-illustrations */}
      <section id="modules" className="py-24 md:py-32 px-5 md:px-8">
        <div className="mx-auto max-w-[1200px]">
          <Reveal className="max-w-2xl mb-14 md:mb-16">
            <p className="section-eyebrow mb-4">{HOME_COPY.modules.eyebrow}</p>
            <h2 className="section-h2">
              Four focused modules.{' '}
              <span className="text-white font-semibold underline decoration-white/75 decoration-[2px] underline-offset-[6px]">
                Honest maturity.
              </span>
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 md:gap-6">
            {HOME_COPY.modules.items.map((mod, idx) => {
              const cfg = MODULE_BENTO[idx] ?? { span: 'lg:col-span-6', kind: 'b2c' as const }
              return (
                <Reveal key={mod.index} delay={(idx % 2) * 0.05} className={cfg.span}>
                  <GlassCard className="h-full" padding="p-6 md:p-8">
                    <div className="flex flex-col h-full gap-5">
                      <div className="flex flex-wrap items-center justify-between gap-3">
                        <span className="font-mono-label text-[10.5px] text-[var(--accent)]">
                          {mod.index} / MODULE
                        </span>
                        <StatusBadge status={mod.badge} label={mod.badgeLabel} />
                      </div>

                      <ModuleMiniIllustration kind={cfg.kind} />

                      <div>
                        <h3 className="font-display text-[24px] md:text-[30px] font-medium tracking-[-0.03em] text-[var(--text)] mb-2.5">
                          {mod.title}
                        </h3>
                        <p className="text-[14.5px] md:text-[15.5px] leading-relaxed text-[var(--muted)]">
                          {mod.summary}
                        </p>
                      </div>

                      <div className="mt-auto pt-1">
                        <SecondaryButton to={mod.to} size="sm">
                          {mod.cta}
                          <ArrowRight className="w-3.5 h-3.5" aria-hidden="true" />
                        </SecondaryButton>
                      </div>
                    </div>
                  </GlassCard>
                </Reveal>
              )
            })}
          </div>
        </div>
      </section>

      {/* PRINCIPLES — ONE inverted full-bleed white paper section (hard 1px edge, no gradients) */}
      <section id="principles" className="section-paper py-24 md:py-32 px-5 md:px-8">
        <div className="mx-auto max-w-[1200px]">
          <Reveal className="max-w-2xl mb-14 md:mb-16">
            <p className="section-eyebrow mb-4">{HOME_COPY.principles.eyebrow}</p>
            <h2 className="section-h2">
              Rules we build into{' '}
              <span className="text-[#0A0A0A] font-semibold underline decoration-[#0A0A0A] decoration-[2px] underline-offset-[6px]">
                the architecture.
              </span>
            </h2>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
            {HOME_COPY.principles.items.map((item, idx) => (
              <Reveal key={item.index} delay={idx * 0.05}>
                <div className="h-full border-t border-[var(--ink)] pt-6 flex flex-col">
                  <span className="inline-flex items-center self-start rounded-full bg-[#0A0A0A] text-[#FFFFFF] px-3 py-1 font-mono-label text-[11px] font-medium mb-5">
                    {item.index}
                  </span>
                  <h3 className="font-display text-[21px] md:text-[23px] font-medium tracking-[-0.025em] mb-3">
                    {item.title}
                  </h3>
                  <p className="text-[14.5px] md:text-[15.5px] leading-relaxed text-[#2B2B2B]">
                    {item.body}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* STATUS BOARD */}
      <section id="status" className="py-24 md:py-32 px-5 md:px-8 bg-[var(--surface)]">
        <div className="mx-auto max-w-[1200px]">
          <Reveal className="max-w-2xl mb-10">
            <p className="section-eyebrow mb-4">{HOME_COPY.statusBoard.eyebrow}</p>
            <h2 className="section-h2 mb-4">
              Current build state,{' '}
              <span className="text-white font-semibold underline decoration-white/75 decoration-[2px] underline-offset-[6px]">
                plainly stated.
              </span>
            </h2>
            <p className="text-[16px] md:text-[18px] text-[var(--muted)]">
              {HOME_COPY.statusBoard.sub}
            </p>
          </Reveal>

          <Reveal delay={0.04} className="flex flex-wrap items-center gap-2.5 mb-6">
            <span className="font-mono-label text-[10px] text-[var(--muted)] mr-2">Legend:</span>
            <StatusBadge status="prototype" label="Prototype" />
            <StatusBadge status="planned" label="Planned" />
            <StatusBadge status="idea" label="Idea" />
          </Reveal>

          <Suspense
            fallback={
              <div
                className="min-h-[300px] rounded-[20px] border border-[var(--border)] bg-[var(--surface)]"
                aria-hidden="true"
              />
            }
          >
            <DataTable
              caption="Syntrix module build status"
              columns={HOME_COPY.statusBoard.columns}
              rows={HOME_COPY.statusBoard.rows.map((r) => [
                <Link
                  key={r.module}
                  to={r.to}
                  className="hover:text-[var(--accent)] hover:underline underline-offset-4 decoration-[var(--accent)]/60 transition-colors"
                >
                  {r.module}
                </Link>,
                <StatusBadge key={`${r.module}-badge`} status={r.status} label={r.badgeLabel} />,
                r.note,
              ])}
            />
          </Suspense>
        </div>
      </section>

      {/* TEAM & BUILD HORIZON */}
      <div id="team">
        <BelowFold
          fallback={
            <section
              className="min-h-[680px] py-24 md:py-32 px-5 md:px-8 border-t border-[var(--border)]"
              aria-hidden="true"
            />
          }
        >
          <HomeTeamSection />
        </BelowFold>
      </div>

      <PartnerCTA onOpenContact={onOpenContact} />
    </>
  )
}
