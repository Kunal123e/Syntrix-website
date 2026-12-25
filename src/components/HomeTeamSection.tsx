import { ArrowUpRight } from 'lucide-react'
import { HOME_COPY } from '../content/home'
import { GlassCard } from './GlassCard'
import { Reveal } from './Reveal'

export function HomeTeamSection() {
  return (
    <section className="py-24 md:py-32 px-5 md:px-8 border-t border-[#1C1C1C]">
      <div className="mx-auto max-w-[1200px] space-y-16">
        <Reveal className="max-w-2xl">
          <p className="section-eyebrow mb-4">{HOME_COPY.teamRoadmap.eyebrow}</p>
          <h2 className="section-h2 mb-4">
            Small team.{' '}
            <span className="text-white font-semibold underline decoration-white/75 decoration-[2px] underline-offset-[6px]">
              Deliberate build order.
            </span>
          </h2>
          <p className="text-[16px] md:text-[18px] text-[var(--muted)]">
            {HOME_COPY.teamRoadmap.sub}
          </p>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {HOME_COPY.teamRoadmap.members.map((member, idx) => (
            <Reveal key={member.name} delay={idx * 0.06}>
              <GlassCard className="h-full">
                <div className="flex flex-col h-full gap-5">
                  <div className="flex flex-col lg:flex-row lg:items-start justify-between gap-3">
                    <div className="flex items-start gap-4 min-w-0">
                      <div
                        aria-hidden="true"
                        className="w-14 h-14 rounded-full border border-[var(--accent)]/40 bg-[var(--accent)]/[0.08] flex items-center justify-center shrink-0 font-display text-[17px] font-medium tracking-[0.06em] text-[var(--accent)]"
                      >
                        {member.initials}
                      </div>
                      <div className="min-w-0">
                        <p className="font-mono-label text-[10px] text-[var(--accent)] mb-1">
                          {member.role}
                        </p>
                        <h3 className="font-display text-[22px] font-medium text-[#F5F5F5]">
                          {member.name}
                        </h3>
                      </div>
                    </div>

                    <a
                      href={member.linkedin}
                      target="_blank"
                      rel="noreferrer"
                      aria-label={`${member.name} on LinkedIn`}
                      className="self-start ml-[72px] lg:ml-0 inline-flex items-center gap-1 rounded-full border border-[#3A3A3A] px-3 py-1.5 font-mono-label text-[9.5px] text-[#E5E5E5] hover:border-white hover:text-white transition-colors shrink-0"
                    >
                      LinkedIn
                      <ArrowUpRight className="w-3 h-3" aria-hidden="true" />
                    </a>
                  </div>

                  <p className="text-[14.5px] md:text-[15.5px] leading-relaxed text-[#E5E5E5]">
                    {member.intro}
                  </p>

                  <div className="space-y-3 border-t border-[#262626] pt-4 text-[13.5px] md:text-[14px] leading-relaxed">
                    <p className="text-[#B5B5B5]">
                      <span className="font-mono-label text-[10px] text-[#9A9A9A] mr-2">Work:</span>
                      {member.work}
                    </p>
                    <p className="text-[#B5B5B5]">
                      <span className="font-mono-label text-[10px] text-[#9A9A9A] mr-2">Skills:</span>
                      {member.skills}
                    </p>
                    {'other' in member && member.other && (
                      <p className="text-[#D4D4D4]">
                        <span className="font-mono-label text-[10px] text-[#9A9A9A] mr-2">Other:</span>
                        {member.other}
                      </p>
                    )}
                  </div>
                </div>
              </GlassCard>
            </Reveal>
          ))}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {HOME_COPY.teamRoadmap.roadmap.map((phase, idx) => {
            const borderClass =
              phase.borderStyle === 'dashed'
                ? 'border-dashed border-[var(--border-strong)]'
                : phase.borderStyle === 'dotted'
                  ? 'border-dotted border-[var(--border-strong)]'
                  : 'border-solid border-[var(--accent)]/45'
            return (
              <Reveal key={phase.stage} delay={idx * 0.06}>
                <div className={`h-full rounded-[20px] border bg-[var(--surface)] p-6 md:p-7 ${borderClass}`}>
                  <p className="font-mono-label text-[11px] text-[var(--accent)] mb-3">
                    {phase.stage}
                  </p>
                  <h3 className="font-display text-[21px] font-medium text-[#F5F5F5] mb-2.5">
                    {phase.title}
                  </h3>
                  <p className="text-[14px] md:text-[15px] leading-relaxed text-[#B5B5B5]">
                    {phase.body}
                  </p>
                </div>
              </Reveal>
            )
          })}
        </div>
      </div>
    </section>
  )
}
