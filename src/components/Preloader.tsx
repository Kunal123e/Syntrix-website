import { useEffect, useRef, useState } from 'react'

// Module-level flag ensures the preloader plays once per page load without browser storage.
let hasPlayedPreloader = false

/**
 * Pure CSS intro overlay playing lightly over already-rendered hero content so LCP is never blocked.
 */
export function Preloader() {
  const [reduced] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
  const [mounted, setMounted] = useState(() => !hasPlayedPreloader && !reduced)
  const [leaving, setLeaving] = useState(false)
  const unmountTimerRef = useRef<number | null>(null)
  const autoTimerRef = useRef<number | null>(null)

  const dismissNow = () => {
    if (autoTimerRef.current !== null) {
      window.clearTimeout(autoTimerRef.current)
      autoTimerRef.current = null
    }
    setLeaving(true)
    if (unmountTimerRef.current === null) {
      unmountTimerRef.current = window.setTimeout(() => setMounted(false), 340)
    }
  }

  useEffect(() => {
    if (!mounted || reduced) {
      hasPlayedPreloader = true
      setMounted(false)
      return
    }

    hasPlayedPreloader = true
    autoTimerRef.current = window.setTimeout(() => setMounted(false), 1150)

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' || e.key === ' ' || e.key === 'Enter') {
        dismissNow()
      }
    }
    window.addEventListener('keydown', onKey)
    return () => {
      if (autoTimerRef.current !== null) window.clearTimeout(autoTimerRef.current)
      if (unmountTimerRef.current !== null) window.clearTimeout(unmountTimerRef.current)
      window.removeEventListener('keydown', onKey)
    }
  }, [mounted, reduced])

  if (reduced || !mounted) return null

  return (
    <div
      role="dialog"
      aria-label="Syntrix intro animation"
      className={`preloader-overlay fixed inset-0 z-[90] flex items-center justify-center cursor-pointer pointer-events-auto${
        leaving ? ' is-leaving' : ''
      }`}
      style={{
        background:
          'radial-gradient(circle at 50% 48%, rgba(0,0,0,0.84) 0%, rgba(0,0,0,0.62) 100%)',
      }}
      onClick={dismissNow}
    >
      {/* Vertical hairlines drawing outward from centre */}
      <div
        aria-hidden="true"
        className="preloader-hairline absolute left-1/2 -translate-x-1/2 top-0 h-1/2 hairline-v-top origin-bottom"
      />
      <div
        aria-hidden="true"
        className="preloader-hairline absolute left-1/2 -translate-x-1/2 bottom-0 h-1/2 hairline-v-bottom origin-top"
      />

      <div className="relative flex flex-col items-center justify-center">
        <svg viewBox="0 0 220 220" className="w-44 h-44 md:w-56 md:h-56 overflow-visible" aria-hidden="true">
          <circle
            cx="110"
            cy="110"
            r="82"
            pathLength={100}
            fill="none"
            stroke="#F5F5F5"
            strokeOpacity="0.45"
            strokeWidth="1"
            className="preloader-stroke"
            style={{ animationDelay: '120ms' }}
          />
          <path
            d="M 64 104 C 82 104, 88 74, 110 74 C 132 74, 138 100, 156 100"
            pathLength={100}
            fill="none"
            stroke="#F5F5F5"
            strokeWidth="4"
            strokeLinecap="round"
            className="preloader-stroke"
            style={{ animationDelay: '300ms' }}
          />
          <path
            d="M 156 116 C 138 116, 132 146, 110 146 C 88 146, 82 120, 64 120"
            pathLength={100}
            fill="none"
            stroke="#F5F5F5"
            strokeWidth="4"
            strokeLinecap="round"
            className="preloader-stroke"
            style={{ animationDelay: '340ms' }}
          />
          <defs>
            <radialGradient id="preloader-glow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="rgba(255,255,255,0.18)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0)" />
            </radialGradient>
          </defs>
          <circle
            cx="110"
            cy="110"
            r="70"
            fill="url(#preloader-glow)"
            className="preloader-glow-circle"
          />
        </svg>
        <span className="preloader-label mt-6 font-mono-label text-[11px] tracking-[0.28em] text-[#F5F5F5]">
          SYNTRIX
        </span>
      </div>

      <button
        type="button"
        onClick={(e) => {
          e.stopPropagation()
          dismissNow()
        }}
        className="absolute bottom-8 right-8 rounded-full border border-[var(--border-strong)] bg-black/80 px-4 py-1.5 font-mono-label text-[10px] text-[var(--muted)] hover:text-[var(--accent)] hover:border-[var(--accent)]/60 transition-colors cursor-pointer"
      >
        Skip
      </button>
    </div>
  )
}
