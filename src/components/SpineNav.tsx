import { useEffect, useRef, useState } from 'react'

export interface SpineSection {
  id: string
  label: string
}

interface SpineNavProps {
  sections: SpineSection[]
}

export function SpineNav({ sections }: SpineNavProps) {
  const topBarRef = useRef<HTMLDivElement>(null)
  const railBarRef = useRef<HTMLSpanElement>(null)
  const [activeId, setActiveId] = useState(sections[0]?.id ?? '')

  // Passive scroll progress avoids continuous Framer Motion scroll/spring loops.
  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const max = document.documentElement.scrollHeight - window.innerHeight
      const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0
      if (topBarRef.current) topBarRef.current.style.transform = `scaleX(${p.toFixed(4)})`
      if (railBarRef.current) railBarRef.current.style.transform = `scaleY(${p.toFixed(4)})`
    }
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      window.removeEventListener('resize', onScroll)
      if (raf) window.cancelAnimationFrame(raf)
    }
  }, [])

  useEffect(() => {
    if (!sections.length) return
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)
        if (visible[0]?.target.id) {
          setActiveId(visible[0].target.id)
        }
      },
      { rootMargin: '-25% 0px -45% 0px', threshold: [0.05, 0.25, 0.5] }
    )

    sections.forEach((s) => {
      const el = document.getElementById(s.id)
      if (el) observer.observe(el)
    })

    return () => observer.disconnect()
  }, [sections])

  const jumpTo = (id: string) => {
    const el = document.getElementById(id)
    if (!el) return
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
  }

  return (
    <>
      {/* Mobile / tablet simple top progress hairline */}
      <div
        aria-hidden="true"
        className="lg:hidden fixed top-0 left-0 right-0 z-50 h-[2px] bg-[#141414] pointer-events-none"
      >
        <div
          ref={topBarRef}
          className="h-full bg-[var(--accent)] origin-left transition-transform duration-100 ease-linear"
          style={{ transform: 'scaleX(0)' }}
        />
      </div>

      {/* Desktop fixed vertical spine rail */}
      {sections.length > 0 && (
        <nav
          aria-label="Section navigation"
          className="hidden lg:flex fixed right-6 xl:right-9 top-1/2 -translate-y-1/2 z-30 flex-col items-center"
        >
          <div className="relative flex flex-col items-center justify-between gap-6 py-2">
            {/* Background hairline */}
            <span
              aria-hidden="true"
              className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-px bg-[#262626]"
            />
            {/* Scroll progress fill */}
            <span
              ref={railBarRef}
              aria-hidden="true"
              className="absolute top-0 bottom-0 left-1/2 -translate-x-1/2 w-px bg-[var(--accent)] origin-top transition-transform duration-100 ease-linear"
              style={{ transform: 'scaleY(0)' }}
            />

            {sections.map((section) => {
              const isActive = activeId === section.id
              return (
                <button
                  key={section.id}
                  type="button"
                  onClick={() => jumpTo(section.id)}
                  aria-label={`Jump to ${section.label}`}
                  aria-current={isActive ? 'true' : undefined}
                  className="group relative z-10 flex items-center justify-center w-5 h-5 cursor-pointer"
                >
                  <span
                    className={`rounded-full border transition-all duration-300 bg-black ${
                      isActive
                        ? 'h-3 w-3 border-[var(--accent)] shadow-[0_0_12px_var(--accent-glow)]'
                        : 'h-2 w-2 border-[var(--border-strong)] group-hover:border-[var(--accent)]'
                    }`}
                  />
                  <span className="pointer-events-none absolute right-7 whitespace-nowrap rounded-full border border-[#262626] bg-black/95 px-2.5 py-1 font-mono-label text-[9px] text-[#E5E5E5] opacity-0 -translate-x-1 group-hover:opacity-100 group-hover:translate-x-0 group-focus-visible:opacity-100 transition-all">
                    {section.label}
                  </span>
                </button>
              )
            })}
          </div>
        </nav>
      )}
    </>
  )
}
