interface GateRingProps {
  label?: string
  sublabel?: string
  state?: 'neutral' | 'pass' | 'fail'
  size?: 'xs' | 'sm' | 'md' | 'lg'
  className?: string
  active?: boolean
}

const SIZE_MAP = {
  xs: 'w-7 h-7',
  sm: 'w-12 h-12',
  md: 'w-24 h-24',
  lg: 'w-32 h-32 md:w-36 md:h-36',
}

export function GateRing({
  label,
  sublabel,
  state = 'neutral',
  size = 'md',
  className = '',
  active = false,
}: GateRingProps) {
  const ringStyle =
    state === 'fail'
      ? 'border-dashed border-[#A3A3A3]'
      : state === 'pass'
        ? 'border-solid border-[#F5F5F5]'
        : 'border-solid border-[#666666]'

  return (
    <div
      className={`relative flex flex-col items-center justify-center rounded-full border bg-black/90 text-center transition-all duration-500 ${SIZE_MAP[size]} ${ringStyle} ${
        active || state === 'pass' ? 'shadow-[0_0_28px_rgba(255,255,255,0.22)]' : ''
      } ${className}`}
    >
      {/* Subtle monochrome specular rim ticks echoing logo ring */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-full"
        style={{
          background:
            'conic-gradient(from 25deg, transparent 0deg, rgba(255,255,255,0.55) 18deg, transparent 48deg, transparent 205deg, rgba(255,255,255,0.4) 225deg, transparent 255deg)',
          WebkitMask: 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)',
          WebkitMaskComposite: 'xor',
          maskComposite: 'exclude',
          padding: '1px',
        }}
      />
      {label && (
        <span className="font-mono-label text-[10px] md:text-[11px] text-[#F5F5F5] px-2">
          {label}
        </span>
      )}
      {sublabel && (
        <span className="text-[11px] text-[#9A9A9A] mt-0.5 px-2 leading-tight">
          {sublabel}
        </span>
      )}
    </div>
  )
}
