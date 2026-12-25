import { useEffect } from 'react'
import { AnimatePresence, m, useReducedMotion } from 'framer-motion'
import { X } from 'lucide-react'
import { PRIVACY_NOTICE } from '../content/common'
import { SITE_CONFIG } from '../siteConfig'

interface PrivacyDrawerProps {
  open: boolean
  onClose: () => void
}

export function PrivacyDrawer({ open, onClose }: PrivacyDrawerProps) {
  const prefersReduced = useReducedMotion()

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[80] flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-labelledby="privacy-drawer-title"
        >
          <m.div
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 backdrop-blur-sm"
          />
          <m.aside
            initial={prefersReduced ? false : { x: '100%' }}
            animate={{ x: 0 }}
            exit={prefersReduced ? undefined : { x: '100%' }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-lg h-full bg-[#070707] border-l border-[#262626] overflow-y-auto p-6 md:p-10"
          >
            <div className="flex items-start justify-between gap-4 pb-6 border-b border-[#262626]">
              <div>
                <p className="font-mono-label text-[10px] text-[#9A9A9A] mb-2">
                  {PRIVACY_NOTICE.eyebrow}
                </p>
                <h2
                  id="privacy-drawer-title"
                  className="font-display text-[28px] font-medium tracking-[-0.03em] text-[#F5F5F5]"
                >
                  {PRIVACY_NOTICE.title}
                </h2>
                <p className="text-[12.5px] text-[#A3A3A3] mt-1.5">
                  {PRIVACY_NOTICE.lastUpdated}
                </p>
              </div>
              <button
                type="button"
                aria-label="Close privacy notice"
                onClick={onClose}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#3A3A3A] text-[#F5F5F5] hover:border-white/60 transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="mt-8 space-y-6">
              {PRIVACY_NOTICE.sections.map((section) => (
                <section key={section.heading}>
                  <h3 className="font-mono-label text-[11px] text-[#9A9A9A] mb-2">
                    {section.heading}
                  </h3>
                  <p className="text-[14px] md:text-[15px] leading-relaxed text-[#D4D4D4]">
                    {section.body}
                  </p>
                </section>
              ))}
              <section className="pt-4 border-t border-[#262626]">
                <p className="text-[13px] text-[#9A9A9A]">
                  Contact &amp; deletion email:{' '}
                  <a
                    href={`mailto:${SITE_CONFIG.EMAIL}`}
                    className="font-mono text-[#F5F5F5] underline underline-offset-4 decoration-[#525252] hover:decoration-white"
                  >
                    {SITE_CONFIG.EMAIL}
                  </a>
                </p>
              </section>
            </div>
          </m.aside>
        </div>
      )}
    </AnimatePresence>
  )
}
