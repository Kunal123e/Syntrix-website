import { SITE_CONFIG } from '../siteConfig'

interface LogoMarkProps {
  variant?: 'nav' | 'watermark' | 'raw'
  className?: string
  alt?: string
}

/**
 * Renders the Syntrix logo image using AVIF/WebP srcset with mix-blend-mode: screen
 * so its pure black background disappears on #000000.
 * If LOGO_SRC is switched to a vector '/logo.svg', renders it directly.
 */
export function LogoMark({ variant = 'raw', className = '', alt = 'Syntrix logo' }: LogoMarkProps) {
  const isSvg = SITE_CONFIG.LOGO_SRC.endsWith('.svg')

  const imgProps =
    variant === 'nav'
      ? {
          decoding: 'async' as const,
          className: 'absolute max-w-none w-[160%] h-auto mix-blend-screen pointer-events-none select-none',
          style: {
            left: '50%',
            top: '50%',
            transform: 'translate(-49.8%, -46.0%)',
          },
          sizes: '64px',
        }
      : variant === 'watermark'
        ? {
            loading: 'lazy' as const,
            decoding: 'async' as const,
            className: `pointer-events-none select-none logo-edge-mask ${className}`,
            sizes: '(min-width: 768px) 680px, 520px',
          }
        : {
            decoding: 'async' as const,
            className: `logo-edge-mask pointer-events-none select-none ${className}`,
            sizes: '(min-width: 1024px) 271px, (min-width: 768px) 262px, 65vw',
          }

  const content = isSvg ? (
    <img
      src={SITE_CONFIG.LOGO_SRC}
      alt={variant === 'watermark' ? '' : alt}
      aria-hidden={variant === 'watermark' ? true : undefined}
      width={941}
      height={1672}
      loading={variant === 'watermark' ? 'lazy' : undefined}
      decoding="async"
      className={imgProps.className}
      style={'style' in imgProps ? imgProps.style : undefined}
    />
  ) : (
    <img
      src="/logo-640.webp"
      srcSet="/logo-640.webp 640w, /logo-941.webp 941w"
      sizes={imgProps.sizes}
      alt={variant === 'watermark' ? '' : alt}
      aria-hidden={variant === 'watermark' ? true : undefined}
      width={941}
      height={1672}
      loading={variant === 'watermark' ? 'lazy' : undefined}
      decoding="async"
      className={imgProps.className}
      style={'style' in imgProps ? imgProps.style : undefined}
    />
  )

  if (variant === 'nav') {
    return (
      <span
        className={`relative inline-flex items-center justify-center overflow-hidden rounded-full shrink-0 ${className || 'w-9 h-9'}`}
        style={{ background: '#000000' }}
      >
        {content}
      </span>
    )
  }

  return content
}
