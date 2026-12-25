import { useEffect, useRef, useState } from 'react'

interface FlowLinesProps {
  variant?: 'divider' | 'wave' | 'converge' | 'pdf-to-sheet' | 'vertical'
  className?: string
  animateDot?: boolean
  dotDuration?: number
  drawOnView?: boolean
  label?: string
}

const PATH_SETS: Record<NonNullable<FlowLinesProps['variant']>, string[]> = {
  divider: [
    'M 0 36 C 220 36, 260 12, 480 36 S 740 60, 960 36 S 1140 20, 1200 36',
    'M 0 46 C 220 46, 260 22, 480 46 S 740 70, 960 46 S 1140 30, 1200 46',
    'M 0 56 C 220 56, 260 32, 480 56 S 740 80, 960 56 S 1140 40, 1200 56',
  ],
  wave: [
    'M 0 110 C 180 110, 260 30, 480 65 C 700 100, 780 150, 1020 90 C 1110 68, 1160 65, 1200 65',
    'M 0 126 C 180 126, 260 46, 480 81 C 700 116, 780 166, 1020 106 C 1110 84, 1160 81, 1200 81',
    'M 0 142 C 180 142, 260 62, 480 97 C 700 132, 780 182, 1020 122 C 1110 100, 1160 97, 1200 97',
  ],
  converge: [
    'M 0 22 C 260 22, 340 86, 620 86 L 1200 86',
    'M 0 86 C 260 86, 360 86, 620 86 L 1200 86',
    'M 0 150 C 260 150, 340 86, 620 86 L 1200 86',
  ],
  'pdf-to-sheet': [
    'M 0 56 C 110 56, 140 28, 260 28',
    'M 0 66 C 110 66, 140 66, 260 66',
    'M 0 76 C 110 76, 140 104, 260 104',
  ],
  vertical: [
    'M 26 0 C 26 90, 54 120, 54 210 S 26 330, 26 420',
    'M 36 0 C 36 90, 64 120, 64 210 S 36 330, 36 420',
    'M 46 0 C 46 90, 74 120, 74 210 S 46 330, 46 420',
  ],
}

const VIEW_BOXES: Record<NonNullable<FlowLinesProps['variant']>, string> = {
  divider: '0 0 1200 84',
  wave: '0 0 1200 186',
  converge: '0 0 1200 172',
  'pdf-to-sheet': '0 0 260 132',
  vertical: '0 0 100 420',
}

const OPACITIES = [1, 0.6, 0.3]

export function FlowLines({
  variant = 'divider',
  className = '',
  animateDot = true,
  dotDuration = 5.5,
  drawOnView = true,
  label,
}: FlowLinesProps) {
  const svgRef = useRef<SVGSVGElement>(null)
  const [reduced] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
  const [visible, setVisible] = useState(() => !drawOnView || reduced)
  const paths = PATH_SETS[variant]

  useEffect(() => {
    if (visible || !svgRef.current) return
    const el = svgRef.current
    if (!('IntersectionObserver' in window)) {
      setVisible(true)
      return
    }
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setVisible(true)
          io.disconnect()
        }
      },
      { threshold: 0.2 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [visible])

  return (
    <svg
      ref={svgRef}
      viewBox={VIEW_BOXES[variant]}
      fill="none"
      preserveAspectRatio={variant === 'vertical' ? 'xMidYMid meet' : 'none'}
      className={`w-full overflow-visible pointer-events-none ${className}`}
      aria-hidden={label ? undefined : 'true'}
      role={label ? 'img' : undefined}
      aria-label={label}
    >
      {paths.map((d, i) => (
        <path
          key={i}
          d={d}
          pathLength={100}
          stroke="#F5F5F5"
          strokeOpacity={OPACITIES[i]}
          strokeWidth={1.5}
          strokeLinecap="round"
          className={`flow-line-draw${visible ? ' is-visible' : ''}`}
          style={{ transitionDelay: `${i * 120}ms` }}
        />
      ))}
      {animateDot && !reduced && (
        <circle r="3" fill="var(--accent)" opacity="0.95">
          <animateMotion
            dur={`${dotDuration}s`}
            repeatCount="indefinite"
            path={paths[0]}
            calcMode="spline"
            keyTimes="0;1"
            keySplines="0.22 1 0.36 1"
          />
        </circle>
      )}
    </svg>
  )
}
