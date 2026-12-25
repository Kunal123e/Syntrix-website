import { Reveal } from './Reveal'

export interface StepItem {
  number: string
  title: string
  body: string
}

interface StepFlowProps {
  steps: StepItem[]
  mirror?: boolean
  className?: string
}

export function StepFlow({ steps, mirror = false, className = '' }: StepFlowProps) {
  return (
    <div className={`relative ${className}`}>
      {/* Vertical ribbon spine */}
      <div
        aria-hidden="true"
        className={`hidden md:block absolute top-3 bottom-3 w-px bg-gradient-to-b from-transparent via-[#3A3A3A] to-transparent ${
          mirror ? 'left-1/2 -translate-x-1/2' : 'left-7'
        }`}
      />
      <div
        aria-hidden="true"
        className="md:hidden absolute top-3 bottom-3 left-[19px] w-px bg-gradient-to-b from-transparent via-[#3A3A3A] to-transparent"
      />

      <ol className="space-y-8 md:space-y-12">
        {steps.map((step, idx) => {
          const isRight = mirror && idx % 2 === 1

          if (mirror) {
            return (
              <li key={step.number} className="relative">
                <Reveal delay={Math.min(idx * 0.05, 0.25)}>
                  <div className="grid grid-cols-1 md:grid-cols-2 md:gap-16 items-start pl-12 md:pl-0">
                    {/* Ring node */}
                    <span
                      aria-hidden="true"
                      className="absolute left-[11px] md:left-1/2 md:-translate-x-1/2 top-1.5 flex h-[18px] w-[18px] items-center justify-center rounded-full border border-[#737373] bg-black"
                    >
                      <span className="h-1.5 w-1.5 rounded-full bg-[#F5F5F5]" />
                    </span>

                    <div
                      className={`${
                        isRight ? 'md:col-start-2 md:pl-4' : 'md:col-start-1 md:text-right md:pr-4'
                      }`}
                    >
                      <p className="font-mono-label text-[11px] text-[#9A9A9A] mb-2">
                        {step.number} / {step.title}
                      </p>
                      <h3 className="font-display text-[22px] md:text-[26px] font-medium tracking-[-0.025em] text-[#F5F5F5] mb-2.5">
                        {step.title}
                      </h3>
                      <p className="text-[15px] md:text-[16px] leading-relaxed text-[#B5B5B5]">
                        {step.body}
                      </p>
                    </div>
                  </div>
                </Reveal>
              </li>
            )
          }

          return (
            <li key={step.number} className="relative pl-12 md:pl-20">
              <Reveal delay={Math.min(idx * 0.05, 0.25)}>
                <span
                  aria-hidden="true"
                  className="absolute left-[11px] md:left-[19px] top-1.5 flex h-[18px] w-[18px] items-center justify-center rounded-full border border-[#737373] bg-black"
                >
                  <span className="h-1.5 w-1.5 rounded-full bg-[#F5F5F5]" />
                </span>
                <p className="font-mono-label text-[11px] text-[#9A9A9A] mb-1.5">
                  {step.number} / STEP
                </p>
                <h3 className="font-display text-[21px] md:text-[24px] font-medium tracking-[-0.025em] text-[#F5F5F5] mb-2">
                  {step.title}
                </h3>
                <p className="text-[15px] md:text-[16px] leading-relaxed text-[#B5B5B5] max-w-2xl">
                  {step.body}
                </p>
              </Reveal>
            </li>
          )
        })}
      </ol>
    </div>
  )
}
