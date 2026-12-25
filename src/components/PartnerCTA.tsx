import { PARTNER_CTA } from '../content/common'
import { GlassCard } from './GlassCard'
import { PrimaryButton, SecondaryButton } from './Buttons'
import { Reveal } from './Reveal'

interface PartnerCTAProps {
  onOpenContact: (topic: string) => void
  eyebrow?: string
  heading?: string
  sub?: string
}

export function PartnerCTA({
  onOpenContact,
  eyebrow = PARTNER_CTA.eyebrow,
  heading = PARTNER_CTA.heading,
  sub = PARTNER_CTA.sub,
}: PartnerCTAProps) {
  return (
    <section className="py-24 md:py-32 px-5 md:px-8">
      <div className="mx-auto max-w-[1200px]">
        <Reveal>
          <GlassCard className="text-center py-14 md:py-20 px-6 md:px-12">
            <p className="section-eyebrow justify-center mb-4">{eyebrow}</p>
            <h2 className="section-h2 mb-5">{heading}</h2>
            <p className="text-[16px] md:text-[18px] text-[#B5B5B5] max-w-xl mx-auto mb-10">
              {sub}
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3.5">
              <PrimaryButton onClick={() => onOpenContact(PARTNER_CTA.buttons[0].topic)}>
                {PARTNER_CTA.buttons[0].label}
              </PrimaryButton>
              <SecondaryButton onClick={() => onOpenContact(PARTNER_CTA.buttons[1].topic)}>
                {PARTNER_CTA.buttons[1].label}
              </SecondaryButton>
              <SecondaryButton onClick={() => onOpenContact(PARTNER_CTA.buttons[2].topic)}>
                {PARTNER_CTA.buttons[2].label}
              </SecondaryButton>
            </div>
          </GlassCard>
        </Reveal>
      </div>
    </section>
  )
}
