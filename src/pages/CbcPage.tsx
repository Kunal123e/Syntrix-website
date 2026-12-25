import { ArrowRight, Play } from 'lucide-react'
import { CBC_COPY } from '../content/cbc'
import { SEO_PAGES } from '../content/common'
import { SITE_CONFIG } from '../siteConfig'
import { usePageMeta } from '../lib/seo'
import { SpineNav } from '../components/SpineNav'
import { FlowLines } from '../components/FlowLines'
import { GlassCard } from '../components/GlassCard'
import { StatusBadge } from '../components/StatusBadge'
import { PrimaryButton, SecondaryButton } from '../components/Buttons'
import { StepFlow } from '../components/StepFlow'
import { DataTable } from '../components/DataTable'
import { PdfToSheetDemo } from '../components/PdfToSheetDemo'
import { CbcReviewCard } from '../components/CbcReviewCard'
import { DisclaimerBanner } from '../components/DisclaimerBanner'
import { FAQAccordion } from '../components/FAQAccordion'
import { ContactForm } from '../components/ContactForm'
import { Reveal } from '../components/Reveal'

interface CbcPageProps {
  onOpenPrivacy: () => void
}

const SECTIONS = [
  { id: 'hero', label: 'Intro' },
  { id: 'video', label: 'Demo' },
  { id: 'problem', label: 'Problem' },
  { id: 'how', label: 'How it works' },
  { id: 'reads', label: 'What it reads' },
  { id: 'features', label: 'Features' },
  { id: 'safety', label: 'Safety' },
  { id: 'roadmap', label: 'Roadmap' },
  { id: 'who', label: 'Who it is for' },
  { id: 'pilot', label: 'Pilot' },
  { id: 'faq', label: 'FAQ' },
  { id: 'contact', label: 'Contact' },
]

/**
 * Follows section 17 order strictly:
 * hero, [15-SECOND DEMO VIDEO] placeholder right under hero, problem,
 * how it works (6 steps), what we read, features (8 cards), safety & control,
 * today and coming later, who it is for, pilot offer, FAQ, contact form, footer (global).
 */
export function CbcPage({ onOpenPrivacy }: CbcPageProps) {
  usePageMeta(SEO_PAGES.cbc)

  return (
    <>
      <SpineNav sections={SECTIONS} />

      {/* 1. HERO — motif: ribbon from a PDF page into spreadsheet rows */}
      <section
        id="hero"
        className="relative pt-32 pb-20 md:pt-40 md:pb-24 px-5 md:px-8 overflow-x-clip"
      >
        <div className="mx-auto max-w-[1200px] grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7">
            <div className="flex flex-wrap items-center gap-3 mb-6">
              <span className="font-mono-label text-[11px] text-[#9A9A9A]">
                {CBC_COPY.hero.eyebrow}
              </span>
              <StatusBadge status={CBC_COPY.badge} label={CBC_COPY.badgeLabel} />
            </div>

            <h1 className="hero-h1 mb-6">{CBC_COPY.hero.headline}</h1>
            <p className="text-[17px] md:text-[19px] leading-relaxed text-[#B5B5B5] max-w-2xl mb-8">
              {CBC_COPY.hero.sub}
            </p>

            <div className="flex flex-wrap items-center gap-4 mb-5">
              <PrimaryButton href="#contact">
                {CBC_COPY.hero.primaryCta}
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </PrimaryButton>
              <SecondaryButton href="#pilot">{CBC_COPY.hero.secondaryCta}</SecondaryButton>
            </div>
            <p className="font-mono-label text-[10.5px] text-[#9A9A9A]">
              {CBC_COPY.hero.stageNote}
            </p>
          </div>

          {/* Hero motif: abstract PDF page -> FlowLines -> rows */}
          <div className="lg:col-span-5 flex items-center justify-center gap-2 sm:gap-3">
            <div
              className="w-20 h-28 sm:w-24 sm:h-32 rounded-[12px] border border-[#525252] bg-[#0C0C0C] p-3 flex flex-col justify-between shrink-0"
              aria-hidden="true"
            >
              <span className="font-mono text-[8px] text-[#9A9A9A]">PDF</span>
              <div className="space-y-1.5">
                <div className="h-1 bg-[#F5F5F5]/70 rounded-full" />
                <div className="h-1 bg-[#F5F5F5]/45 rounded-full w-4/5" />
                <div className="h-1 bg-[#F5F5F5]/30 rounded-full" />
              </div>
            </div>
            <div className="w-14 sm:w-20 shrink-0" aria-hidden="true">
              <FlowLines variant="pdf-to-sheet" dotDuration={3.4} />
            </div>
            <div
              className="w-28 h-28 sm:w-32 sm:h-32 rounded-[12px] border border-[#3A3A3A] bg-black p-3 flex flex-col justify-center gap-2 shrink-0"
              aria-hidden="true"
            >
              {[1, 2, 3].map((row) => (
                <div key={row} className="grid grid-cols-3 gap-1.5">
                  <div className="h-3 rounded bg-[#1F1F1F]" />
                  <div className="h-3 rounded bg-[#2A2A2A]" />
                  <div className="h-3 rounded bg-[#1A1A1A]" />
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 2. CBC AUTOMATION DEMO VIDEO + PDF TO SHEET + REVIEW PREVIEW */}
      <section id="video" className="py-20 md:py-28 px-5 md:px-8 border-t border-[#1C1C1C]">
        <div className="mx-auto max-w-[1200px] space-y-12">
          <Reveal>
            {SITE_CONFIG.CBC_DEMO_VIDEO_SRC ? (
              <figure className="rounded-[20px] border border-[#262626] bg-[#070707] overflow-hidden">
                <div className="flex flex-wrap items-center justify-between gap-2 px-5 py-3.5 border-b border-[#262626] bg-black">
                  <h2 className="font-display text-[18px] md:text-[20px] font-medium text-[#F5F5F5]">
                    {CBC_COPY.video.title}
                  </h2>
                  <span className="font-mono-label text-[10px] text-[#A3A3A3]">
                    Prototype demo · Synthetic data
                  </span>
                </div>
                <div className="bg-black">
                  <video
                    src={SITE_CONFIG.CBC_DEMO_VIDEO_SRC}
                    poster={CBC_COPY.video.poster}
                    controls
                    preload="none"
                    playsInline
                    aria-label={CBC_COPY.video.title}
                    className="w-full aspect-video max-h-[560px] object-contain bg-black block"
                  />
                </div>
                <figcaption className="px-5 py-4 border-t border-[#262626] text-[13.5px] md:text-[14px] leading-relaxed text-[#B5B5B5]">
                  {CBC_COPY.video.caption}
                </figcaption>
              </figure>
            ) : (
              <div className="rounded-[20px] border border-dashed border-[#525252] bg-[#070707] aspect-video max-h-[460px] w-full flex flex-col items-center justify-center p-8 text-center">
                <span className="w-16 h-16 rounded-full border border-[#737373] flex items-center justify-center mb-5">
                  <Play className="w-6 h-6 text-[#F5F5F5] ml-0.5" aria-hidden="true" />
                </span>
                <p className="font-mono-label text-[13px] md:text-[15px] text-[#F5F5F5] mb-3">
                  {CBC_COPY.videoPlaceholder.label}
                </p>
                <p className="text-[14px] text-[#9A9A9A] max-w-md">
                  {CBC_COPY.videoPlaceholder.caption}
                </p>
              </div>
            )}
          </Reveal>

          <Reveal delay={0.08}>
            <div className="mb-6">
              <p className="font-mono-label text-[11px] text-[#9A9A9A] mb-2">
                {CBC_COPY.demo.eyebrow}
              </p>
              <h2 className="font-display text-[26px] md:text-[32px] font-medium text-[#F5F5F5]">
                {CBC_COPY.demo.heading}
              </h2>
            </div>
            <PdfToSheetDemo />
          </Reveal>

          <Reveal delay={0.1}>
            <CbcReviewCard />
          </Reveal>
        </div>
      </section>

      {/* 3. PROBLEM + CONCISE SUMMARY */}
      <section id="problem" className="py-24 md:py-32 px-5 md:px-8 bg-[#050505] border-y border-[#1C1C1C]">
        <div className="mx-auto max-w-[1200px] space-y-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <Reveal className="lg:col-span-5">
              <p className="font-mono-label text-[11px] text-[#9A9A9A] mb-4">
                {CBC_COPY.problem.eyebrow}
              </p>
              <h2 className="section-h2">{CBC_COPY.problem.heading}</h2>
            </Reveal>
            <Reveal delay={0.06} className="lg:col-span-7 space-y-5">
              {CBC_COPY.problem.paragraphs.map((p) => (
                <p key={p} className="text-[16px] md:text-[18px] leading-relaxed text-[#B5B5B5]">
                  {p}
                </p>
              ))}
            </Reveal>
          </div>

          <Reveal delay={0.08}>
            <GlassCard className="p-7 md:p-9">
              <p className="font-mono-label text-[10px] text-[#9A9A9A] mb-3">
                What Syntrix Hub does
              </p>
              <p className="text-[16px] md:text-[18px] leading-relaxed text-[#F5F5F5] max-w-4xl">
                {CBC_COPY.summary.short}
              </p>
            </GlassCard>
          </Reveal>
        </div>
      </section>

      {/* 4. HOW IT WORKS (6 steps) */}
      <section id="how" className="py-24 md:py-32 px-5 md:px-8">
        <div className="mx-auto max-w-[1200px]">
          <Reveal className="max-w-2xl mb-16">
            <p className="font-mono-label text-[11px] text-[#9A9A9A] mb-4">
              {CBC_COPY.howItWorks.eyebrow}
            </p>
            <h2 className="section-h2">{CBC_COPY.howItWorks.heading}</h2>
          </Reveal>
          <StepFlow steps={CBC_COPY.howItWorks.steps} mirror />
        </div>
      </section>

      {/* 5. WHAT IT READS */}
      <section id="reads" className="py-24 md:py-32 px-5 md:px-8 bg-[#050505] border-y border-[#1C1C1C]">
        <div className="mx-auto max-w-[1200px] space-y-10">
          <Reveal className="max-w-3xl">
            <p className="font-mono-label text-[11px] text-[#9A9A9A] mb-4">
              {CBC_COPY.whatItReads.eyebrow}
            </p>
            <h2 className="section-h2 mb-5">{CBC_COPY.whatItReads.heading}</h2>
            <p className="text-[16px] md:text-[18px] leading-relaxed text-[#B5B5B5]">
              {CBC_COPY.whatItReads.summary}
            </p>
          </Reveal>
          <Reveal delay={0.06}>
            <DataTable
              caption="CBC report fields read by Syntrix Hub"
              columns={CBC_COPY.whatItReads.columns}
              rows={CBC_COPY.whatItReads.rows}
            />
          </Reveal>
        </div>
      </section>

      {/* 6. 8 FEATURE CARDS */}
      <section id="features" className="py-24 md:py-32 px-5 md:px-8">
        <div className="mx-auto max-w-[1200px]">
          <Reveal className="max-w-2xl mb-14">
            <p className="font-mono-label text-[11px] text-[#9A9A9A] mb-4">
              {CBC_COPY.features.eyebrow}
            </p>
            <h2 className="section-h2">{CBC_COPY.features.heading}</h2>
          </Reveal>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {CBC_COPY.features.items.map((item, idx) => (
              <Reveal key={item.index} delay={(idx % 4) * 0.04}>
                <GlassCard className="h-full" padding="p-6">
                  <p className="font-mono-label text-[10px] text-[#9A9A9A] mb-3">
                    {item.index} / FEATURE
                  </p>
                  <h3 className="font-display text-[19px] font-medium text-[#F5F5F5] mb-2.5">
                    {item.title}
                  </h3>
                  <p className="text-[14px] leading-relaxed text-[#B5B5B5]">{item.body}</p>
                </GlassCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 7. SAFETY AND CONTROL */}
      <section id="safety" className="py-24 md:py-32 px-5 md:px-8 bg-[#050505] border-y border-[#1C1C1C]">
        <div className="mx-auto max-w-[1200px] space-y-8">
          <Reveal className="max-w-2xl">
            <p className="font-mono-label text-[11px] text-[#9A9A9A] mb-4">
              {CBC_COPY.safety.eyebrow}
            </p>
            <h2 className="section-h2">{CBC_COPY.safety.heading}</h2>
          </Reveal>
          <Reveal>
            <DisclaimerBanner eyebrow="Workflow-tool note" text={CBC_COPY.safety.workflowNote} />
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {CBC_COPY.safety.points.map((pt, idx) => (
              <Reveal key={pt} delay={(idx % 3) * 0.05}>
                <GlassCard className="h-full" padding="p-6">
                  <p className="font-mono-label text-[10px] text-[#9A9A9A] mb-3">
                    0{idx + 1} / CONTROL
                  </p>
                  <p className="text-[15px] leading-relaxed text-[#E5E5E5]">{pt}</p>
                </GlassCard>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 8. TODAY VS COMING LATER */}
      <section id="roadmap" className="py-24 md:py-32 px-5 md:px-8">
        <div className="mx-auto max-w-[1200px]">
          <Reveal className="max-w-2xl mb-12">
            <p className="font-mono-label text-[11px] text-[#9A9A9A] mb-4">
              {CBC_COPY.todayVsLater.eyebrow}
            </p>
            <h2 className="section-h2">{CBC_COPY.todayVsLater.heading}</h2>
          </Reveal>
          <Reveal delay={0.06}>
            <DataTable
              caption="Current prototype scope and planned additions for CBC automation"
              columns={CBC_COPY.todayVsLater.columns}
              rows={CBC_COPY.todayVsLater.rows}
            />
          </Reveal>
        </div>
      </section>

      {/* 9. WHO IT IS FOR */}
      <section id="who" className="py-24 md:py-32 px-5 md:px-8 bg-[#050505] border-y border-[#1C1C1C]">
        <div className="mx-auto max-w-[1200px] grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <Reveal className="lg:col-span-6">
            <p className="font-mono-label text-[11px] text-[#9A9A9A] mb-4">
              {CBC_COPY.whoItIsFor.eyebrow}
            </p>
            <h2 className="section-h2 mb-5">{CBC_COPY.whoItIsFor.heading}</h2>
            <p className="text-[16px] md:text-[18px] leading-relaxed text-[#B5B5B5]">
              {CBC_COPY.whoItIsFor.body}
            </p>
          </Reveal>
          <Reveal delay={0.06} className="lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-4 lg:pt-8">
            {CBC_COPY.whoItIsFor.audiences.map((aud, idx) => (
              <GlassCard key={aud} padding="p-6">
                <p className="font-mono-label text-[10px] text-[#9A9A9A] mb-2">
                  0{idx + 1}
                </p>
                <p className="font-display text-[19px] font-medium text-[#F5F5F5]">{aud}</p>
              </GlassCard>
            ))}
          </Reveal>
        </div>
      </section>

      {/* 10. PILOT OFFER */}
      <section id="pilot" className="py-24 md:py-32 px-5 md:px-8">
        <div className="mx-auto max-w-[1200px]">
          <Reveal>
            <GlassCard className="p-8 md:p-12 space-y-8">
              <div className="max-w-2xl">
                <p className="font-mono-label text-[11px] text-[#9A9A9A] mb-3">
                  {CBC_COPY.pilotOffer.eyebrow}
                </p>
                <h2 className="section-h2">{CBC_COPY.pilotOffer.heading}</h2>
              </div>

              <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 border-y border-[#262626] py-7">
                {CBC_COPY.pilotOffer.points.map((pt, idx) => (
                  <li key={pt} className="flex items-start gap-3 text-[15px] leading-relaxed text-[#D4D4D4]">
                    <span className="font-mono-label text-[10px] text-[#9A9A9A] mt-1 shrink-0">
                      0{idx + 1}
                    </span>
                    <span>{pt}</span>
                  </li>
                ))}
              </ul>

              <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                <div className="max-w-xl">
                  <p className="font-mono-label text-[10px] text-[#9A9A9A] mb-1.5">
                    {CBC_COPY.pilotOffer.neededLabel}
                  </p>
                  <p className="text-[15px] text-[#E5E5E5]">{CBC_COPY.pilotOffer.neededBody}</p>
                </div>
                <div className="flex flex-wrap items-center gap-3 shrink-0">
                  <PrimaryButton href="#contact">
                    {CBC_COPY.pilotOffer.primaryCta}
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </PrimaryButton>
                  <SecondaryButton href="#contact">{CBC_COPY.pilotOffer.secondaryCta}</SecondaryButton>
                </div>
              </div>
            </GlassCard>
          </Reveal>
        </div>
      </section>

      {/* 11. FAQ */}
      <section id="faq" className="py-24 md:py-32 px-5 md:px-8 bg-[#050505] border-y border-[#1C1C1C]">
        <div className="mx-auto max-w-[1200px]">
          <Reveal className="max-w-2xl mb-12">
            <p className="font-mono-label text-[11px] text-[#9A9A9A] mb-4">
              {CBC_COPY.faqs.eyebrow}
            </p>
            <h2 className="section-h2">{CBC_COPY.faqs.heading}</h2>
          </Reveal>
          <Reveal delay={0.06}>
            <FAQAccordion items={CBC_COPY.faqs.items} />
          </Reveal>
        </div>
      </section>

      {/* 12. CONTACT FORM (with CBC-specific volume range & current tool fields) */}
      <section id="contact" className="py-24 md:py-32 px-5 md:px-8">
        <div className="mx-auto max-w-[900px]">
          <Reveal className="mb-10">
            <p className="font-mono-label text-[11px] text-[#9A9A9A] mb-4">
              {CBC_COPY.form.eyebrow}
            </p>
            <h2 className="section-h2 mb-4">{CBC_COPY.form.heading}</h2>
            <p className="text-[16px] md:text-[18px] text-[#B5B5B5]">{CBC_COPY.form.sub}</p>
          </Reveal>
          <Reveal delay={0.06}>
            <GlassCard>
              <ContactForm
                initialTopic={CBC_COPY.form.defaultTopic}
                showCbcFields
                onOpenPrivacy={onOpenPrivacy}
              />
            </GlassCard>
          </Reveal>
        </div>
      </section>
    </>
  )
}
