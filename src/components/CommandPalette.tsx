import { useState, useEffect, useMemo, useRef, type ReactNode } from 'react'
import { useNavigate } from 'react-router-dom'
import { AnimatePresence, m, useReducedMotion } from 'framer-motion'
import {
  Search,
  Home,
  Users,
  ShieldCheck,
  FileSpreadsheet,
  ScanLine,
  Workflow,
  Activity,
  Mail,
  Lock,
  Copy,
  Sparkles,
  type LucideIcon,
} from 'lucide-react'
import { SITE_CONFIG, isPlaceholder } from '../siteConfig'

interface CommandItem {
  id: string
  group: 'Suggested' | 'Pages' | 'Demos' | 'Sections' | 'Contact' | 'Actions'
  label: string
  subtitle: string
  hint: 'Open' | 'Jump' | 'Copy'
  icon: LucideIcon
  action: () => void
}

interface CommandPaletteProps {
  open: boolean
  onClose: () => void
  onOpenContact: (topic: string) => void
  onOpenPrivacy: () => void
}

function highlightMatch(text: string, query: string): ReactNode {
  const q = query.trim()
  if (!q) return text
  const lower = text.toLowerCase()
  const target = q.toLowerCase()
  const idx = lower.indexOf(target)
  if (idx === -1) return text
  return (
    <>
      {text.slice(0, idx)}
      <span className="font-bold underline decoration-1 underline-offset-[3px]">
        {text.slice(idx, idx + q.length)}
      </span>
      {text.slice(idx + q.length)}
    </>
  )
}

export function CommandPalette({
  open,
  onClose,
  onOpenContact,
  onOpenPrivacy,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('')
  const [activeIdx, setActiveIdx] = useState(0)
  const [isNarrow, setIsNarrow] = useState(
    () => typeof window !== 'undefined' && window.matchMedia('(max-width: 479px)').matches
  )
  const modalRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)
  const listRef = useRef<HTMLDivElement>(null)
  const returnFocusRef = useRef<HTMLElement | null>(null)
  const navigate = useNavigate()
  const prefersReduced = useReducedMotion()

  const go = (to: string, hash?: string) => {
    onClose()
    navigate(to)
    if (hash) {
      window.setTimeout(() => {
        document.getElementById(hash)?.scrollIntoView({ behavior: prefersReduced ? 'auto' : 'smooth' })
      }, 120)
    }
  }

  const allItems = useMemo<CommandItem[]>(() => {
    const base: CommandItem[] = [
      { id: 'home', group: 'Pages', label: 'Overview', subtitle: 'Ecosystem hub, problem & build state', hint: 'Open', icon: Home, action: () => go('/') },
      { id: 'b2c', group: 'Pages', label: 'Syntrix B2C', subtitle: 'Individual contributor modes & preview', hint: 'Open', icon: Users, action: () => go('/b2c') },
      { id: 'pii', group: 'Pages', label: 'B2B PII Engine', subtitle: 'Local-first redaction & cloud gate', hint: 'Open', icon: ShieldCheck, action: () => go('/b2b-pii-engine') },
      { id: 'cbc', group: 'Pages', label: 'CBC Report Automation', subtitle: 'PDF to Excel or Google Sheets workflow', hint: 'Open', icon: FileSpreadsheet, action: () => go('/cbc-report-automation') },
      { id: 'xray', group: 'Pages', label: 'X-ray Assist', subtitle: 'Planned imaging draft concept', hint: 'Open', icon: ScanLine, action: () => go('/xray-assist') },
      { id: 'eco', group: 'Demos', label: 'Ecosystem diagram', subtitle: 'Trace data paths across modules', hint: 'Jump', icon: Workflow, action: () => go('/', 'ecosystem') },
      { id: 'b2c-demo', group: 'Demos', label: 'B2C contributor preview', subtitle: 'Documents, survey & framing simulation', hint: 'Jump', icon: Sparkles, action: () => go('/b2c', 'demo') },
      { id: 'pii-demo', group: 'Demos', label: 'Before → After redaction preview', subtitle: 'Fictional sample identifiers & gate design', hint: 'Jump', icon: ShieldCheck, action: () => go('/b2b-pii-engine', 'pipeline') },
      { id: 'cbc-demo', group: 'Demos', label: 'CBC Automation Demo & preview', subtitle: 'Prototype demo video and PDF-to-sheet preview', hint: 'Jump', icon: FileSpreadsheet, action: () => go('/cbc-report-automation', 'video') },
      { id: 'xray-demo', group: 'Demos', label: 'X-ray concept preview panel', subtitle: 'Placeholder findings & reticle focus', hint: 'Jump', icon: ScanLine, action: () => go('/xray-assist', 'demo') },
      { id: 'status', group: 'Sections', label: 'Status board', subtitle: 'Honest maturity level for every module', hint: 'Jump', icon: Activity, action: () => go('/', 'status') },
      { id: 'team', group: 'Sections', label: 'Team & roadmap', subtitle: 'Founders & now / next / later horizon', hint: 'Jump', icon: Users, action: () => go('/', 'team') },
      { id: 'c-lab', group: 'Contact', label: 'CBC pilot / Diagnostic lab', subtitle: 'Request a 30-day pilot with sample reports', hint: 'Open', icon: Mail, action: () => { onClose(); onOpenContact('Diagnostic lab pilot') } },
      { id: 'c-ai', group: 'Contact', label: 'Contact: AI lab or developer', subtitle: 'Discuss prepared data workflows', hint: 'Open', icon: Mail, action: () => { onClose(); onOpenContact('AI lab or developer') } },
      { id: 'c-inv', group: 'Contact', label: 'Contact: Grant or investor', subtitle: 'Connect with the founding team', hint: 'Open', icon: Mail, action: () => { onClose(); onOpenContact('Grant or investor') } },
      { id: 'c-wait', group: 'Contact', label: 'Join contributor waitlist (18+)', subtitle: 'Register interest for B2C tasks', hint: 'Open', icon: Users, action: () => { onClose(); onOpenContact('Contributor waitlist') } },
      { id: 'priv', group: 'Actions', label: 'Privacy notice', subtitle: 'How contact form data is handled', hint: 'Open', icon: Lock, action: () => { onClose(); onOpenPrivacy() } },
    ]
    if (!isPlaceholder(SITE_CONFIG.EMAIL)) {
      base.push({
        id: 'copy-email',
        group: 'Actions',
        label: `Copy email (${SITE_CONFIG.EMAIL})`,
        subtitle: 'Copy contact address to clipboard',
        hint: 'Copy',
        icon: Copy,
        action: () => {
          navigator.clipboard?.writeText(SITE_CONFIG.EMAIL).catch(() => {})
          onClose()
        },
      })
    }
    return base
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [navigate, onClose, onOpenContact, onOpenPrivacy])

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase()
    if (!q) {
      const suggested: CommandItem[] = [
        { ...allItems.find((i) => i.id === 'home')!, id: 'sug-home', group: 'Suggested', label: 'Home' },
        { ...allItems.find((i) => i.id === 'c-lab')!, id: 'sug-cbc-pilot', group: 'Suggested', label: 'CBC pilot' },
        { ...allItems.find((i) => i.id === 'priv')!, id: 'sug-privacy', group: 'Suggested', label: 'Privacy notice' },
      ]
      return [...suggested, ...allItems]
    }
    const qFlat = q.replace(/-/g, '')
    return allItems.filter((item) => {
      const hay = `${item.label} ${item.subtitle} ${item.group} ${item.hint}`.toLowerCase()
      return hay.includes(q) || hay.replace(/-/g, '').includes(qFlat)
    })
  }, [allItems, query])

  const grouped = useMemo(() => {
    const order: CommandItem['group'][] = ['Suggested', 'Pages', 'Demos', 'Sections', 'Contact', 'Actions']
    const map = new Map<CommandItem['group'], { item: CommandItem; flatIdx: number }[]>()
    filtered.forEach((item, flatIdx) => {
      const bucket = map.get(item.group) ?? []
      bucket.push({ item, flatIdx })
      map.set(item.group, bucket)
    })
    return order.filter((g) => map.has(g)).map((g) => [g, map.get(g)!] as const)
  }, [filtered])

  // Track narrow screens (< 480px) so the search placeholder never truncates
  useEffect(() => {
    const mq = window.matchMedia('(max-width: 479px)')
    const onChange = () => setIsNarrow(mq.matches)
    onChange()
    mq.addEventListener('change', onChange)
    return () => mq.removeEventListener('change', onChange)
  }, [])

  // Save & restore focus on open/close
  useEffect(() => {
    if (open) {
      returnFocusRef.current = document.activeElement as HTMLElement | null
      window.setTimeout(() => inputRef.current?.focus(), 16)
    } else {
      setQuery('')
      if (returnFocusRef.current && document.contains(returnFocusRef.current)) {
        returnFocusRef.current.focus()
        returnFocusRef.current = null
      }
    }
  }, [open])

  useEffect(() => {
    setActiveIdx(0)
  }, [query, open])

  useEffect(() => {
    if (!open) return
    const activeEl = listRef.current?.querySelector(`[data-cmd-idx="${activeIdx}"]`)
    activeEl?.scrollIntoView({ block: 'nearest' })
  }, [activeIdx, open])

  // Keyboard navigation + focus trap inside modal dialog
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault()
        onClose()
      } else if (e.key === 'ArrowDown') {
        e.preventDefault()
        setActiveIdx((i) => (filtered.length ? (i + 1) % filtered.length : 0))
      } else if (e.key === 'ArrowUp') {
        e.preventDefault()
        setActiveIdx((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0))
      } else if (e.key === 'Enter' && filtered[activeIdx]) {
        e.preventDefault()
        filtered[activeIdx].action()
      } else if (e.key === 'Tab' && modalRef.current) {
        const focusables = Array.from(
          modalRef.current.querySelectorAll<HTMLElement>(
            'input, button:not([disabled]), [tabindex]:not([tabindex="-1"])'
          )
        )
        if (!focusables.length) return
        const first = focusables[0]
        const last = focusables[focusables.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [open, filtered, activeIdx, onClose])

  const activeItem = filtered[activeIdx]
  const activeOptionId = activeItem ? `cmdk-opt-${activeItem.id}` : undefined

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-[95] flex items-start justify-center pt-[10vh] px-2 sm:px-4"
          role="dialog"
          aria-modal="true"
          aria-label="Quick navigation command palette"
        >
          <m.div
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0 }}
            transition={{ duration: 0.16 }}
            onClick={onClose}
            className="absolute inset-0 bg-black/80 md:backdrop-blur-md"
          />
          <m.div
            ref={modalRef}
            initial={prefersReduced ? false : { opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.16, ease: [0.22, 1, 0.36, 1] }}
            className="cmdk-dialog relative z-10 w-[calc(100%-16px)] sm:w-full max-w-[640px] rounded-[16px] border border-[var(--border-strong)] bg-[#0A0A0A] overflow-hidden shadow-[0_32px_100px_rgba(0,0,0,0.92),0_0_40px_rgba(255,255,255,0.06)]"
          >
            {/* Search field header with animated white focus underline */}
            <div className="relative flex items-center gap-3 px-4 sm:px-5 py-3.5 border-b border-[var(--border)] focus-within:border-[rgba(255,255,255,0.35)] transition-colors group">
              <Search className="w-[18px] h-[18px] text-[#F5F5F5] shrink-0" aria-hidden="true" />
              <input
                ref={inputRef}
                type="text"
                role="combobox"
                aria-expanded={open}
                aria-controls="cmdk-listbox"
                aria-autocomplete="list"
                aria-activedescendant={activeOptionId}
                aria-label="Search pages, demos, contact"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder={isNarrow ? 'Search...' : 'Search pages, demos, contact...'}
                className="flex-1 min-w-0 bg-transparent text-[18px] leading-snug text-[#F5F5F5] placeholder:text-[#8A8A8A] caret-[#FFFFFF] focus:outline-none"
                style={{ outline: 'none' }}
              />
              {query && (
                <button
                  type="button"
                  onClick={() => {
                    setQuery('')
                    inputRef.current?.focus()
                  }}
                  className="text-[11px] font-mono text-[#A3A3A3] hover:text-[#FFFFFF] px-2 py-1 rounded-md border border-[#3A3A3A] cursor-pointer shrink-0"
                >
                  Clear
                </button>
              )}
              <kbd className="rounded-md border border-[#3A3A3A] bg-black px-2 py-1 font-mono text-[10px] text-[#A3A3A3] shrink-0">
                ESC
              </kbd>
              <span
                aria-hidden="true"
                className="cmdk-focus-line pointer-events-none absolute left-0 right-0 bottom-[-1px] h-[1px] bg-[#FFFFFF] origin-left"
              />
            </div>

            {/* Grouped listbox results */}
            <div
              id="cmdk-listbox"
              ref={listRef}
              role="listbox"
              aria-label="Search results"
              className="cmdk-scroll max-h-[52vh] overflow-y-auto px-2 py-2.5 space-y-3"
            >
              {grouped.length === 0 ? (
                <p className="px-5 py-12 text-center text-[14px] text-[#A3A3A3]">
                  No results. Try &apos;x-ray&apos;, &apos;pilot&apos; or &apos;privacy&apos;.
                </p>
              ) : (
                grouped.map(([groupName, entries]) => (
                  <div key={groupName} role="group" aria-label={groupName}>
                    <p
                      className="px-3 pb-1 font-mono text-[10.5px] tracking-[0.12em] uppercase text-[#8A8A8A]"
                      style={{ fontVariantCaps: 'all-small-caps' }}
                    >
                      {groupName}
                    </p>
                    <div className="space-y-0.5">
                      {entries.map(({ item, flatIdx }) => {
                        const selected = flatIdx === activeIdx
                        const Icon = item.icon
                        return (
                          <button
                            key={item.id}
                            id={`cmdk-opt-${item.id}`}
                            type="button"
                            role="option"
                            aria-selected={selected}
                            data-cmd-idx={flatIdx}
                            onMouseEnter={() => setActiveIdx(flatIdx)}
                            onClick={item.action}
                            style={
                              prefersReduced
                                ? undefined
                                : { animationDelay: `${Math.min(flatIdx, 8) * 18}ms` }
                            }
                            className={`cmdk-row relative w-full px-3 py-2 rounded-[10px] flex items-center justify-between gap-3 text-left transition-colors cursor-pointer ${
                              selected
                                ? 'bg-[rgba(255,255,255,0.06)] text-[#FFFFFF]'
                                : 'bg-transparent text-[#F5F5F5] hover:bg-[rgba(255,255,255,0.03)]'
                            }`}
                          >
                            {selected && (
                              <span
                                aria-hidden="true"
                                className="absolute left-0 top-1.5 bottom-1.5 w-[2px] rounded-full bg-[#FFFFFF]"
                              />
                            )}
                            <div className="flex items-center gap-3 min-w-0">
                              <span
                                className={`inline-flex h-8 w-8 items-center justify-center rounded-[8px] border shrink-0 transition-colors ${
                                  selected
                                    ? 'bg-[rgba(255,255,255,0.10)] border-[rgba(255,255,255,0.5)] text-[#FFFFFF]'
                                    : 'bg-[rgba(255,255,255,0.03)] border-[rgba(255,255,255,0.18)] text-[#F5F5F5]'
                                }`}
                              >
                                <Icon className="w-4 h-4" aria-hidden="true" />
                              </span>
                              <div className="min-w-0">
                                <p
                                  className={`text-[14px] font-medium truncate leading-snug ${
                                    selected ? 'text-[#FFFFFF]' : 'text-[#F5F5F5]'
                                  }`}
                                >
                                  {highlightMatch(item.label, query)}
                                </p>
                                <p className="text-[12px] text-[#A3A3A3] truncate leading-snug">
                                  {item.subtitle}
                                </p>
                              </div>
                            </div>
                            <span
                              className={`font-mono text-[10.5px] shrink-0 ${
                                selected ? 'text-[#FFFFFF]' : 'text-[#A3A3A3]'
                              }`}
                            >
                              {item.hint}
                            </span>
                          </button>
                        )
                      })}
                    </div>
                  </div>
                ))
              )}
            </div>

            {/* Footer bar with exact lowercase hints and bordered kbd chips */}
            <div className="px-4 sm:px-5 py-2.5 border-t border-[var(--border)] bg-black/70 flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-[#8A8A8A]">
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1.5">
                  <kbd className="rounded border border-[#3A3A3A] bg-black px-1.5 py-0.5 text-[10px] text-[#A3A3A3]">
                    ↑↓
                  </kbd>
                  <span>navigate</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <kbd className="rounded border border-[#3A3A3A] bg-black px-1.5 py-0.5 text-[10px] text-[#A3A3A3]">
                    ↵
                  </kbd>
                  <span>open</span>
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <kbd className="rounded border border-[#3A3A3A] bg-black px-1.5 py-0.5 text-[10px] text-[#A3A3A3]">
                    esc
                  </kbd>
                  <span>close</span>
                </span>
              </div>
              <span className="text-[#8A8A8A]">{filtered.length}</span>
            </div>
          </m.div>
        </div>
      )}
    </AnimatePresence>
  )
}
