import { useEffect, useState } from 'react'
import { useReducedMotion } from 'framer-motion'

export function CursorGlow() {
  const prefersReduced = useReducedMotion()
  const [pos, setPos] = useState({ x: -500, y: -500 })
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    if (prefersReduced) return
    const mq = window.matchMedia('(hover: hover) and (pointer: fine)')
    if (!mq.matches) return
    setEnabled(true)

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      setPos({ x: e.clientX, y: e.clientY })
    }
    window.addEventListener('pointermove', onMove, { passive: true })
    return () => window.removeEventListener('pointermove', onMove)
  }, [prefersReduced])

  if (!enabled || prefersReduced) return null

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      <div
        className="absolute h-[440px] w-[440px] -translate-x-1/2 -translate-y-1/2 rounded-full transition-transform duration-75"
        style={{
          left: pos.x,
          top: pos.y,
          background:
            'radial-gradient(circle, rgba(255,255,255,0.045) 0%, rgba(255,255,255,0.015) 36%, transparent 70%)',
        }}
      />
    </div>
  )
}
