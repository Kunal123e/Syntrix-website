import { useState } from 'react'
import { AnimatePresence, m, useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { HOME_COPY } from '../content/home'
import { Link } from 'react-router-dom'

interface AudienceSwitcherProps {
  onOpenContact: (topic: string) => void
  align?: 'center' | 'left'
}

export function AudienceSwitcher({ onOpenContact, align = 'center' }: AudienceSwitcherProps) {
  const prefersReduced = useReducedMotion()
  const [selectedId, setSelectedId] = useState<string | null>(null)
  const items = HOME_COPY.hero.audiences
  const current = items.find((a) => a.id === selectedId) ?? null
  const isLeft = align === 'left'

  return (
    <div className={`mt-6 w-full max-w-2xl ${isLeft ? 'mx-auto lg:mx-0' : 'mx-auto'}`}>
      <div className={`flex flex-wrap items-center gap-2 ${isLeft ? 'justify-center lg:justify-start' : 'justify-center'}`}>
        <span className="font-mono-label text-[10px] text-[var(--muted)] mr-1">Start here:</span>
        {items.map((item) => {
          const active = selectedId === item.id
          return (
            <button
              key={item.id}
              type="button"
              aria-expanded={active}
              onClick={() => setSelectedId(active ? null : item.id)}
              className={`rounded-full border px-3.5 py-1.5 font-mono-label text-[10px] transition-all cursor-pointer ${
                active
                  ? 'border-[var(--accent)] bg-[var(--accent)]/12 text-[var(--accent)]'
                  : 'border-[var(--border)] bg-black/70 text-[var(--muted)] hover:border-[var(--accent)]/55 hover:text-[var(--text)]'
              }`}
            >
              {item.label}
            </button>
          )
        })}
      </div>

      <AnimatePresence initial={false}>
        {current && (
          <m.div
            key={current.id}
            initial={prefersReduced ? false : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: 4 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="mt-4 rounded-[16px] border border-[var(--border-strong)] bg-[var(--surface)]/95 p-4 md:p-5 text-left"
          >
            <p className="text-[14px] leading-relaxed text-[#D4D4D4] mb-3.5">
              {current.summary}
            </p>
            <div className="flex flex-wrap items-center gap-3">
              {current.primaryTo.startsWith('#') ? (
                <a
                  href={current.primaryTo}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent)] bg-[var(--accent)] hover:bg-[var(--accent-strong)] text-[var(--accent-ink)] px-3.5 py-1.5 text-[12px] font-medium transition-colors"
                >
                  {current.primaryLabel}
                  <ArrowRight className="w-3 h-3" aria-hidden="true" />
                </a>
              ) : (
                <Link
                  to={current.primaryTo}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[var(--accent)] bg-[var(--accent)] hover:bg-[var(--accent-strong)] text-[var(--accent-ink)] px-3.5 py-1.5 text-[12px] font-medium transition-colors"
                >
                  {current.primaryLabel}
                  <ArrowRight className="w-3 h-3" aria-hidden="true" />
                </Link>
              )}

              {current.secondaryTo.startsWith('#') ? (
                <a
                  href={current.secondaryTo}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#3A3A3A] px-3.5 py-1.5 text-[12px] text-[#E5E5E5] hover:border-white/60"
                >
                  {current.secondaryLabel}
                </a>
              ) : (
                <Link
                  to={current.secondaryTo}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#3A3A3A] px-3.5 py-1.5 text-[12px] text-[#E5E5E5] hover:border-white/60"
                >
                  {current.secondaryLabel}
                </Link>
              )}

              <button
                type="button"
                onClick={() => onOpenContact(current.contactTopic)}
                className="font-mono-label text-[10px] text-[#B5B5B5] hover:text-white underline underline-offset-4 cursor-pointer sm:ml-auto"
              >
                {current.contactLabel}
              </button>
            </div>
          </m.div>
        )}
      </AnimatePresence>
    </div>
  )
}
