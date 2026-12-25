import { useEffect, useRef, type ReactNode } from 'react'

interface RevealProps {
  children: ReactNode
  delay?: number
  className?: string
  y?: number
}

// One shared observer + scroll-idle sweep avoids dozens of Framer Motion listeners
// while still revealing items skipped during instant anchor or scrollbar jumps.
let sharedObserver: IntersectionObserver | null = null
const pending = new Set<Element>()
let scrollTimer: number | null = null
let listening = false

function markVisible(el: Element) {
  el.classList.add('is-visible')
  pending.delete(el)
  sharedObserver?.unobserve(el)
  if (pending.size === 0 && listening) {
    window.removeEventListener('scroll', onScroll)
    if (scrollTimer !== null) {
      window.clearTimeout(scrollTimer)
      scrollTimer = null
    }
    listening = false
  }
}

function sweepPending() {
  scrollTimer = null
  const vh = window.innerHeight
  for (const el of Array.from(pending)) {
    if (el.getBoundingClientRect().top < vh) {
      markVisible(el)
    }
  }
}

function onScroll() {
  if (scrollTimer !== null) window.clearTimeout(scrollTimer)
  scrollTimer = window.setTimeout(sweepPending, 120)
}

function ensureObserver(): IntersectionObserver | null {
  if (typeof window === 'undefined' || !('IntersectionObserver' in window)) return null
  if (!sharedObserver) {
    sharedObserver = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting || entry.boundingClientRect.top < 0) {
            markVisible(entry.target)
          }
        }
      },
      { threshold: 0.14 }
    )
  }
  return sharedObserver
}

export function Reveal({ children, delay = 0, className = '', y = 24 }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      el.classList.add('is-visible')
      return
    }

    const observer = ensureObserver()
    if (!observer) {
      el.classList.add('is-visible')
      return
    }

    pending.add(el)
    observer.observe(el)
    if (!listening) {
      window.addEventListener('scroll', onScroll, { passive: true })
      listening = true
    }

    return () => {
      pending.delete(el)
      observer.unobserve(el)
      if (pending.size === 0 && listening) {
        window.removeEventListener('scroll', onScroll)
        if (scrollTimer !== null) {
          window.clearTimeout(scrollTimer)
          scrollTimer = null
        }
        listening = false
      }
    }
  }, [])

  return (
    <div
      ref={ref}
      className={`reveal-item ${className}`}
      style={{
        transitionDelay: delay ? `${Math.round(delay * 1000)}ms` : undefined,
        ...(y !== 24 ? ({ '--reveal-y': `${y}px` } as React.CSSProperties) : null),
      }}
    >
      {children}
    </div>
  )
}
