import { useState, useId } from 'react'
import { m, AnimatePresence, useReducedMotion } from 'framer-motion'
import { Plus, Minus } from 'lucide-react'

interface FAQItem {
  q: string
  a: string
}

interface FAQAccordionProps {
  items: FAQItem[]
  className?: string
}

export function FAQAccordion({ items, className = '' }: FAQAccordionProps) {
  const [openIndex, setOpenIndex] = useState<number | null>(0)
  const baseId = useId()
  const prefersReduced = useReducedMotion()

  return (
    <div className={`border-t border-[#262626] ${className}`}>
      {items.map((item, idx) => {
        const isOpen = openIndex === idx
        const buttonId = `${baseId}-q-${idx}`
        const panelId = `${baseId}-a-${idx}`

        return (
          <div key={idx} className="border-b border-[#262626]">
            <h3>
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpenIndex(isOpen ? null : idx)}
                className="w-full py-6 flex items-center justify-between gap-6 text-left cursor-pointer group"
              >
                <span className="font-display text-[18px] md:text-[20px] font-medium tracking-[-0.02em] text-[#F5F5F5] group-hover:text-white transition-colors">
                  {item.q}
                </span>
                <span className="shrink-0 w-8 h-8 rounded-full border border-[#3A3A3A] flex items-center justify-center text-[#F5F5F5] group-hover:border-white/50 transition-colors">
                  {isOpen ? <Minus className="w-3.5 h-3.5" aria-hidden="true" /> : <Plus className="w-3.5 h-3.5" aria-hidden="true" />}
                </span>
              </button>
            </h3>
            <AnimatePresence initial={false}>
              {isOpen && (
                <m.div
                  id={panelId}
                  role="region"
                  aria-labelledby={buttonId}
                  initial={prefersReduced ? false : { height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  exit={prefersReduced ? undefined : { height: 0, opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                  className="overflow-hidden"
                >
                  <p className="pb-6 pr-8 md:pr-16 text-[15px] md:text-[16px] leading-relaxed text-[#B5B5B5] max-w-3xl">
                    {item.a}
                  </p>
                </m.div>
              )}
            </AnimatePresence>
          </div>
        )
      })}
    </div>
  )
}
