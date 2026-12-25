import { XRAY_COPY } from '../content/xray'
import { SEO_PAGES } from '../content/common'
import { usePageMeta } from '../lib/seo'
import { SpineNav } from '../components/SpineNav'
import { GlassCard } from '../components/GlassCard'
import { StatusBadge } from '../components/StatusBadge'
import { DisclaimerBanner } from '../components/DisclaimerBanner'
import { StepFlow } from '../components/StepFlow'
import { XrayDemo } from '../components/XrayDemo'
import { FAQAccordion } from '../components/FAQAccordion'
import { PartnerCTA } from '../components/PartnerCTA'
import { Reveal } from '../components/Reveal'

interface XrayPageProps {
  onOpenContact: (topic?: string) => void
}

const SECTIONS = [
  { id: 'hero', label: 'Intro' },
  { id: 'how', label: 'How it works' },
  { id: 'demo', label: 'Demo panel' },
  { id: 'boundaries', label: 'Lab & limits' },
  { id: 'privacy', label: 'Privacy' },
  { id: 'status', label: 'Status' },
  { id: 'faq', label: 'FAQ' },
]

export function XrayPage({ onOpenContact }: XrayPageProps) {
  usePageMeta(SEO_PAGES.xray)

  return (
    <>
      <SpineNav sections={SECTIONS} />

      {/* HERO — motif: ring as a scanning lens with specular highlight sweeping */}
      <section
        id="hero"
        className="relative pt-32 pb-24 md:pt-40 md:pb-28 px-5 md:px-8 overflow-x-clip"
      >
        <div className="mx-auto max-w-[1200px] grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-8">
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="font-mono-label text-[11px] text-[#9A9A9A]">
                {XRAY_COPY.title}
              </span>
              <StatusBadge status={XRAY_COPY.badge} label={XRAY_COPY.badgeLabel} />
            </div>

            <h1 className="hero-h1 mb-6">{XRAY_COPY.headline}</h1>
            <p className="text-[17px] md:text-[19px] leading-relaxed text-[#B5B5B5] max-w-2xl mb-8">
              {XRAY_COPY.summary}
            </p>
            <DisclaimerBanner eyebrow="Concept preview notice" text={XRAY_COPY.banner} className="max-w-xl" />
          </div>

          {/* Sweeping scanning lens ring motif */}
          <div className="lg:col-span-4 flex items-center justify-center py-6">
            <div className="relative w-56 h-56 md:w-64 md:h-64 flex items-center justify-center" aria-hidden="true">
              <div className="absolute inset-0 rounded-full border border-[#3A3A3A]" />
              <div
                className="absolute inset-0 rounded-full animate-lens-sweep"
                style={{
                  background:
                    'conic-gradient(from 0deg, transparent 0deg, rgba(255,255,255,0.8) 20deg, transparent 54deg, transparent 180deg, rgba(255,255,255,0.5) 198deg, transparent 230deg)',
                  WebkitMask: 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)',
                  WebkitMaskComposite: 'xor',
                  maskComposite: 'exclude',
                  padding: '1.5px',
                }}
              />
              <div className="w-36 h-36 rounded-full border border-dashed border-[#525252] flex items-center justify-center bg-[#070707]">
                <span className="font-mono-label text-[10px] text-[#CCCCCC] text-center px-3">
                  SCANNING LENS
                </span>
              </div>
              <div className="hairline-v-top absolute -top-10 h-10 left-1/2 -translate-x-1/2" />
              <div className="hairline-v-bottom absolute -bottom-10 h-10 left-1/2 -translate-x-1/2" />
            </div>
          </div>
        </div>
      </section>

      {/* 7-STEP HOW IT WORKS */}
      <section id="how" className="py-24 md:py-32 px-5 md:px-8 border-t border-[#1C1C1C]">
        <div className="mx-auto max-w-[1200px]">
          <Reveal className="max-w-2xl mb-16">
            <p className="font-mono-label text-[11px] text-[#9A9A9A] mb-4">
              {XRAY_COPY.howItWorks.eyebrow}
            </p>
            <h2 className="section-h2">{XRAY_COPY.howItWorks.heading}</h2>
          </Reveal>
          <StepFlow steps={XRAY_COPY.howItWorks.steps} mirror />
        </div>
      </section>

      {/* DEMO PANEL */}
      <section id="demo" className="py-24 md:py-32 px-5 md:px-8 bg-[#050505] border-y border-[#1C1C1C]">
        <div className="mx-auto max-w-[1200px]">
          <Reveal className="max-w-2xl mb-12">
            <p className="font-mono-label text-[11px] text-[#9A9A9A] mb-4">
              {XRAY_COPY.demo.eyebrow}
            </p>
            <h2 className="section-h2">{XRAY_COPY.demo.heading}</h2>
          </Reveal>
          <Reveal delay={0.06}>
            <XrayDemo />
          </Reveal>
        </div>
      </section>

      {/* WHAT IT DOES FOR A LAB / WHAT IT DOES NOT DO */}
      <section id="boundaries" className="py-24 md:py-32 px-5 md:px-8">
        <div className="mx-auto max-w-[1200px] grid grid-cols-1 lg:grid-cols-2 gap-6">
          <Reveal>
            <GlassCard className="h-full">
              <p className="font-mono-label text-[11px] text-[#9A9A9A] mb-3">
                {XRAY_COPY.forLab.eyebrow}
              </p>
              <h2 className="font-display text-[28px] md:text-[32px] font-medium tracking-[-0.03em] text-[#F5F5F5] mb-6">
                {XRAY_COPY.forLab.heading}
              </h2>
              <ul className="space-y-4">
                {XRAY_COPY.forLab.items.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[15px] md:text-[16px] text-[#D4D4D4]">
                    <span className="mt-2 h-1.5 w-1.5 rounded-full bg-[#F5F5F5] shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </GlassCard>
          </Reveal>

          <Reveal delay={0.08}>
            <GlassCard className="h-full">
              <p className="font-mono-label text-[11px] text-[#9A9A9A] mb-3">
                {XRAY_COPY.notDo.eyebrow}
              </p>
              <h2 className="font-display text-[28px] md:text-[32px] font-medium tracking-[-0.03em] text-[#F5F5F5] mb-6">
                {XRAY_COPY.notDo.heading}
              </h2>
              <ul className="space-y-4">
                {XRAY_COPY.notDo.items.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-[15px] md:text-[16px] text-[#B5B5B5]">
                    <span className="mt-2 h-px w-3 bg-[#9A9A9A] shrink-0" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </GlassCard>
          </Reveal>
        </div>
      </section>

      {/* PRIVACY AND SAFETY */}
      <section id="privacy" className="py-24 md:py-32 px-5 md:px-8 bg-[#050505] border-y border-[#1C1C1C]">
        <div className="mx-auto max-w-[1200px]">
          <Reveal className="max-w-2xl mb-12">
            <p className="font-mono-label text-[11px] text-[#9A9A9A] mb-4">
              {XRAY_COPY.privacy.eyebrow}
            </p>
            <h2 className="section-h2">{XRAY_COPY.privacy.heading}</h2>
          </Reveal>
          <div className="border-t border-[#262626]">
            {XRAY_COPY.privacy.items.map((item, idx) => (
              <Reveal key={item} delay={idx * 0.04}>
                <div className="py-5 border-b border-[#262626] flex items-baseline gap-5">
                  <span className="font-mono-label text-[11px] text-[#9A9A9A] shrink-0">
                    0{idx + 1}
                  </span>
                  <p className="text-[16px] md:text-[18px] text-[#E5E5E5]">{item}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CURRENT STATUS (including the 4 things needed before real patient use) */}
      <section id="status" className="py-24 md:py-32 px-5 md:px-8">
        <div className="mx-auto max-w-[1200px] space-y-10">
          <Reveal className="max-w-3xl">
            <p className="font-mono-label text-[11px] text-[#9A9A9A] mb-4">
              {XRAY_COPY.status.eyebrow}
            </p>
            <div className="flex flex-wrap items-center gap-4 mb-5">
              <h2 className="section-h2">{XRAY_COPY.status.heading}</h2>
              <StatusBadge status={XRAY_COPY.badge} label={XRAY_COPY.badgeLabel} />
            </div>
            <p className="text-[16px] md:text-[18px] leading-relaxed text-[#B5B5B5]">
              {XRAY_COPY.status.body}
            </p>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {XRAY_COPY.status.requirements.map((req, idx) => (
              <Reveal key={req.index} delay={idx * 0.05}>
                <GlassCard className="h-full" padding="p-6">
                  <p className="font-mono-label text-[10px] text-[#9A9A9A] mb-3">
                    {req.index} / REQUIRED
                  </p>
                  <p className="text-[15px] leading-relaxed text-[#F5F5F5]">{req.label}</p>
                </GlassCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section id="faq" className="py-24 md:py-32 px-5 md:px-8 bg-[#050505] border-y border-[#1C1C1C]">
        <div className="mx-auto max-w-[1200px]">
          <Reveal className="max-w-2xl mb-12">
            <p className="font-mono-label text-[11px] text-[#9A9A9A] mb-4">
              {XRAY_COPY.faqs.eyebrow}
            </p>
            <h2 className="section-h2">{XRAY_COPY.faqs.heading}</h2>
          </Reveal>
          <Reveal delay={0.06}>
            <FAQAccordion items={XRAY_COPY.faqs.items} />
          </Reveal>
        </div>
      </section>

      <PartnerCTA onOpenContact={onOpenContact} />
    </>
  )
}
