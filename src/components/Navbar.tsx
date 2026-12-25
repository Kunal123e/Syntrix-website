import { useState, useEffect } from 'react'
import { NavLink, Link, useLocation } from 'react-router-dom'
import { Menu, X, Search } from 'lucide-react'
import { AnimatePresence, m, useReducedMotion } from 'framer-motion'
import { BRAND, NAV_LINKS } from '../content/common'
import { LogoMark } from './LogoMark'
import { PrimaryButton } from './Buttons'

interface NavbarProps {
  onOpenContact: (topic?: string) => void
  onOpenPalette: () => void
}

export function Navbar({ onOpenContact, onOpenPalette }: NavbarProps) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const location = useLocation()
  const prefersReduced = useReducedMotion()

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 transition-colors duration-300 ${
        scrolled || open
          ? 'bg-black/95 md:bg-black/85 md:backdrop-blur-md border-b border-[#262626]/80'
          : 'bg-black/75 border-b border-transparent'
      }`}
    >
      <div className="mx-auto max-w-[1200px] px-5 md:px-8 h-16 md:h-[72px] flex items-center justify-between gap-4">
        <Link
          to="/"
          className="inline-flex items-center gap-3 group shrink-0"
          aria-label="Syntrix home"
        >
          <LogoMark variant="nav" className="w-9 h-9" />
          <span className="font-display font-medium text-[15px] tracking-[0.22em] text-[#F5F5F5] group-hover:text-white transition-colors">
            {BRAND.name}
          </span>
        </Link>

        {/* Desktop navigation */}
        <nav aria-label="Main navigation" className="hidden lg:flex items-center gap-7">
          {NAV_LINKS.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === '/'}
              className="relative py-2 text-[13px] tracking-[0.01em] whitespace-nowrap group"
            >
              {({ isActive }) => (
                <>
                  <span
                    className={`transition-colors ${
                      isActive ? 'text-[var(--text)] font-medium' : 'text-[var(--muted)] group-hover:text-[var(--accent)]'
                    }`}
                  >
                    {item.label}
                  </span>
                  {isActive && (
                    <span
                      aria-hidden="true"
                      className="absolute left-0 right-0 -bottom-[1px] h-[2px] rounded-full bg-[var(--accent)] shadow-[0_0_12px_var(--accent-glow)]"
                    />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>

        <div className="flex items-center gap-2.5 shrink-0">
          {/* Desktop search-field trigger with white dot & border on hover */}
          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Open quick jump search"
            className="nav-search-btn hidden md:inline-flex items-center gap-2.5 rounded-full border border-[var(--border)] bg-[var(--surface)] hover:bg-[var(--card)] pl-3.5 pr-2 py-1.5 min-w-[140px] lg:min-w-[170px] justify-between text-[13px] text-[#A3A3A3] hover:text-[#FFFFFF] hover:border-[rgba(255,255,255,0.5)] transition-colors group cursor-pointer"
          >
            <span className="inline-flex items-center gap-2">
              <Search className="w-3.5 h-3.5 text-[#A3A3A3] group-hover:text-[#FFFFFF] transition-colors" aria-hidden="true" />
              <span>Search</span>
              <span
                aria-hidden="true"
                className="h-1.5 w-1.5 rounded-full bg-[#FFFFFF] opacity-0 group-hover:opacity-100 transition-opacity"
              />
            </span>
            <kbd className="rounded-md border border-[#3A3A3A] bg-black px-1.5 py-0.5 font-mono text-[10px] tracking-[0.04em] text-[#F5F5F5]">
              Ctrl K
            </kbd>
          </button>

          {/* Mobile icon search button */}
          <button
            type="button"
            onClick={onOpenPalette}
            aria-label="Open search palette"
            className="nav-search-btn md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#3A3A3A] bg-[var(--surface)] text-[#F5F5F5] hover:border-[rgba(255,255,255,0.6)] hover:text-[#FFFFFF] transition-colors cursor-pointer"
          >
            <Search className="w-4 h-4" aria-hidden="true" />
          </button>

          <div className="hidden sm:block">
            <PrimaryButton
              size="sm"
              onClick={() => onOpenContact('Diagnostic lab pilot')}
            >
              Partner with us
            </PrimaryButton>
          </div>

          <button
            type="button"
            aria-label={open ? 'Close menu' : 'Open menu'}
            aria-expanded={open}
            aria-controls="mobile-nav"
            onClick={() => setOpen((v) => !v)}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-[#3A3A3A] text-[#F5F5F5] hover:border-white/50 transition-colors cursor-pointer"
          >
            {open ? <X className="w-4 h-4" /> : <Menu className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Mobile menu drawer */}
      <AnimatePresence>
        {open && (
          <m.nav
            id="mobile-nav"
            aria-label="Mobile navigation"
            initial={prefersReduced ? false : { opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={prefersReduced ? undefined : { opacity: 0, height: 0 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden overflow-hidden border-t border-[#262626] bg-black/98"
          >
            <div className="px-5 py-6 flex flex-col gap-2">
              {NAV_LINKS.map((item) => (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.to === '/'}
                  className={({ isActive }) =>
                    `py-3 px-4 rounded-xl text-[16px] border transition-colors ${
                      isActive
                        ? 'text-[#F5F5F5] border-[#3A3A3A] bg-[#0C0C0C] font-medium'
                        : 'text-[#B5B5B5] border-transparent hover:text-[#F5F5F5]'
                    }`
                  }
                >
                  {item.label}
                </NavLink>
              ))}
              <div className="pt-4 mt-2 border-t border-[#262626] space-y-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setOpen(false)
                    onOpenPalette()
                  }}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-[#3A3A3A] py-2.5 font-mono-label text-[10px] text-[#CCCCCC] hover:text-white cursor-pointer"
                >
                  <Search className="w-3.5 h-3.5" aria-hidden="true" />
                  Quick jump
                </button>
                <PrimaryButton
                  className="w-full"
                  onClick={() => {
                    setOpen(false)
                    onOpenContact('Diagnostic lab pilot')
                  }}
                >
                  Partner with us
                </PrimaryButton>
              </div>
            </div>
          </m.nav>
        )}
      </AnimatePresence>
    </header>
  )
}
