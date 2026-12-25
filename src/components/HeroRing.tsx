import { useEffect, useRef } from 'react'
import { SITE_CONFIG } from '../siteConfig'

interface HeroRingProps {
  className?: string
  showHairlines?: boolean
  size?: 'default' | 'gate'
}

/**
 * Displays the optimized AVIF/WebP Syntrix logo image large and centred, overlaid with:
 * - Soft breathing white radial bloom strictly behind the mark (no blur filters)
 * - Slow-rotating white specular highlight aligned to measured ring geometry
 *   (941x1672: centre 49.8%, 46.0%; outer diameter 65.2% of image width)
 * - Optional fading 1px vertical hairlines with passive scroll parallax
 */
export function HeroRing({ className = '', showHairlines = true, size = 'default' }: HeroRingProps) {
  const hairlineRef = useRef<HTMLDivElement>(null)
  const isSvg = SITE_CONFIG.LOGO_SRC.endsWith('.svg')

  // Passive scroll parallax avoids Framer Motion's mount-time forced layout read.
  useEffect(() => {
    if (!showHairlines || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let raf = 0
    const update = () => {
      raf = 0
      const el = hairlineRef.current
      if (!el) return
      const offset = Math.min(48, Math.max(0, window.scrollY * 0.1))
      el.style.transform = `translate3d(-50%, ${offset.toFixed(1)}px, 0)`
    }
    const onScroll = () => {
      if (!raf) raf = window.requestAnimationFrame(update)
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => {
      window.removeEventListener('scroll', onScroll)
      if (raf) window.cancelAnimationFrame(raf)
    }
  }, [showHairlines])

  const ringFrameClasses =
    size === 'gate'
      ? 'w-[70vw] max-w-[300px] sm:w-[320px] md:w-[360px] lg:w-[540px] xl:w-[620px] lg:max-w-none'
      : 'w-[62vw] max-w-[270px] sm:w-[250px] md:w-[270px] lg:w-[285px]'

  const imgSizes =
    size === 'gate'
      ? '(min-width: 1280px) 570px, (min-width: 1024px) 496px, (min-width: 768px) 332px, 65vw'
      : '(min-width: 1024px) 271px, (min-width: 768px) 262px, 65vw'

  return (
    <div className={`relative flex items-center justify-center w-full select-none ${className}`}>
      {/* Extended fading vertical spine hairlines above and below */}
      {showHairlines && (
        <div
          ref={hairlineRef}
          aria-hidden="true"
          style={{ transform: 'translate3d(-50%, 0px, 0)' }}
          className="pointer-events-none absolute -top-20 -bottom-10 left-1/2 flex flex-col items-center justify-between"
        >
          <div className="hairline-v-top h-24 md:h-28" />
          <div className="hairline-v-bottom h-14 md:h-16" />
        </div>
      )}

      {/* Logo wrapper preserving exact 941:1672 aspect ratio with >= half ring radius clear space */}
      <div className={`relative ${ringFrameClasses} aspect-square flex items-center justify-center overflow-hidden rounded-full`}>
        {/* Soft white radial bloom strictly behind the mark (radial-gradient, no blur filter) */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute rounded-full animate-glow-breathe"
          style={{
            width: '88%',
            height: '88%',
            background:
              'radial-gradient(circle, rgba(255,255,255,0.22) 0%, rgba(255,255,255,0.07) 38%, transparent 70%)',
          }}
        />

        {/* Ultra-subtle precision optical outer ring */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-[8%] rounded-full border border-dashed border-[var(--accent)]/20"
        />

        {/* Single radial edge mask on the logo itself blends seamlessly into pure void */}
        <div className="relative w-full h-full">
          <div
            className="absolute w-[92%] aspect-[941/1672]"
            style={{
              left: '50%',
              top: '50%',
              transform: 'translate(-49.8%, -46.0%)',
            }}
          >
            {isSvg ? (
              <img
                src={SITE_CONFIG.LOGO_SRC}
                alt="Syntrix mark — two mirrored nested ribbons suspended inside a thin monochrome glass ring"
                width={941}
                height={1672}
                decoding="sync"
                fetchPriority="high"
                className="w-full h-full object-contain mix-blend-screen logo-edge-mask pointer-events-none"
              />
            ) : (
              <img
                src="/logo-640.webp"
                srcSet="/logo-640.webp 640w, /logo-941.webp 941w"
                sizes={imgSizes}
                alt="Syntrix mark — two mirrored nested ribbons suspended inside a thin monochrome glass ring"
                width={941}
                height={1672}
                decoding="async"
                fetchPriority="high"
                className="w-full h-full object-contain mix-blend-screen logo-edge-mask pointer-events-none"
              />
            )}

            {/* Slow-rotating white specular highlight aligned to measured ring */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute rounded-full animate-specular-spin"
              style={{
                width: '65.2%',
                aspectRatio: '1 / 1',
                left: '49.8%',
                top: '46.0%',
                transform: 'translate(-50%, -50%)',
                background:
                  'conic-gradient(from 0deg, transparent 0deg, rgba(255,255,255,0.92) 18deg, rgba(245,245,245,0.55) 30deg, transparent 58deg, transparent 180deg, rgba(255,255,255,0.68) 198deg, transparent 230deg)',
                WebkitMask: 'linear-gradient(#000 0 0) content-box, linear-gradient(#000 0 0)',
                WebkitMaskComposite: 'xor',
                maskComposite: 'exclude',
                padding: '1.5px',
              }}
            />
          </div>
        </div>
      </div>
    </div>
  )
}
