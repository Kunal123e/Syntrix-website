export interface SiteConfig {
  /** Primary contact email displayed in footer, privacy notice, and mailto fallback. */
  EMAIL: string
  /** Optional WhatsApp number in international format without spaces, e.g. "9198XXXXXXXX". Leave empty or placeholder to hide link. */
  WHATSAPP: string
  /** LinkedIn profile or company URL. Leave empty to hide. */
  LINKEDIN: string
  /** Instagram profile URL. Leave empty to hide. */
  INSTAGRAM: string
  /** Optional GitHub URL — hidden automatically when empty. */
  GITHUB: string
  /** Optional HTTPS form POST endpoint (e.g. Formspree). Leave empty to use prefilled mailto fallback. */
  FORM_ENDPOINT: string
  /** Canonical production domain without trailing slash, e.g. "https://syntrix.in". */
  DOMAIN: string
  /** Toggle all SYNX digital reward UI and wording site-wide (also supports SHOW_SYNX=false env at build time). Default: true. */
  SHOW_SYNX: boolean
  /** Logo asset path. To switch to a vector logo later, drop it into /public/logo.svg and update this to '/logo.svg'. */
  LOGO_SRC: string
  /** Optional path to the 15-second CBC demo video (e.g. '/cbc-demo.mp4' placed in /public). Leave empty to show placeholder. */
  CBC_DEMO_VIDEO_SRC: string
}

export const SITE_CONFIG: SiteConfig = {
  EMAIL: 'syntrix.techh@gmail.com',
  WHATSAPP: '+91 93285 34524',
  LINKEDIN: 'https://www.linkedin.com/company/143942497/',
  INSTAGRAM: 'https://www.instagram.com/syntrix.hub/',
  GITHUB: '',
  FORM_ENDPOINT: '',
  DOMAIN: 'https://syntrix-domain-placeholder.example',
  SHOW_SYNX: true,
  LOGO_SRC: '/logo-640.webp',
  CBC_DEMO_VIDEO_SRC: '/media/cbc-demo.mp4',
}

export const isPlaceholder = (value: string): boolean => {
  const trimmed = value.trim()
  return (
    !trimmed ||
    trimmed === '[TO CONFIRM]' ||
    trimmed.includes('placeholder.example') ||
    trimmed.startsWith('[')
  )
}

export const isHttpUrl = (value: string): boolean =>
  /^https?:\/\//i.test(value.trim()) && !isPlaceholder(value)
