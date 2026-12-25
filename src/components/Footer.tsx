import { useState } from 'react'
import { Link } from 'react-router-dom'
import { Copy, Check } from 'lucide-react'
import { BRAND, DISCLAIMERS, NAV_LINKS } from '../content/common'
import { SITE_CONFIG, isHttpUrl, isPlaceholder } from '../siteConfig'
import { LogoMark } from './LogoMark'

interface FooterProps {
  onOpenPrivacy: () => void
  onOpenContact: (topic?: string) => void
}

export function Footer({ onOpenPrivacy, onOpenContact }: FooterProps) {
  const socialLinks = [
    { label: 'LinkedIn', value: SITE_CONFIG.LINKEDIN },
    { label: 'Instagram', value: SITE_CONFIG.INSTAGRAM },
    { label: 'GitHub', value: SITE_CONFIG.GITHUB },
  ].filter((item) => item.value.trim().length > 0)

  const hasEmail = !isPlaceholder(SITE_CONFIG.EMAIL)
  const hasWhatsapp = !isPlaceholder(SITE_CONFIG.WHATSAPP)
  const [copied, setCopied] = useState(false)

  const copyEmail = () => {
    if (!hasEmail) return
    navigator.clipboard?.writeText(SITE_CONFIG.EMAIL).then(() => {
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    }).catch(() => {})
  }

  return (
    <footer className="relative border-t border-[var(--accent)]/45 bg-[var(--surface)] overflow-hidden">
      {/* Giant faded logo watermark centered on the ring and ribbons */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] md:w-[680px] aspect-square overflow-hidden opacity-[0.075]"
        style={{
          WebkitMaskImage:
            'radial-gradient(circle at 50% 50%, #000 38%, transparent 74%)',
          maskImage:
            'radial-gradient(circle at 50% 50%, #000 38%, transparent 74%)',
        }}
      >
        <div
          className="absolute w-full aspect-[941/1672]"
          style={{
            left: '50%',
            top: '50%',
            transform: 'translate(-49.8%, -46.0%)',
          }}
        >
          <LogoMark variant="watermark" className="w-full h-full object-contain" />
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-[1200px] px-5 md:px-8 pt-16 pb-12 md:pt-24 md:pb-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 pb-12 border-b border-[#262626]">
          <div className="md:col-span-5">
            <p className="font-display font-medium text-[20px] tracking-[0.22em] text-[#F5F5F5] mb-3">
              {BRAND.name}
            </p>
            <p className="font-mono-label text-[11px] text-[#9A9A9A] mb-5">
              {BRAND.coreLine}
            </p>
            <p className="text-[14px] leading-relaxed text-[#B5B5B5] max-w-sm">
              Founder: {BRAND.founder}. Co-builder: {BRAND.coBuilder}.
            </p>
            <p className="text-[13px] leading-relaxed text-[#9A9A9A] mt-3 max-w-sm">
              {DISCLAIMERS.dpdpNote}
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono-label text-[11px] text-[#9A9A9A] mb-4">Pages</p>
            <ul className="space-y-2.5">
              {NAV_LINKS.map((link) => (
                <li key={link.to}>
                  <Link
                    to={link.to}
                    className="text-[14px] text-[#D4D4D4] hover:text-[var(--accent)] transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="font-mono-label text-[11px] text-[#9A9A9A] mb-4">Contact</p>
            <ul className="space-y-2.5 text-[14px] text-[#D4D4D4]">
              <li>
                <span className="text-[#9A9A9A] mr-2">Email:</span>
                {hasEmail ? (
                  <span className="inline-flex items-center gap-2 flex-wrap">
                    <a
                      href={`mailto:${SITE_CONFIG.EMAIL}`}
                      className="hover:text-white underline underline-offset-4 decoration-[#3A3A3A]"
                    >
                      {SITE_CONFIG.EMAIL}
                    </a>
                    <button
                      type="button"
                      onClick={copyEmail}
                      aria-label="Copy email address"
                      className="inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] px-2 py-0.5 font-mono-label text-[9px] text-[var(--muted)] hover:text-[var(--accent)] hover:border-[var(--accent)]/60 cursor-pointer"
                    >
                      {copied ? <Check className="w-2.5 h-2.5 text-[var(--accent)]" aria-hidden="true" /> : <Copy className="w-2.5 h-2.5" aria-hidden="true" />}
                      {copied ? 'Copied' : 'Copy'}
                    </button>
                  </span>
                ) : (
                  <span className="font-mono text-[12px] text-[#B5B5B5]">{SITE_CONFIG.EMAIL}</span>
                )}
              </li>
              <li>
                <span className="text-[#9A9A9A] mr-2">WhatsApp:</span>
                {hasWhatsapp ? (
                  <a
                    href={`https://wa.me/${SITE_CONFIG.WHATSAPP.replace(/\D/g, '')}`}
                    target="_blank"
                    rel="noreferrer"
                    className="hover:text-white underline underline-offset-4 decoration-[#3A3A3A]"
                  >
                    {SITE_CONFIG.WHATSAPP}
                  </a>
                ) : (
                  <span className="font-mono text-[12px] text-[#B5B5B5]">{SITE_CONFIG.WHATSAPP}</span>
                )}
              </li>
              {socialLinks.map((social) => (
                <li key={social.label}>
                  <span className="text-[#9A9A9A] mr-2">{social.label}:</span>
                  {isHttpUrl(social.value) ? (
                    <a
                      href={social.value}
                      target="_blank"
                      rel="noreferrer"
                      className="hover:text-white underline underline-offset-4 decoration-[#3A3A3A]"
                    >
                      Visit
                    </a>
                  ) : (
                    <span className="font-mono text-[12px] text-[#B5B5B5]">{social.value}</span>
                  )}
                </li>
              ))}
              <li className="pt-2 flex flex-wrap gap-4">
                <button
                  type="button"
                  onClick={() => onOpenContact('General enquiry')}
                  className="text-[13px] text-[var(--text)] underline underline-offset-4 decoration-[var(--border-strong)] hover:text-[var(--accent)] hover:decoration-[var(--accent)] cursor-pointer"
                >
                  Open contact form
                </button>
                <button
                  type="button"
                  onClick={onOpenPrivacy}
                  className="text-[13px] text-[var(--muted)] underline underline-offset-4 decoration-[var(--border-strong)] hover:text-[var(--accent)] hover:decoration-[var(--accent)] cursor-pointer transition-colors"
                >
                  Privacy notice
                </button>
              </li>
            </ul>
          </div>
        </div>

        {/* Required disclaimers on every page */}
        <div className="pt-8 space-y-3 text-[13px] leading-relaxed text-[#9A9A9A]">
          <p className="text-[#CCCCCC]">{DISCLAIMERS.footerPrimary}</p>
          <p>{DISCLAIMERS.footerStage}</p>
          <p className="pt-2 text-[12px] text-[#808080]">
            © {new Date().getFullYear()} Syntrix ({BRAND.altName}). All site copy and configuration values are editable in source.
          </p>
        </div>
      </div>
    </footer>
  )
}
