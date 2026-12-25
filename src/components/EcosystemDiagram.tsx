import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { useReducedMotion } from 'framer-motion'
import { ArrowRight } from 'lucide-react'
import { HOME_COPY } from '../content/home'
import { StatusBadge } from './StatusBadge'
import { GateRing } from './GateRing'

type NodeId = 'contributors' | 'labs' | 'b2c' | 'pii' | 'cbc' | 'xray' | 'outputs' | 'customers'

const NODE_INFO: Record<NodeId, { title: string; desc: string; to?: string }> = {
  contributors: {
    title: 'Individual contributors',
    desc: HOME_COPY.ecosystem.leftSources[0].description,
    to: '/b2c',
  },
  labs: {
    title: 'Diagnostic labs',
    desc: HOME_COPY.ecosystem.leftSources[1].description,
    to: '/cbc-report-automation',
  },
  b2c: {
    title: 'Syntrix B2C',
    desc: HOME_COPY.ecosystem.modules[0].description,
    to: '/b2c',
  },
  pii: {
    title: 'B2B PII Engine',
    desc: HOME_COPY.ecosystem.modules[1].description,
    to: '/b2b-pii-engine',
  },
  cbc: {
    title: 'CBC Automation',
    desc: HOME_COPY.ecosystem.modules[2].description,
    to: '/cbc-report-automation',
  },
  xray: {
    title: 'X-ray Assist',
    desc: HOME_COPY.ecosystem.modules[3].description,
    to: '/xray-assist',
  },
  outputs: {
    title: 'Prepared data outputs (planned)',
    desc: HOME_COPY.ecosystem.rightStages[0].description,
  },
  customers: {
    title: 'AI developers and businesses (potential customers)',
    desc: HOME_COPY.ecosystem.rightStages[1].description,
  },
}

const RELATED: Record<NodeId, NodeId[]> = {
  contributors: ['contributors', 'b2c', 'outputs', 'customers'],
  b2c: ['contributors', 'b2c', 'outputs', 'customers'],
  pii: ['pii', 'outputs', 'customers'],
  labs: ['labs', 'cbc', 'xray'],
  cbc: ['labs', 'cbc'],
  xray: ['labs', 'xray'],
  outputs: ['b2c', 'pii', 'outputs', 'customers'],
  customers: ['b2c', 'pii', 'outputs', 'customers'],
}

function FlowConnector({
  active,
  dimmed,
  path,
  dot = false,
  dashed = false,
}: {
  active: boolean
  dimmed: boolean
  path: string
  dot?: boolean
  dashed?: boolean
}) {
  const prefersReduced = useReducedMotion()
  const opacity = active ? 1 : dimmed ? 0.14 : 0.65

  return (
    <svg viewBox="0 0 64 48" className="w-full h-12 overflow-visible" fill="none" aria-hidden="true">
      <path
        d={path}
        stroke={active ? 'var(--accent)' : '#F5F5F5'}
        strokeWidth="1.5"
        strokeOpacity={opacity}
        strokeLinecap="round"
        strokeDasharray={dashed ? '4 4' : undefined}
        className="transition-all duration-300"
      />
      {!dashed && (
        <>
          <path
            d={path}
            stroke={active ? 'var(--accent)' : '#F5F5F5'}
            strokeWidth="1.2"
            strokeOpacity={opacity * 0.45}
            strokeLinecap="round"
            transform="translate(0 5)"
            className="transition-all duration-300"
          />
          <path
            d={path}
            stroke={active ? 'var(--accent)' : '#F5F5F5'}
            strokeWidth="1"
            strokeOpacity={opacity * 0.22}
            strokeLinecap="round"
            transform="translate(0 10)"
            className="transition-all duration-300"
          />
        </>
      )}
      {dot && !prefersReduced && !dimmed && (
        <circle r="2.5" fill="var(--accent)" opacity={active ? 1 : 0.88}>
          <animateMotion dur="3.4s" repeatCount="indefinite" path={path} />
        </circle>
      )}
    </svg>
  )
}

export function EcosystemDiagram() {
  const [active, setActive] = useState<NodeId | null>(null)
  const navigate = useNavigate()

  const isHighlighted = (id: NodeId) => !active || RELATED[active].includes(id)
  const isEdgeActive = (from: NodeId, to: NodeId) =>
    active !== null && RELATED[active].includes(from) && RELATED[active].includes(to)
  const isEdgeDimmed = (from: NodeId, to: NodeId) =>
    active !== null && !isEdgeActive(from, to)

  const activeInfo = active ? NODE_INFO[active] : null

  const handleSelect = (id: NodeId) => setActive(id)
  const handleActivate = (id: NodeId) => {
    const dest = NODE_INFO[id].to
    if (dest) navigate(dest)
  }

  const nodeCardClass = (id: NodeId, clickable = false) =>
    `w-full text-left rounded-[16px] border px-4 py-3.5 transition-all duration-300 ${
      active === id
        ? 'border-[var(--accent)] bg-[#141414] shadow-[0_0_24px_var(--accent-glow)]'
        : isHighlighted(id)
          ? 'border-[var(--border-strong)] bg-[var(--card)] hover:border-[var(--accent)]/60'
          : 'border-[#1E1E1E] bg-[var(--surface)] opacity-65'
    } ${clickable ? 'cursor-pointer' : 'cursor-default'}`

  const upperMods = HOME_COPY.ecosystem.modules.filter((m) => m.id === 'b2c' || m.id === 'pii')
  const labMods = HOME_COPY.ecosystem.modules.filter((m) => m.id === 'cbc' || m.id === 'xray')

  return (
    <div className="rounded-[20px] border border-[#262626] bg-[#070707] p-5 md:p-8 lg:p-10">
      {/* Desktop exact 5-column aligned diagram */}
      <div className="hidden lg:grid grid-cols-[minmax(0,1fr)_56px_minmax(0,2.25fr)_56px_minmax(0,1fr)] items-stretch gap-y-4">
        {/* TOP ROW: Individual contributors -> [Upper band: B2C & PII Engine] -> Prepared data outputs */}
        <div className="flex items-center">
          <button
            type="button"
            onMouseEnter={() => handleSelect('contributors')}
            onMouseLeave={() => setActive(null)}
            onFocus={() => handleSelect('contributors')}
            onBlur={() => setActive(null)}
            onClick={() => handleActivate('contributors')}
            className={nodeCardClass('contributors', true)}
          >
            <p className="font-mono-label text-[9px] text-[#9A9A9A] mb-1">Source 01</p>
            <p className="font-display text-[15px] font-medium text-[#F5F5F5]">
              Individual contributors
            </p>
            <p className="text-[12px] text-[#9A9A9A] mt-1">Docs, surveys, guided images</p>
          </button>
        </div>

        {/* Left-top connector: Contributors -> B2C */}
        <div className="flex items-center">
          <FlowConnector
            path="M 0 19 L 64 19"
            active={isEdgeActive('contributors', 'b2c')}
            dimmed={isEdgeDimmed('contributors', 'b2c')}
            dot
          />
        </div>

        {/* Upper centre band: Infrastructure */}
        <div className="rounded-[20px] border border-[#3A3A3A] bg-black p-5 flex flex-col justify-center">
          <p className="font-mono-label text-[9.5px] text-[#CCCCCC] text-center mb-4 px-2">
            {HOME_COPY.ecosystem.bandTitle}
          </p>
          <div className="grid grid-cols-2 gap-3.5">
            {upperMods.map((mod) => {
              const id = mod.id as NodeId
              return (
                <button
                  key={mod.id}
                  type="button"
                  onMouseEnter={() => handleSelect(id)}
                  onMouseLeave={() => setActive(null)}
                  onFocus={() => handleSelect(id)}
                  onBlur={() => setActive(null)}
                  onClick={() => handleActivate(id)}
                  className={nodeCardClass(id, true)}
                >
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <p className="font-display text-[14px] font-medium text-[#F5F5F5]">
                      {mod.label}
                    </p>
                    <ArrowRight className="w-3.5 h-3.5 text-[#9A9A9A] shrink-0 mt-0.5" aria-hidden="true" />
                  </div>
                  <StatusBadge status={mod.status} label={mod.statusLabel} />
                </button>
              )
            })}
          </div>
        </div>

        {/* Right-top connector: Consented band -> Prepared data outputs (planned) */}
        <div className="flex items-center">
          <FlowConnector
            path="M 0 19 L 64 19"
            active={isEdgeActive('b2c', 'outputs') || isEdgeActive('pii', 'outputs')}
            dimmed={active !== null && !isEdgeActive('b2c', 'outputs') && !isEdgeActive('pii', 'outputs')}
            dot
          />
        </div>

        <div className="flex items-center">
          <div
            onMouseEnter={() => handleSelect('outputs')}
            onMouseLeave={() => setActive(null)}
            onFocus={() => handleSelect('outputs')}
            onBlur={() => setActive(null)}
            tabIndex={0}
            className={nodeCardClass('outputs', false)}
          >
            <p className="font-mono-label text-[9px] text-[#9A9A9A] mb-1">Output (planned)</p>
            <p className="font-display text-[15px] font-medium text-[#F5F5F5]">
              Prepared data outputs (planned)
            </p>
            <p className="text-[12px] text-[#9A9A9A] mt-1">Only consented, permitted records</p>
          </div>
        </div>

        {/* MIDDLE CONNECTOR ROW: literal dashed line from lab tools up into infrastructure through GateRing */}
        <div aria-hidden="true" />
        <div aria-hidden="true" />
        <div className="flex items-center justify-center gap-4 py-1">
          <div className="flex flex-col items-center">
            <span className="h-5 border-l border-dashed border-[#737373]" aria-hidden="true" />
            <GateRing size="xs" state="fail" />
            <span className="h-5 border-l border-dashed border-[#737373]" aria-hidden="true" />
          </div>
          <span className="font-mono-label text-[9.5px] text-[#CCCCCC] border border-dashed border-[#3A3A3A] rounded-full px-3.5 py-1 bg-black">
            {HOME_COPY.ecosystem.dashedLabel}
          </span>
        </div>
        <div aria-hidden="true" />
        {/* Vertical arrow: Prepared data outputs -> AI developers and businesses */}
        <div className="flex items-center justify-center" aria-hidden="true">
          <svg viewBox="0 0 24 44" className="w-5 h-10" fill="none">
            <path
              d="M12 2 V38 M7 32 L12 39 L17 32"
              stroke={isEdgeActive('outputs', 'customers') ? 'var(--accent)' : '#F5F5F5'}
              strokeOpacity={isEdgeActive('outputs', 'customers') ? 1 : active ? 0.16 : 0.65}
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>

        {/* BOTTOM ROW: Diagnostic labs -> [Lab tools: CBC & X-ray] | NO onward arrow */}
        <div className="flex items-center">
          <button
            type="button"
            onMouseEnter={() => handleSelect('labs')}
            onMouseLeave={() => setActive(null)}
            onFocus={() => handleSelect('labs')}
            onBlur={() => setActive(null)}
            onClick={() => handleActivate('labs')}
            className={nodeCardClass('labs', true)}
          >
            <p className="font-mono-label text-[9px] text-[#9A9A9A] mb-1">Source 02</p>
            <p className="font-display text-[15px] font-medium text-[#F5F5F5]">
              Diagnostic labs
            </p>
            <p className="text-[12px] text-[#9A9A9A] mt-1">Lab-owned reports & imaging</p>
          </button>
        </div>

        {/* Left-bottom connector: Diagnostic labs -> Lab tools */}
        <div className="flex items-center">
          <FlowConnector
            path="M 0 19 L 64 19"
            active={isEdgeActive('labs', 'cbc') || isEdgeActive('labs', 'xray')}
            dimmed={active !== null && !isEdgeActive('labs', 'cbc') && !isEdgeActive('labs', 'xray')}
            dot
          />
        </div>

        {/* Lower lab-scoped band — explicitly isolated from Prepared data outputs */}
        <div className="rounded-[20px] border border-[#262626] bg-[#0A0A0A] p-5">
          <p className="font-mono-label text-[9px] text-[#9A9A9A] text-center mb-3.5">
            Lab workflow tools — data stays with the lab
          </p>
          <div className="grid grid-cols-2 gap-3.5">
            {labMods.map((mod) => {
              const id = mod.id as NodeId
              return (
                <button
                  key={mod.id}
                  type="button"
                  onMouseEnter={() => handleSelect(id)}
                  onMouseLeave={() => setActive(null)}
                  onFocus={() => handleSelect(id)}
                  onBlur={() => setActive(null)}
                  onClick={() => handleActivate(id)}
                  className={nodeCardClass(id, true)}
                >
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <p className="font-display text-[14px] font-medium text-[#F5F5F5]">
                      {mod.label}
                    </p>
                    <ArrowRight className="w-3.5 h-3.5 text-[#9A9A9A] shrink-0 mt-0.5" aria-hidden="true" />
                  </div>
                  <StatusBadge status={mod.status} label={mod.statusLabel} />
                </button>
              )
            })}
          </div>
        </div>

        {/* Intentionally empty gutter — NO arrow implying automatic lab data flow onward */}
        <div aria-hidden="true" />

        <div className="flex items-center">
          <div
            onMouseEnter={() => handleSelect('customers')}
            onMouseLeave={() => setActive(null)}
            onFocus={() => handleSelect('customers')}
            onBlur={() => setActive(null)}
            tabIndex={0}
            className={nodeCardClass('customers', false)}
          >
            <p className="font-mono-label text-[9px] text-[#9A9A9A] mb-1">Potential B2B</p>
            <p className="font-display text-[15px] font-medium text-[#F5F5F5]">
              AI developers and businesses
            </p>
            <p className="text-[12px] text-[#9A9A9A] mt-1">(potential customers)</p>
          </div>
        </div>
      </div>

      {/* Mobile / tablet stacked interactive diagram */}
      <div className="lg:hidden space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {HOME_COPY.ecosystem.leftSources.map((src) => {
            const id = src.id as NodeId
            return (
              <button
                key={src.id}
                type="button"
                onClick={() => handleSelect(id)}
                className={nodeCardClass(id, true)}
              >
                <p className="font-mono-label text-[9px] text-[#9A9A9A] mb-1">Source</p>
                <p className="font-display text-[15px] font-medium text-[#F5F5F5]">{src.label}</p>
              </button>
            )
          })}
        </div>

        <div className="rounded-[18px] border border-[#3A3A3A] bg-black p-4 space-y-4">
          <p className="font-mono-label text-[9.5px] text-[#CCCCCC] text-center">
            {HOME_COPY.ecosystem.bandTitle}
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {upperMods.map((mod) => {
              const id = mod.id as NodeId
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => handleSelect(id)}
                  className={nodeCardClass(id, true)}
                >
                  <p className="font-display text-[14px] font-medium text-[#F5F5F5] mb-2">
                    {mod.label}
                  </p>
                  <StatusBadge status={mod.status} label={mod.statusLabel} />
                </button>
              )
            })}
          </div>

          {/* Dashed permission gate divider */}
          <div className="flex flex-col items-center gap-2 py-1">
            <span className="h-4 border-l border-dashed border-[#737373]" aria-hidden="true" />
            <span className="font-mono-label text-[9px] text-[#CCCCCC] border border-dashed border-[#525252] rounded-full px-3 py-1 text-center">
              {HOME_COPY.ecosystem.dashedLabel}
            </span>
            <span className="h-4 border-l border-dashed border-[#737373]" aria-hidden="true" />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {labMods.map((mod) => {
              const id = mod.id as NodeId
              return (
                <button
                  key={mod.id}
                  type="button"
                  onClick={() => handleSelect(id)}
                  className={nodeCardClass(id, true)}
                >
                  <p className="font-display text-[14px] font-medium text-[#F5F5F5] mb-2">
                    {mod.label}
                  </p>
                  <StatusBadge status={mod.status} label={mod.statusLabel} />
                </button>
              )
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {HOME_COPY.ecosystem.rightStages.map((stage) => {
            const id = stage.id as NodeId
            return (
              <button
                key={stage.id}
                type="button"
                onClick={() => handleSelect(id)}
                className={nodeCardClass(id, false)}
              >
                <p className="font-display text-[14px] font-medium text-[#F5F5F5]">{stage.label}</p>
              </button>
            )
          })}
        </div>
      </div>

      {/* Live description bar */}
      <div className="mt-6 pt-5 border-t border-[#262626] flex flex-col sm:flex-row sm:items-center justify-between gap-4 min-h-[60px]">
        <div>
          <p className="text-[14px] md:text-[15px] text-[#E5E5E5]">
            {activeInfo ? (
              <>
                <span className="font-medium text-white">{activeInfo.title}: </span>
                <span className="text-[#B5B5B5]">{activeInfo.desc}</span>
              </>
            ) : (
              <span className="text-[#9A9A9A]">{HOME_COPY.ecosystem.defaultHint}</span>
            )}
          </p>
        </div>
        {activeInfo?.to && (
          <button
            type="button"
            onClick={() => handleActivate(active!)}
            className="inline-flex items-center gap-2 font-mono-label text-[10px] text-[var(--accent)] border border-[var(--accent)]/45 rounded-full px-3.5 py-1.5 hover:bg-[var(--accent)] hover:text-[var(--accent-ink)] transition-colors shrink-0 cursor-pointer"
          >
            Open module <ArrowRight className="w-3 h-3" aria-hidden="true" />
          </button>
        )}
      </div>

      <p className="mt-4 font-mono-label text-[10px] text-[#8A8A8A] text-center">
        {HOME_COPY.ecosystem.caption}
      </p>
    </div>
  )
}
