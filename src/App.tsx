import { useState, useEffect, lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route, Navigate, useLocation } from 'react-router-dom'
import { AnimatePresence, LazyMotion, domAnimation, m, MotionConfig, useReducedMotion } from 'framer-motion'
import { Navbar } from './components/Navbar'
import { Footer } from './components/Footer'
import { Preloader } from './components/Preloader'
import { CursorGlow } from './components/CursorGlow'
import { HomePage } from './pages/HomePage'
import { B2CPage } from './pages/B2CPage'
import { B2BPiiPage } from './pages/B2BPiiPage'
import { CbcPage } from './pages/CbcPage'
import { XrayPage } from './pages/XrayPage'

// Dialogs are code-split and fetched only on first open.
const ContactDrawer = lazy(() =>
  import('./components/ContactForm').then((mod) => ({ default: mod.ContactDrawer }))
)
const PrivacyDrawer = lazy(() =>
  import('./components/PrivacyDrawer').then((mod) => ({ default: mod.PrivacyDrawer }))
)
const CommandPalette = lazy(() =>
  import('./components/CommandPalette').then((mod) => ({ default: mod.CommandPalette }))
)

function PageFallback() {
  return (
    <div className="min-h-[120vh] flex items-start justify-center pt-40">
      <span className="font-mono-label text-[11px] text-[#9A9A9A]">Loading...</span>
    </div>
  )
}

function AppShell() {
  const location = useLocation()
  const prefersReduced = useReducedMotion()

  const [contactOpen, setContactOpen] = useState(false)
  const [contactMounted, setContactMounted] = useState(false)
  const [contactTopic, setContactTopic] = useState('Diagnostic lab pilot')

  const [privacyOpen, setPrivacyOpen] = useState(false)
  const [privacyMounted, setPrivacyMounted] = useState(false)

  const [paletteOpen, setPaletteOpen] = useState(false)
  const [paletteMounted, setPaletteMounted] = useState(false)

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'auto' })
  }, [location.pathname])

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setPaletteMounted(true)
        setPaletteOpen((v) => !v)
      }
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [])

  const openContact = (topic = 'Diagnostic lab pilot') => {
    setContactTopic(topic)
    setContactMounted(true)
    setContactOpen(true)
  }

  const openPrivacy = () => {
    setPrivacyMounted(true)
    setPrivacyOpen(true)
  }

  const openPalette = () => {
    setPaletteMounted(true)
    setPaletteOpen(true)
  }

  return (
    <div className="relative min-h-screen bg-black text-[#F5F5F5] flex flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-full focus:bg-[#F5F5F5] focus:text-black focus:px-4 focus:py-2 focus:text-[13px] focus:font-medium"
      >
        Skip to main content
      </a>

      {location.pathname === '/' && <Preloader />}
      <CursorGlow />
      <Navbar onOpenContact={openContact} onOpenPalette={openPalette} />

      <main id="main-content" className="relative z-10 flex-1 min-h-[100svh]">
        <AnimatePresence mode="wait" initial={false}>
          <m.div
            key={location.pathname}
            initial={prefersReduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={prefersReduced ? undefined : { opacity: 0 }}
            transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            {!prefersReduced && (
              <m.div
                aria-hidden="true"
                className="pointer-events-none fixed top-0 left-0 right-0 h-[2px] z-[60] bg-gradient-to-r from-transparent via-[var(--accent)] to-transparent origin-left"
                initial={{ scaleX: 0, opacity: 0.9 }}
                animate={{ scaleX: 1, opacity: 0 }}
                transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              />
            )}
            <Suspense fallback={<PageFallback />}>
              <Routes location={location}>
                <Route path="/" element={<HomePage onOpenContact={openContact} />} />
                <Route path="/b2c" element={<B2CPage onOpenContact={openContact} />} />
                <Route path="/b2b-pii-engine" element={<B2BPiiPage onOpenContact={openContact} />} />
                <Route path="/cbc-report-automation" element={<CbcPage onOpenPrivacy={openPrivacy} />} />
                <Route path="/xray-assist" element={<XrayPage onOpenContact={openContact} />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </Suspense>
          </m.div>
        </AnimatePresence>
      </main>

      <Footer onOpenPrivacy={openPrivacy} onOpenContact={openContact} />

      {contactMounted && (
        <Suspense fallback={null}>
          <ContactDrawer
            open={contactOpen}
            topic={contactTopic}
            onClose={() => setContactOpen(false)}
            onOpenPrivacy={openPrivacy}
          />
        </Suspense>
      )}

      {privacyMounted && (
        <Suspense fallback={null}>
          <PrivacyDrawer open={privacyOpen} onClose={() => setPrivacyOpen(false)} />
        </Suspense>
      )}

      {paletteMounted && (
        <Suspense fallback={null}>
          <CommandPalette
            open={paletteOpen}
            onClose={() => setPaletteOpen(false)}
            onOpenContact={openContact}
            onOpenPrivacy={openPrivacy}
          />
        </Suspense>
      )}
    </div>
  )
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <LazyMotion features={domAnimation} strict>
        <BrowserRouter>
          <AppShell />
        </BrowserRouter>
      </LazyMotion>
    </MotionConfig>
  )
}
