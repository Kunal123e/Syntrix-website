import { ArrowRight } from 'lucide-react'
import { B2C_COPY } from '../content/b2c'
import { SEO_PAGES } from '../content/common'
import { usePageMeta } from '../lib/seo'
import { SpineNav } from '../components/SpineNav'
import { FlowLines } from '../components/FlowLines'
import { GlassCard } from '../components/GlassCard'
import { StatusBadge } from '../components/StatusBadge'
import { PrimaryButton, SecondaryButton } from '../components/Buttons'
import { StepFlow } from '../components/StepFlow'
import { DataTable } from '../components/DataTable'
import { B2CDemo } from '../components/B2CDemo'
import { DisclaimerBanner } from '../components/DisclaimerBanner'
import { PartnerCTA } from '../components/PartnerCTA'
import { Reveal } from '../components/Reveal'

interface B2CPageProps {
  onOpenContact: (topic?: string) => void
}

export function B2CPage({ onOpenContact }: B2CPageProps) {
  usePageMeta(SEO_PAGES.b2c)

  const sections = [
    { id: 'hero', label: 'Intro' },
    { id: 'modes', label: 'Modes' },
    { id: 'how', label: 'How it works' },
    { id: 'demo', label: 'Demo' },
    ...(__SHOW_SYNX__ ? [{ id: 'rewards', label: 'Rewards' }] : []),
    { id: 'consent', label: 'Consent' },
    { id: 'bridge', label: 'B2B link' },
  ]

  const steps = B2C_COPY.howItWorks.steps

  return (
    <>
      <SpineNav sections={sections} />

      {/* HERO — motif: many ribbons converging into one */}
      <section
        id="hero"
        className="relative pt-32 pb-24 md:pt-40 md:pb-28 px-5 md:px-8 overflow-x-clip"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-24 left-0 right-0 opacity-35"
        >
          <FlowLines variant="converge" dotDuration={4.8} />
        </div>

        <div className="relative z-10 mx-auto max-w-[1200px]">
          <div className="max-w-3xl">
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="font-mono-label text-[11px] text-[#9A9A9A]">
                {B2C_COPY.hero.eyebrow}
              </span>
              <StatusBadge status={B2C_COPY.badge} label={B2C_COPY.badgeLabel} />
            </div>

            <h1 className="hero-h1 mb-5">{B2C_COPY.hero.headline}</h1>
            <p className="font-display text-[22px] md:text-[30px] font-medium tracking-[-0.02em] text-[#D4D4D4] mb-6">
              {B2C_COPY.hero.subHeadline}
            </p>
            <p className="text-[16px] md:text-[18px] leading-relaxed text-[#B5B5B5] max-w-2xl mb-9">
              {B2C_COPY.hero.body}
            </p>

            <div className="flex flex-wrap items-center gap-4">
              <PrimaryButton href="#modes">
                {B2C_COPY.hero.primaryCta}
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </PrimaryButton>
              <SecondaryButton onClick={() => onOpenContact(B2C_COPY.hero.secondaryCtaTopic)}>
                {B2C_COPY.hero.secondaryCta}
              </SecondaryButton>
            </div>
          </div>
        </div>
      </section>

      {/* CONTRIBUTION MODES */}
      <section id="modes" className="py-24 md:py-32 px-5 md:px-8 border-t border-[#1C1C1C]">
        <div className="mx-auto max-w-[1200px]">
          <Reveal className="max-w-2xl mb-14">
            <p className="font-mono-label text-[11px] text-[#9A9A9A] mb-4">
              {B2C_COPY.modes.eyebrow}
            </p>
            <h2 className="section-h2">{B2C_COPY.modes.heading}</h2>
          </Reveal>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {B2C_COPY.modes.items.map((mode, idx) => (
              <Reveal key={mode.id} delay={idx * 0.06}>
                <GlassCard className="h-full flex flex-col">
                  <p className="font-mono-label text-[11px] text-[#9A9A9A] mb-3">
                    {mode.index} / MODE
                  </p>
                  <h3 className="font-display text-[26px] font-medium tracking-[-0.025em] text-[#F5F5F5] mb-3">
                    {mode.title}
                  </h3>
                  <p className="text-[15px] leading-relaxed text-[#B5B5B5] mb-6">
                    {mode.short}
                  </p>
                  <ul className="space-y-2 border-t border-[#262626] pt-5 mb-5 text-[14px] text-[#D4D4D4]">
                    {mode.checks.map((check) => (
                      <li key={check} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1 w-1 rounded-full bg-[#F5F5F5] shrink-0" aria-hidden="true" />
                        <span>{check}</span>
                      </li>
                    ))}
                  </ul>
                  <p className="mt-auto text-[13px] text-[#9A9A9A] leading-relaxed">{mode.note}</p>
                </GlassCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section id="how" className="py-24 md:py-32 px-5 md:px-8 bg-[#050505] border-y border-[#1C1C1C]">
        <div className="mx-auto max-w-[1200px]">
          <Reveal className="max-w-2xl mb-16">
            <p className="font-mono-label text-[11px] text-[#9A9A9A] mb-4">
              {B2C_COPY.howItWorks.eyebrow}
            </p>
            <h2 className="section-h2">{B2C_COPY.howItWorks.heading}</h2>
          </Reveal>

          <StepFlow steps={steps} mirror />

          {/* Not every submission is approved */}
          <Reveal className="mt-20">
            <GlassCard>
              <div className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center">
                <div className="md:col-span-5">
                  <p className="font-mono-label text-[11px] text-[#9A9A9A] mb-3">
                    {B2C_COPY.qualityMatters.eyebrow}
                  </p>
                  <h3 className="font-display text-[26px] md:text-[32px] font-medium tracking-[-0.03em] text-[#F5F5F5]">
                    {B2C_COPY.qualityMatters.heading}
                  </h3>
                </div>
                <div className="md:col-span-7 md:border-l md:border-[#262626] md:pl-8 space-y-3">
                  <p className="text-[16px] leading-relaxed text-[#B5B5B5]">
                    {B2C_COPY.qualityMatters.body}
                  </p>
                  <p className="font-medium text-[15px] text-[#F5F5F5]">
                    {B2C_COPY.qualityMatters.emphasis}
                  </p>
                </div>
              </div>
            </GlassCard>
          </Reveal>
        </div>
      </section>

      {/* INTERACTIVE DEMO */}
      <section id="demo" className="py-24 md:py-32 px-5 md:px-8">
        <div className="mx-auto max-w-[1200px]">
          <Reveal className="max-w-2xl mb-12">
            <p className="font-mono-label text-[11px] text-[#9A9A9A] mb-4">
              {B2C_COPY.demo.eyebrow}
            </p>
            <h2 className="section-h2">{B2C_COPY.demo.heading}</h2>
          </Reveal>
          <Reveal delay={0.06}>
            <B2CDemo />
          </Reveal>
        </div>
      </section>

      {/* PLANNED REWARD RULES + SYNX BOX (hidden if __SHOW_SYNX__ === false) */}
      {__SHOW_SYNX__ && B2C_COPY.rewards && (
        <section id="rewards" className="py-24 md:py-32 px-5 md:px-8 bg-[#050505] border-y border-[#1C1C1C]">
          <div className="mx-auto max-w-[1200px] space-y-10">
            <Reveal className="max-w-2xl">
              <p className="font-mono-label text-[11px] text-[#9A9A9A] mb-4">
                {B2C_COPY.rewards.eyebrow}
              </p>
              <div className="flex flex-wrap items-center gap-4 mb-4">
                <h2 className="section-h2">{B2C_COPY.rewards.heading}</h2>
              </div>
              <StatusBadge status="planned" label={B2C_COPY.rewards.badgeLabel} />
            </Reveal>

            <Reveal delay={0.06}>
              <DataTable
                caption="Planned SYNX reward rules"
                columns={B2C_COPY.rewards.columns}
                rows={B2C_COPY.rewards.rows}
              />
            </Reveal>

            <p className="text-[16px] font-medium text-[#F5F5F5]">
              {B2C_COPY.rewards.ruleLine}
            </p>

            <Reveal delay={0.08}>
              <DisclaimerBanner
                eyebrow={B2C_COPY.rewards.synxBoxTitle}
                text={B2C_COPY.rewards.synxBoxBody}
              />
            </Reveal>
          </div>
        </section>
      )}

      {/* CONSENT & PRIVACY */}
      <section id="consent" className="py-24 md:py-32 px-5 md:px-8">
        <div className="mx-auto max-w-[1200px]">
          <Reveal className="max-w-2xl mb-14">
            <p className="font-mono-label text-[11px] text-[#9A9A9A] mb-4">
              {B2C_COPY.consent.eyebrow}
            </p>
            <h2 className="section-h2 mb-5">{B2C_COPY.consent.heading}</h2>
            <p className="text-[17px] text-[#E5E5E5]">{B2C_COPY.consent.lead}</p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {B2C_COPY.consent.items.map((item, idx) => (
              <Reveal key={item.title} delay={idx * 0.05}>
                <GlassCard className="h-full">
                  <p className="font-mono-label text-[10px] text-[#9A9A9A] mb-3">
                    0{idx + 1} / SAFEGUARD
                  </p>
                  <h3 className="font-display text-[20px] font-medium text-[#F5F5F5] mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-[14px] md:text-[15px] leading-relaxed text-[#B5B5B5]">
                    {item.body}
                  </p>
                </GlassCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* HOW B2C CONNECTS TO B2B */}
      <section id="bridge" className="py-24 md:py-32 px-5 md:px-8 bg-[#050505] border-y border-[#1C1C1C]">
        <div className="mx-auto max-w-[1200px]">
          <Reveal className="max-w-2xl mb-14">
            <p className="font-mono-label text-[11px] text-[#9A9A9A] mb-4">
              {B2C_COPY.b2bBridge.eyebrow}
            </p>
            <h2 className="section-h2 mb-4">{B2C_COPY.b2bBridge.heading}</h2>
            <p className="text-[16px] md:text-[18px] text-[#E5E5E5]">
              {B2C_COPY.b2bBridge.lead}
            </p>
          </Reveal>

          <div className="grid grid-cols-1 md:grid-cols-5 gap-4 items-stretch mb-8">
            {B2C_COPY.b2bBridge.stages.map((stage, idx) => (
              <Reveal key={stage.label} delay={idx * 0.05}>
                <div className="h-full rounded-[16px] border border-[#262626] bg-[#0C0C0C] p-5 flex flex-col">
                  <p className="font-mono-label text-[10px] text-[#9A9A9A] mb-3">
                    0{idx + 1}
                  </p>
                  <h3 className="font-display text-[16px] font-medium text-[#F5F5F5] mb-2">
                    {stage.label}
                  </h3>
                  <p className="text-[13px] leading-relaxed text-[#B5B5B5]">{stage.body}</p>
                </div>
              </Reveal>
            ))}
          </div>

          <p className="text-[14px] text-[#9A9A9A] max-w-2xl">{B2C_COPY.b2bBridge.note}</p>

          <div className="mt-10 pt-10 border-t border-[#262626] flex flex-wrap items-center justify-between gap-6">
            <div>
              <p className="font-display text-[24px] md:text-[28px] font-medium text-[#F5F5F5]">
                Interested in contributing?
              </p>
              <p className="text-[15px] text-[#9A9A9A] mt-1">
                Join the waitlist (18+ only confirmation required in the form).
              </p>
            </div>
            <PrimaryButton onClick={() => onOpenContact(B2C_COPY.hero.secondaryCtaTopic)}>
              {B2C_COPY.hero.secondaryCta}
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </PrimaryButton>
          </div>
        </div>
      </section>

      <PartnerCTA onOpenContact={onOpenContact} />
    </>
  )
}
