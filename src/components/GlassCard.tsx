import { useRef, type ReactNode, type PointerEvent } from 'react'

interface GlassCardProps {
  children: ReactNode
  className?: string
  as?: 'div' | 'article' | 'section'
  padding?: string
}

export function GlassCard({
  children,
  className = '',
  as: Tag = 'div',
  padding = 'p-6 md:p-8',
}: GlassCardProps) {
  const ref = useRef<HTMLDivElement>(null)

  const handlePointerMove = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse' || !ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const x = ((e.clientX - rect.left) / rect.width) * 100
    const y = ((e.clientY - rect.top) / rect.height) * 100
    ref.current.style.setProperty('--spot-x', `${x.toFixed(1)}%`)
    ref.current.style.setProperty('--spot-y', `${y.toFixed(1)}%`)
  }

  return (
    <Tag
      ref={ref as never}
      onPointerMove={handlePointerMove}
      className={`glass-card ${padding} ${className}`}
    >
      <div className="relative z-10">{children}</div>
    </Tag>
  )
}
