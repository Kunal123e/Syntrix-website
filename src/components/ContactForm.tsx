import { useState, useEffect, type FormEvent } from 'react'
import { AnimatePresence, m, useReducedMotion } from 'framer-motion'
import { X, CheckCircle2 } from 'lucide-react'
import { CONTACT_COPY, CONTACT_TOPICS } from '../content/common'
import { SITE_CONFIG, isHttpUrl, isPlaceholder } from '../siteConfig'
import { PrimaryButton } from './Buttons'

interface ContactFormProps {
  initialTopic?: string
  showCbcFields?: boolean
  onOpenPrivacy: () => void
  compact?: boolean
}

export function ContactForm({
  initialTopic = 'Diagnostic lab pilot',
  showCbcFields = false,
  onOpenPrivacy,
  compact = false,
}: ContactFormProps) {
  const [name, setName] = useState('')
  const [org, setOrg] = useState('')
  const [role, setRole] = useState('')
  const [city, setCity] = useState('')
  const [phone, setPhone] = useState('')
  const [email, setEmail] = useState('')
  const [topic, setTopic] = useState(initialTopic)
  const [volumeRange, setVolumeRange] = useState(CONTACT_COPY.volumeOptions[0])
  const [currentTool, setCurrentTool] = useState('')
  const [message, setMessage] = useState('')
  const [consent, setConsent] = useState(false)
  const [isAdult, setIsAdult] = useState(false)
  const [honeypot, setHoneypot] = useState('')

  const [submitting, setSubmitting] = useState(false)
  const [statusMessage, setStatusMessage] = useState<{ kind: 'ok' | 'error'; text: string } | null>(null)
  const [mailtoPreview, setMailtoPreview] = useState<string | null>(null)

  useEffect(() => {
    if (initialTopic) setTopic(initialTopic)
  }, [initialTopic])

  const requiresAgeCheck = topic === 'Contributor waitlist'
  const cbcFieldsVisible = showCbcFields || topic === 'CBC report automation pilot'

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setStatusMessage(null)
    setMailtoPreview(null)

    // Silent honeypot discard for automated bots
    if (honeypot.trim().length > 0) {
      setStatusMessage({ kind: 'ok', text: CONTACT_COPY.successEndpoint })
      return
    }

    if (!consent || (requiresAgeCheck && !isAdult)) {
      setStatusMessage({
        kind: 'error',
        text: requiresAgeCheck
          ? 'Please confirm both the privacy notice and that you are 18 or older.'
          : 'Please accept the privacy notice checkbox before submitting.',
      })
      return
    }

    const payload = {
      name: name.trim(),
      organisation: org.trim(),
      role: role.trim(),
      city: city.trim(),
      phoneOrWhatsApp: phone.trim(),
      email: email.trim(),
      topic,
      ...(cbcFieldsVisible ? { volumeRange, currentTool: currentTool.trim() } : {}),
      ...(requiresAgeCheck ? { ageConfirmed18Plus: true } : {}),
      message: message.trim(),
    }

    if (isHttpUrl(SITE_CONFIG.FORM_ENDPOINT)) {
      setSubmitting(true)
      try {
        const res = await fetch(SITE_CONFIG.FORM_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(payload),
        })
        if (!res.ok) throw new Error('Non-OK response')
        setStatusMessage({ kind: 'ok', text: CONTACT_COPY.successEndpoint })
        setName('')
        setOrg('')
        setRole('')
        setCity('')
        setPhone('')
        setEmail('')
        setCurrentTool('')
        setMessage('')
        setConsent(false)
        setIsAdult(false)
      } catch {
        setStatusMessage({ kind: 'error', text: CONTACT_COPY.errorFallback })
      } finally {
        setSubmitting(false)
      }
      return
    }

    // Mailto fallback (no browser storage)
    const subject = `[Syntrix Enquiry] ${topic} — ${name.trim() || org.trim()}`
    const lines = [
      `Name: ${payload.name}`,
      `Lab / Organisation: ${payload.organisation}`,
      `Role: ${payload.role}`,
      `City: ${payload.city}`,
      `Phone / WhatsApp: ${payload.phoneOrWhatsApp}`,
      `Email: ${payload.email}`,
      `Topic: ${payload.topic}`,
      ...(cbcFieldsVisible
        ? [`Volume range: ${volumeRange}`, `Current tool: ${currentTool.trim() || 'Not specified'}`]
        : []),
      ...(requiresAgeCheck ? ['Age confirmation: 18 or older confirmed'] : []),
      '',
      'Message:',
      payload.message,
    ]
    const body = lines.join('\n')

    if (!isPlaceholder(SITE_CONFIG.EMAIL)) {
      const href = `mailto:${SITE_CONFIG.EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
      window.location.href = href
      setStatusMessage({ kind: 'ok', text: CONTACT_COPY.successMailto })
    } else {
      setMailtoPreview(body)
      setStatusMessage({ kind: 'ok', text: CONTACT_COPY.placeholderEndpointNote })
    }
  }

  const inputClass =
    'w-full rounded-[12px] border border-[#262626] bg-black px-4 py-3 text-[15px] text-[#F5F5F5] placeholder:text-[#7A7A7A] focus:border-[#737373] focus:outline-none transition-colors'
  const labelClass = 'block font-mono-label text-[10px] text-[#9A9A9A] mb-2'

  return (
    <form onSubmit={handleSubmit} className="space-y-5" noValidate={false}>
      {/* Off-screen honeypot spam field */}
      <div className="sr-only" aria-hidden="true">
        <label htmlFor="syntrix-hp-field">Leave this field blank</label>
        <input
          id="syntrix-hp-field"
          type="text"
          name="website_url"
          tabIndex={-1}
          autoComplete="off"
          value={honeypot}
          onChange={(e) => setHoneypot(e.target.value)}
        />
      </div>

      <div className={`grid grid-cols-1 ${compact ? 'sm:grid-cols-2' : 'md:grid-cols-2'} gap-5`}>
        <div>
          <label htmlFor="cf-name" className={labelClass}>
            Name *
          </label>
          <input
            id="cf-name"
            type="text"
            required
            autoComplete="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Your full name"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="cf-org" className={labelClass}>
            Lab or organisation *
          </label>
          <input
            id="cf-org"
            type="text"
            required
            autoComplete="organization"
            value={org}
            onChange={(e) => setOrg(e.target.value)}
            placeholder="Organisation name"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="cf-role" className={labelClass}>
            Role *
          </label>
          <input
            id="cf-role"
            type="text"
            required
            value={role}
            onChange={(e) => setRole(e.target.value)}
            placeholder="e.g. Lab director, AI engineer"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="cf-city" className={labelClass}>
            City *
          </label>
          <input
            id="cf-city"
            type="text"
            required
            autoComplete="address-level2"
            value={city}
            onChange={(e) => setCity(e.target.value)}
            placeholder="City"
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="cf-phone" className={labelClass}>
            Phone or WhatsApp *
          </label>
          <input
            id="cf-phone"
            type="tel"
            required
            autoComplete="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="+91 ..."
            className={inputClass}
          />
        </div>

        <div>
          <label htmlFor="cf-email" className={labelClass}>
            Email *
          </label>
          <input
            id="cf-email"
            type="email"
            required
            autoComplete="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@organisation.com"
            className={inputClass}
          />
        </div>
      </div>

      <div>
        <label htmlFor="cf-topic" className={labelClass}>
          Topic *
        </label>
        <select
          id="cf-topic"
          required
          value={topic}
          onChange={(e) => setTopic(e.target.value)}
          className={inputClass}
        >
          {CONTACT_TOPICS.map((t) => (
            <option key={t} value={t} className="bg-black text-[#F5F5F5]">
              {t}
            </option>
          ))}
        </select>
      </div>

      {cbcFieldsVisible && (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          <div>
            <label htmlFor="cf-volume" className={labelClass}>
              Volume range (CBC reports)
            </label>
            <select
              id="cf-volume"
              value={volumeRange}
              onChange={(e) => setVolumeRange(e.target.value)}
              className={inputClass}
            >
              {CONTACT_COPY.volumeOptions.map((opt) => (
                <option key={opt} value={opt} className="bg-black text-[#F5F5F5]">
                  {opt}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label htmlFor="cf-tool" className={labelClass}>
              Current tool
            </label>
            <input
              id="cf-tool"
              type="text"
              value={currentTool}
              onChange={(e) => setCurrentTool(e.target.value)}
              placeholder="Excel, Google Sheets, LIS, other"
              className={inputClass}
            />
          </div>
        </div>
      )}

      <div>
        <p className="rounded-[10px] border border-dashed border-[#525252] bg-[#070707] px-3.5 py-2 font-mono-label text-[10px] text-[#E5E5E5] mb-3">
          {CONTACT_COPY.patientWarning}
        </p>
        <label htmlFor="cf-message" className={labelClass}>
          Message *
        </label>
        <textarea
          id="cf-message"
          rows={4}
          required
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Tell us about your workflow, research question, or interest..."
          className={`${inputClass} resize-y`}
        />
      </div>

      <div className="space-y-3 pt-1">
        {requiresAgeCheck && (
          <label className="flex items-start gap-3 cursor-pointer text-[14px] text-[#D4D4D4]">
            <input
              type="checkbox"
              required
              checked={isAdult}
              onChange={(e) => setIsAdult(e.target.checked)}
              className="mt-1 h-4 w-4 accent-[#F5F5F5] shrink-0"
            />
            <span>{CONTACT_COPY.ageConfirmLabel} *</span>
          </label>
        )}

        <label className="flex items-start gap-3 cursor-pointer text-[14px] text-[#D4D4D4]">
          <input
            type="checkbox"
            required
            checked={consent}
            onChange={(e) => setConsent(e.target.checked)}
            className="mt-1 h-4 w-4 accent-[#F5F5F5] shrink-0"
          />
          <span>
            {CONTACT_COPY.consentPrefix}
            <button
              type="button"
              onClick={onOpenPrivacy}
              className="text-[#F5F5F5] underline underline-offset-4 decoration-[#737373] hover:decoration-white cursor-pointer"
            >
              {CONTACT_COPY.consentLinkLabel}
            </button>
            {CONTACT_COPY.consentSuffix} *
          </span>
        </label>
      </div>

      <div className="pt-2 flex flex-wrap items-center gap-4">
        <PrimaryButton type="submit" disabled={submitting}>
          {submitting ? CONTACT_COPY.submittingLabel : CONTACT_COPY.submitLabel}
        </PrimaryButton>
        <span className="font-mono-label text-[10px] text-[#8A8A8A]">
          Zero browser storage · No uploads
        </span>
      </div>

      {statusMessage && (
        <div
          role="status"
          className={`rounded-[14px] border px-4 py-3 text-[14px] ${
            statusMessage.kind === 'ok'
              ? 'border-[#737373] bg-[#0C0C0C] text-[#F5F5F5]'
              : 'border-dashed border-[#A3A3A3] bg-black text-[#E5E5E5]'
          }`}
        >
          <div className="flex items-start gap-2.5">
            {statusMessage.kind === 'ok' && (
              <CheckCircle2 className="w-4 h-4 mt-0.5 shrink-0 text-[#F5F5F5]" aria-hidden="true" />
            )}
            <span>{statusMessage.text}</span>
          </div>
          {mailtoPreview && (
            <pre className="mt-3 max-h-40 overflow-auto rounded-[10px] border border-[#262626] bg-black p-3 font-mono text-[11px] text-[#B5B5B5] whitespace-pre-wrap">
              {mailtoPreview}
            </pre>
          )}
        </div>
      )}
    </form>
  )
}

interface ContactDrawerProps {
  open: boolean
  topic: string
  onClose: () => void
  onOpenPrivacy: () => void
}

export function ContactDrawer({ open, topic, onClose, onOpenPrivacy }: ContactDrawerProps) {
  const prefersReduced = useReducedMotion()

  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    const prev = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prev
      window.removeEventListener('keydown', onKey)
    }
  }, [open, onClose])

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center p-4 md:p-6"
          role="dialog"
          aria-modal="true"
          aria-labelledby="contact-drawer-title"
        >
          <m.div
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/82 backdrop-blur-sm"
          />
          <m.div
            initial={prefersReduced ? false : { opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-[20px] border border-[#3A3A3A] bg-[#070707] p-6 md:p-9"
          >
            <div className="flex items-start justify-between gap-4 mb-6 pb-5 border-b border-[#262626]">
              <div>
                <p className="font-mono-label text-[11px] text-[#9A9A9A] mb-2">Contact Syntrix</p>
                <h2
                  id="contact-drawer-title"
                  className="font-display text-[26px] md:text-[32px] font-medium tracking-[-0.03em] text-[#F5F5F5]"
                >
                  {CONTACT_COPY.heading}
                </h2>
                <p className="text-[14px] text-[#9A9A9A] mt-1">{CONTACT_COPY.sub}</p>
              </div>
              <button
                type="button"
                aria-label="Close contact form"
                onClick={onClose}
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[#3A3A3A] text-[#F5F5F5] hover:border-white/60 transition-colors cursor-pointer shrink-0"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <ContactForm
              initialTopic={topic}
              showCbcFields={topic === 'CBC report automation pilot'}
              onOpenPrivacy={onOpenPrivacy}
              compact
            />
          </m.div>
        </div>
      )}
    </AnimatePresence>
  )
}
