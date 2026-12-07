import { useState, type CSSProperties, type ReactNode } from 'react'
import {
  isStudioBlockKind,
  isStudioChartKind,
  resolveStudioComponent,
  type StudioComponentKind
} from '../../../shared/studioCatalog'
import { renderStudioBlock } from './StudioBlocksRenderer'
import { renderStudioChart } from './StudioChartsRenderer'
import {
  IconAlertFill,
  IconCalendar,
  IconCheck,
  IconCheckCircleFill,
  IconChevronDown,
  IconChevronLeft,
  IconChevronRight,
  IconClock,
  IconClose,
  IconCopy,
  IconFileCode,
  IconFolder,
  IconGoogle,
  IconHome,
  IconInfoFill,
  IconMail,
  IconMinus,
  IconPlus,
  IconSearch,
  IconShieldStar,
  IconSparkle,
  IconTrash,
  IconUploadCloud
} from './studioIcons'

export type StudioRenderableItem = {
  name: string
  text?: string
  width: number
  height: number
  color?: string
  background?: string
  borderRadius?: number
  studioComponent?: string
  studioVariant?: string
}

type StudioElementRendererProps = {
  item: StudioRenderableItem
  interactive?: boolean
  preview?: boolean
  onClick?: () => void
}

function firstLine(text: string | undefined, fallback: string): string {
  const clean = (text ?? '').split('\n')[0]?.trim()
  return clean || fallback
}

function secondLine(text: string | undefined, fallback: string): string {
  const lines = (text ?? '').split('\n').map((l) => l.trim()).filter(Boolean)
  return lines[1] || fallback
}

/** 1. Accordion */
function StudioAccordion({ interactive }: { interactive: boolean }) {
  const [openIdx, setOpenIdx] = useState(0)
  const items = [
    { q: 'How do workspace kits sync?', a: 'Kits install locally and stay versioned with your project tokens.' },
    { q: 'Can I export clean React + Tailwind?', a: 'Every frame compiles directly into semantic JSX components.' },
    { q: 'Does it work completely offline?', a: 'Yes — all projects, libraries, and tokens live on disk.' }
  ]
  return (
    <div className="sk-card" style={{ width: '100%', overflow: 'hidden', borderRadius: 12 }}>
      {items.map((row, idx) => {
        const isOpen = openIdx === idx
        return (
          <div
            key={row.q}
            style={{
              borderTop: idx > 0 ? '1px solid var(--sk-border-subtle)' : undefined,
              padding: '10px 14px'
            }}
          >
            <button
              type="button"
              onClick={interactive ? () => setOpenIdx(isOpen ? -1 : idx) : undefined}
              style={{
                width: '100%',
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 8,
                background: 'transparent',
                border: 0,
                padding: 0,
                color: 'var(--sk-text)',
                fontSize: 13,
                fontWeight: 500,
                textAlign: 'left',
                cursor: interactive ? 'pointer' : 'default'
              }}
            >
              <span>{row.q}</span>
              <IconChevronDown
                size={15}
                color="var(--sk-text-2)"
                style={{ transform: isOpen ? 'rotate(180deg)' : undefined, transition: 'transform 0.16s ease', flexShrink: 0 }}
              />
            </button>
            {isOpen && (
              <p style={{ margin: '6px 0 0', fontSize: 12, color: 'var(--sk-text-2)', lineHeight: 1.45 }}>
                {row.a}
              </p>
            )}
          </div>
        )
      })}
    </div>
  )
}

/** 2. Announcement Card (BoardUI Event Card node 3718:2317) */
function StudioAnnouncement({ item, interactive, onClick }: { item: StudioRenderableItem; interactive: boolean; onClick?: () => void }) {
  const title = firstLine(item.text, 'Two new components')
  const desc = secondLine(item.text, 'Carousel and Input OTP are installable directly into your workspace today.')
  return (
    <div
      className="sk-card"
      style={{
        position: 'relative',
        width: '100%',
        padding: 12,
        borderRadius: 12,
        display: 'flex',
        flexDirection: 'column',
        gap: 10,
        boxShadow: 'none'
      }}
    >
      <span
        aria-hidden="true"
        style={{
          position: 'absolute',
          top: 10,
          right: 10,
          width: 22,
          height: 22,
          borderRadius: 6,
          display: 'grid',
          placeItems: 'center',
          color: 'var(--sk-text-2)'
        }}
      >
        <IconClose size={13} />
      </span>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 5 }}>
        <IconShieldStar size={20} color="#3392ff" />
        <div style={{ fontSize: 13.5, fontWeight: 600, color: 'var(--sk-text)', paddingRight: 20 }}>{title}</div>
        <div style={{ fontSize: 12, color: 'var(--sk-text-2)', lineHeight: 1.4 }}>{desc}</div>
      </div>
      <button
        type="button"
        className="sk-btn sk-btn-secondary sk-btn-sm"
        style={{ width: '100%' }}
        onClick={interactive ? onClick : undefined}
      >
        See what&apos;s new
      </button>
    </div>
  )
}

/** 3. Avatar (BoardUI Avatar Group) */
function StudioAvatar({ item }: { item: StudioRenderableItem }) {
  const customInitials = (item.text ?? '').trim().slice(0, 2).toUpperCase() || 'EV'
  const avatars = [
    { initials: 'JC', bg: 'linear-gradient(135deg, #6366f1, #4f46e5)', online: true },
    { initials: 'AL', bg: 'linear-gradient(135deg, #ec4899, #db2777)', online: false },
    { initials: 'KV', bg: 'linear-gradient(135deg, #10b981, #059669)', online: true },
    { initials: customInitials, bg: 'linear-gradient(180deg, #3392ff, #155dfc)', online: true }
  ]
  return (
    <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
      {avatars.map((av, idx) => (
        <div
          key={`${av.initials}-${idx}`}
          style={{
            position: 'relative',
            width: 38,
            height: 38,
            borderRadius: 999,
            background: av.bg,
            color: '#ffffff',
            fontSize: 12.5,
            fontWeight: 600,
            display: 'grid',
            placeItems: 'center',
            marginLeft: idx > 0 ? -10 : 0,
            boxShadow: '0 0 0 2.5px var(--sk-surface), inset 0 1px 0 rgba(255,255,255,0.28)'
          }}
        >
          {av.initials}
          {idx === avatars.length - 1 && (
            <span
              style={{
                position: 'absolute',
                right: 0,
                bottom: 0,
                width: 10,
                height: 10,
                borderRadius: 999,
                background: '#22c55e',
                boxShadow: '0 0 0 2px var(--sk-surface)'
              }}
            />
          )}
        </div>
      ))}
    </div>
  )
}

/** 4. Breadcrumb */
function StudioBreadcrumb() {
  return (
    <nav aria-label="Breadcrumb" style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 13 }}>
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 5, color: 'var(--sk-text-2)', fontWeight: 500 }}>
        <IconHome size={14} color="var(--sk-text-3)" />
        Workspace
      </span>
      <IconChevronRight size={13} color="var(--sk-text-3)" />
      <span style={{ color: 'var(--sk-text-2)', fontWeight: 500 }}>Studio</span>
      <IconChevronRight size={13} color="var(--sk-text-3)" />
      <span style={{ color: 'var(--sk-text)', fontWeight: 600 }}>Analytics</span>
    </nav>
  )
}

/** 5. Button (BoardUI Primary / Secondary / Ghost / Danger) */
function StudioButton({ item, interactive, onClick }: { item: StudioRenderableItem; interactive: boolean; onClick?: () => void }) {
  const variant = item.studioVariant === 'secondary' || item.studioVariant === 'ghost' || item.studioVariant === 'danger'
    ? item.studioVariant
    : 'primary'
  const label = firstLine(item.text, 'Deploy Project')
  return (
    <button
      type="button"
      className={`sk-btn sk-btn-${variant}`}
      style={{ width: '100%', height: '100%', minHeight: 36 }}
      onClick={interactive ? onClick : undefined}
    >
      {variant === 'primary' && <IconPlus size={16} />}
      {variant === 'danger' && <IconTrash size={15} />}
      <span>{label}</span>
    </button>
  )
}

/** 6. Button Group */
function StudioButtonGroup({ interactive }: { interactive: boolean }) {
  const [selected, setSelected] = useState('Week')
  const items = ['Day', 'Week', 'Month', 'Year']
  return (
    <div
      style={{
        display: 'inline-flex',
        borderRadius: 10,
        border: '1px solid var(--sk-border)',
        background: 'var(--sk-surface)',
        boxShadow: 'var(--sk-shadow-xs)',
        overflow: 'hidden'
      }}
    >
      {items.map((label, idx) => {
        const active = selected === label
        return (
          <button
            key={label}
            type="button"
            onClick={interactive ? () => setSelected(label) : undefined}
            style={{
              height: 34,
              padding: '0 13px',
              border: 0,
              borderLeft: idx > 0 ? '1px solid var(--sk-border)' : undefined,
              background: active ? 'var(--sk-surface-3)' : 'transparent',
              color: active ? 'var(--sk-text)' : 'var(--sk-text-2)',
              fontSize: 13,
              fontWeight: active ? 600 : 500,
              cursor: interactive ? 'pointer' : 'default'
            }}
          >
            {label}
          </button>
        )
      })}
    </div>
  )
}

/** 7. Carousel */
function StudioCarousel({ interactive }: { interactive: boolean }) {
  const [idx, setIdx] = useState(0)
  const slides = [
    { title: 'Obsidian Workspace', tag: '01 / 03', bg: 'linear-gradient(135deg, #1e3a8a 0%, #3b82f6 52%, #06b6d4 100%)' },
    { title: 'Realtime Telemetry', tag: '02 / 03', bg: 'linear-gradient(135deg, #4c1d95 0%, #7c3aed 55%, #ec4899 100%)' },
    { title: 'Design Tokens Sync', tag: '03 / 03', bg: 'linear-gradient(135deg, #064e3b 0%, #10b981 55%, #84cc16 100%)' }
  ]
  const current = slides[idx]
  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div style={{ position: 'relative', width: '100%', height: 118, borderRadius: 12, overflow: 'hidden', background: current.bg, padding: 14, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', boxShadow: 'var(--sk-shadow-sm)' }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <span style={{ fontSize: 10.5, fontWeight: 600, letterSpacing: '0.06em', color: 'rgba(255,255,255,0.88)', background: 'rgba(0,0,0,0.28)', padding: '3px 7px', borderRadius: 999 }}>
            {current.tag}
          </span>
          <div style={{ display: 'flex', gap: 4 }}>
            <button
              type="button"
              aria-label="Previous slide"
              onClick={interactive ? () => setIdx((i) => (i - 1 + slides.length) % slides.length) : undefined}
              style={{ width: 24, height: 24, borderRadius: 999, border: '1px solid rgba(255,255,255,0.28)', background: 'rgba(0,0,0,0.32)', color: '#fff', display: 'grid', placeItems: 'center', cursor: interactive ? 'pointer' : 'default' }}
            >
              <IconChevronLeft size={13} />
            </button>
            <button
              type="button"
              aria-label="Next slide"
              onClick={interactive ? () => setIdx((i) => (i + 1) % slides.length) : undefined}
              style={{ width: 24, height: 24, borderRadius: 999, border: '1px solid rgba(255,255,255,0.28)', background: 'rgba(0,0,0,0.32)', color: '#fff', display: 'grid', placeItems: 'center', cursor: interactive ? 'pointer' : 'default' }}
            >
              <IconChevronRight size={13} />
            </button>
          </div>
        </div>
        <div style={{ color: '#fff', fontSize: 15, fontWeight: 600, textShadow: '0 1px 4px rgba(0,0,0,0.25)' }}>
          {current.title}
        </div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'center', gap: 5 }}>
        {slides.map((s, i) => (
          <span
            key={s.title}
            style={{
              height: 5,
              width: i === idx ? 18 : 5,
              borderRadius: 999,
              background: i === idx ? 'var(--sk-accent-500)' : 'var(--sk-border-strong)',
              transition: 'width 0.18s ease'
            }}
          />
        ))}
      </div>
    </div>
  )
}

/** 8. Checkbox (BoardUI Figma Checkbox glyph) */
function StudioCheckbox({ interactive }: { interactive: boolean }) {
  const [checked, setChecked] = useState([true, false, 'indeterminate'] as Array<boolean | 'indeterminate'>)
  const labels = ['Auto-sync design tokens', 'Include dark mode palette', 'Publish shared styles']
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 9, width: '100%' }}>
      {labels.map((label, idx) => {
        const state = checked[idx]
        const isActive = state === true || state === 'indeterminate'
        return (
          <label
            key={label}
            onClick={interactive ? () => setChecked((prev) => prev.map((v, i) => (i === idx ? !v : v))) : undefined}
            style={{ display: 'flex', alignItems: 'center', gap: 9, fontSize: 13, fontWeight: 500, color: 'var(--sk-text)', cursor: interactive ? 'pointer' : 'default' }}
          >
            <span
              style={{
                width: 18,
                height: 18,
                borderRadius: 5,
                flexShrink: 0,
                display: 'grid',
                placeItems: 'center',
                background: isActive ? 'var(--sk-checkbox-bg)' : 'var(--sk-surface)',
                border: isActive ? '0' : '1.5px solid var(--sk-border-strong)',
                boxShadow: isActive ? 'var(--sk-checkbox-shadow)' : 'var(--sk-shadow-xs)',
                color: '#ffffff'
              }}
            >
              {state === true && <IconCheck size={12} />}
              {state === 'indeterminate' && <IconMinus size={11} />}
            </span>
            <span>{label}</span>
          </label>
        )
      })}
    </div>
  )
}

/** 9. Chip (BoardUI Status Chips) */
function StudioChip({ item }: { item: StudioRenderableItem }) {
  const custom = (item.text ?? '').replace(/^●\s*/, '').trim()
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', justifyContent: 'center', gap: 6 }}>
      <span className="sk-chip sk-chip-lime">
        <span style={{ width: 6, height: 6, borderRadius: 999, background: 'currentColor' }} />
        {custom || 'Completed'}
      </span>
      <span className="sk-chip sk-chip-purple">+14.8%</span>
      <span className="sk-chip sk-chip-blue">In review</span>
      <span className="sk-chip sk-chip-rose">Failed</span>
    </div>
  )
}

/** 10. Close Button */
function StudioCloseButton({ interactive, onClick }: { interactive: boolean; onClick?: () => void }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      {[24, 30, 36].map((sz) => (
        <button
          key={sz}
          type="button"
          aria-label="Dismiss"
          onClick={interactive ? onClick : undefined}
          style={{
            width: sz,
            height: sz,
            borderRadius: sz <= 24 ? 6 : 8,
            border: '1px solid var(--sk-border)',
            background: 'var(--sk-surface)',
            color: 'var(--sk-text-2)',
            display: 'grid',
            placeItems: 'center',
            boxShadow: 'var(--sk-shadow-xs)',
            cursor: interactive ? 'pointer' : 'default'
          }}
        >
          <IconClose size={sz <= 24 ? 12 : 14} />
        </button>
      ))}
    </div>
  )
}

/** 11. Color Picker */
function StudioColorPicker() {
  return (
    <div className="sk-card" style={{ width: '100%', padding: 12, borderRadius: 14, display: 'flex', flexDirection: 'column', gap: 10 }}>
      {/* 2D saturation-brightness field */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: 112,
          borderRadius: 9,
          background: 'linear-gradient(to top, #000, transparent), linear-gradient(to right, #fff, #3b82f6)',
          border: '1px solid rgba(255,255,255,0.12)'
        }}
      >
        <span
          style={{
            position: 'absolute',
            left: '68%',
            top: '28%',
            width: 14,
            height: 14,
            borderRadius: 999,
            border: '2.5px solid #ffffff',
            background: '#3b82f6',
            boxShadow: '0 1px 4px rgba(0,0,0,0.45)',
            transform: 'translate(-50%, -50%)'
          }}
        />
      </div>
      {/* Hue rainbow bar */}
      <div
        style={{
          position: 'relative',
          width: '100%',
          height: 10,
          borderRadius: 999,
          background: 'linear-gradient(90deg, #ef4444, #f59e0b, #22c55e, #06b6d4, #3b82f6, #a855f7, #ef4444)'
        }}
      >
        <span
          style={{
            position: 'absolute',
            left: '62%',
            top: '50%',
            width: 14,
            height: 14,
            borderRadius: 999,
            background: '#ffffff',
            border: '2px solid #2b7fff',
            boxShadow: '0 1px 3px rgba(0,0,0,0.35)',
            transform: 'translate(-50%, -50%)'
          }}
        />
      </div>
      {/* Hex readout */}
      <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
        <span style={{ width: 26, height: 26, borderRadius: 7, background: '#3b82f6', border: '1px solid rgba(255,255,255,0.2)', flexShrink: 0 }} />
        <div className="sk-input-shell" style={{ flex: 1, height: 28, fontSize: 12, fontFamily: 'var(--sk-font-mono)', padding: '0 8px' }}>
          #3B82F6
        </div>
        <div className="sk-input-shell" style={{ width: 52, height: 28, fontSize: 11.5, fontFamily: 'var(--sk-font-mono)', padding: '0 6px', justifyContent: 'center' }}>
          100%
        </div>
      </div>
    </div>
  )
}

/** 12. Combobox */
function StudioCombobox() {
  const options = [
    { name: 'React + Tailwind', active: true },
    { name: 'Next.js App Router', active: false },
    { name: 'Vite + TypeScript', active: false }
  ]
  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 6 }}>
      <div className="sk-input-shell is-focused" style={{ justifyContent: 'space-between' }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 7 }}>
          <IconSearch size={14} color="var(--sk-text-2)" />
          <span>React</span>
        </span>
        <IconChevronDown size={14} color="var(--sk-text-2)" />
      </div>
      <div className="sk-card" style={{ padding: 4, borderRadius: 11, boxShadow: 'var(--sk-shadow-dropdown)' }}>
        {options.map((opt) => (
          <div
            key={opt.name}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '6px 9px',
              borderRadius: 7,
              fontSize: 12.5,
              fontWeight: opt.active ? 500 : 400,
              background: opt.active ? 'var(--sk-surface-hover)' : 'transparent',
              color: 'var(--sk-text)'
            }}
          >
            <span>{opt.name}</span>
            {opt.active && <IconCheck size={13} color="var(--sk-accent-400)" />}
          </div>
        ))}
      </div>
    </div>
  )
}

/** 13. Command Palette */
function StudioCommandPalette() {
  const rows = [
    { icon: <IconSparkle size={14} color="#3392ff" />, label: 'Ask AI to refine frame', kbd: '⌘J', active: true },
    { icon: <IconPlus size={14} color="var(--sk-text-2)" />, label: 'Insert Studio component', kbd: '⌘K', active: false },
    { icon: <IconCopy size={14} color="var(--sk-text-2)" />, label: 'Export React + Tailwind', kbd: '⌘E', active: false }
  ]
  return (
    <div className="sk-card" style={{ width: '100%', borderRadius: 16, overflow: 'hidden', boxShadow: 'var(--sk-shadow-lg)' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 9, padding: '11px 14px', borderBottom: '1px solid var(--sk-border-subtle)' }}>
        <IconSearch size={16} color="var(--sk-text-2)" />
        <span style={{ flex: 1, fontSize: 13.5, color: 'var(--sk-text-2)' }}>Type a command or search…</span>
        <span className="sk-kbd">ESC</span>
      </div>
      <div style={{ padding: 6 }}>
        <div style={{ padding: '4px 8px', fontSize: 10.5, fontWeight: 600, color: 'var(--sk-text-3)', textTransform: 'uppercase', letterSpacing: '0.05em' }}>
          Quick Actions
        </div>
        {rows.map((r) => (
          <div
            key={r.label}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '7px 9px',
              borderRadius: 8,
              background: r.active ? 'var(--sk-surface-hover)' : 'transparent',
              fontSize: 13,
              fontWeight: r.active ? 500 : 400
            }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
              {r.icon}
              <span>{r.label}</span>
            </span>
            <span className="sk-kbd">{r.kbd}</span>
          </div>
        ))}
      </div>
      <div style={{ display: 'flex', justifyContent: 'space-between', padding: '7px 14px', borderTop: '1px solid var(--sk-border-subtle)', background: 'var(--sk-surface-2)', fontSize: 11, color: 'var(--sk-text-3)' }}>
        <span>↑↓ Navigate</span>
        <span>↵ Open</span>
      </div>
    </div>
  )
}

/** 14. Context Menu */
function StudioContextMenu() {
  return (
    <div className="sk-card" style={{ width: '100%', padding: 5, borderRadius: 12, boxShadow: 'var(--sk-shadow-dropdown)' }}>
      {[
        { icon: <IconCopy size={14} />, label: 'Duplicate layer', kbd: '⌘D', active: true },
        { icon: <IconSparkle size={14} />, label: 'Ask AI to polish', kbd: '⌘J', active: false },
        { icon: <IconFolder size={14} />, label: 'Move to frame', kbd: '▸', active: false }
      ].map((r) => (
        <div
          key={r.label}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '7px 9px',
            borderRadius: 7,
            background: r.active ? 'var(--sk-surface-hover)' : 'transparent',
            fontSize: 12.5,
            fontWeight: 500
          }}
        >
          <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8, color: 'var(--sk-text)' }}>
            <span style={{ color: 'var(--sk-text-2)', display: 'inline-flex' }}>{r.icon}</span>
            {r.label}
          </span>
          <span style={{ fontSize: 11, color: 'var(--sk-text-3)', fontFamily: 'var(--sk-font-mono)' }}>{r.kbd}</span>
        </div>
      ))}
      <div style={{ height: 1, background: 'var(--sk-border-subtle)', margin: '4px 4px' }} />
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '7px 9px', borderRadius: 7, fontSize: 12.5, fontWeight: 500, color: '#fb7185' }}>
        <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
          <IconTrash size={14} color="#fb7185" />
          Delete layer
        </span>
        <span style={{ fontSize: 11, fontFamily: 'var(--sk-font-mono)', opacity: 0.75 }}>⌫</span>
      </div>
    </div>
  )
}

/** 15. Counter */
function StudioCounter({ item }: { item: StudioRenderableItem }) {
  const val = (item.text ?? '').trim() || '12'
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', minWidth: 24, height: 22, padding: '0 7px', borderRadius: 999, background: 'var(--sk-surface-3)', border: '1px solid var(--sk-border)', fontSize: 11.5, fontWeight: 600, fontVariantNumeric: 'tabular-nums', color: 'var(--sk-text)' }}>
        {val}
      </span>
      <span style={{ display: 'inline-flex', alignItems: 'center', justifyContent: 'center', minWidth: 26, height: 22, padding: '0 7px', borderRadius: 999, background: 'var(--sk-btn-primary-bg)', boxShadow: 'var(--sk-btn-primary-shadow)', fontSize: 11.5, fontWeight: 600, fontVariantNumeric: 'tabular-nums', color: '#fff' }}>
        99+
      </span>
    </div>
  )
}

/** 16. Date Calendar */
function StudioDateCalendar() {
  const days = ['Su', 'Mo', 'Tu', 'We', 'Th', 'Fr', 'Sa']
  const cells = [
    { d: 28, muted: true }, { d: 29, muted: true }, { d: 30, muted: true }, { d: 1 }, { d: 2 }, { d: 3 }, { d: 4 },
    { d: 5 }, { d: 6 }, { d: 7 }, { d: 8 }, { d: 9 }, { d: 10 }, { d: 11 },
    { d: 12 }, { d: 13 }, { d: 14, edge: true }, { d: 15, range: true }, { d: 16, range: true }, { d: 17, range: true }, { d: 18, edge: true },
    { d: 19 }, { d: 20 }, { d: 21 }, { d: 22 }, { d: 23 }, { d: 24 }, { d: 25 }
  ]
  return (
    <div className="sk-card" style={{ width: '100%', padding: 12, borderRadius: 14 }}>
      <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: 10 }}>
        <span style={{ width: 24, height: 24, borderRadius: 7, border: '1px solid var(--sk-border)', display: 'grid', placeItems: 'center', color: 'var(--sk-text-2)' }}>
          <IconChevronLeft size={13} />
        </span>
        <span style={{ fontSize: 13, fontWeight: 600 }}>May 2026</span>
        <span style={{ width: 24, height: 24, borderRadius: 7, border: '1px solid var(--sk-border)', display: 'grid', placeItems: 'center', color: 'var(--sk-text-2)' }}>
          <IconChevronRight size={13} />
        </span>
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(7, 1fr)', gap: 2, textAlign: 'center' }}>
        {days.map((day) => (
          <div key={day} style={{ fontSize: 10.5, fontWeight: 600, color: 'var(--sk-text-3)', paddingBottom: 4 }}>{day}</div>
        ))}
        {cells.map((c, idx) => (
          <div
            key={idx}
            style={{
              height: 26,
              display: 'grid',
              placeItems: 'center',
              fontSize: 11.5,
              fontWeight: c.edge ? 600 : 500,
              fontVariantNumeric: 'tabular-nums',
              borderRadius: c.edge ? 7 : c.range ? 4 : 7,
              background: c.edge ? 'var(--sk-btn-primary-bg)' : c.range ? 'var(--sk-accent-soft)' : 'transparent',
              color: c.edge ? '#ffffff' : c.range ? 'var(--sk-accent-soft-text)' : c.muted ? 'var(--sk-text-3)' : 'var(--sk-text)'
            }}
          >
            {c.d}
          </div>
        ))}
      </div>
    </div>
  )
}

/** 17. Date Range Picker */
function StudioDateRangePicker() {
  return (
    <div className="sk-input-shell" style={{ width: '100%', justifyContent: 'space-between' }}>
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
        <IconCalendar size={15} color="var(--sk-text-2)" />
        <span style={{ fontVariantNumeric: 'tabular-nums', fontWeight: 500, fontSize: 13 }}>May 14 – May 28, 2026</span>
      </span>
      <IconChevronDown size={14} color="var(--sk-text-2)" />
    </div>
  )
}

/** 18. Divider */
function StudioDivider({ item }: { item: StudioRenderableItem }) {
  const label = (item.text ?? '').replace(/[─—-]/g, '').trim() || 'or'
  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 12 }}>
      <div style={{ height: 1, width: '100%', background: 'var(--sk-border)' }} />
      <div style={{ display: 'flex', alignItems: 'center', gap: 10, width: '100%' }}>
        <span style={{ flex: 1, height: 1, background: 'var(--sk-border)' }} />
        <span style={{ fontSize: 11.5, fontWeight: 500, color: 'var(--sk-text-3)' }}>{label}</span>
        <span style={{ flex: 1, height: 1, background: 'var(--sk-border)' }} />
      </div>
    </div>
  )
}

/** 19. Drawer */
function StudioDrawer() {
  return (
    <div className="sk-card" style={{ width: '100%', height: '100%', minHeight: 190, borderRadius: 14, display: 'flex', overflow: 'hidden', boxShadow: 'var(--sk-shadow-lg)' }}>
      <div style={{ width: '24%', background: 'rgba(0,0,0,0.28)', borderRight: '1px solid var(--sk-border-subtle)' }} />
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', justifyContent: 'space-between', background: 'var(--sk-surface)' }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '10px 12px', borderBottom: '1px solid var(--sk-border-subtle)' }}>
          <span style={{ fontSize: 13, fontWeight: 600 }}>Layer Inspector</span>
          <IconClose size={13} color="var(--sk-text-2)" />
        </div>
        <div style={{ padding: 12, display: 'flex', flexDirection: 'column', gap: 8 }}>
          <div className="sk-input-shell" style={{ height: 30, fontSize: 12 }}>Primary Button</div>
          <div style={{ display: 'flex', gap: 6 }}>
            <div className="sk-input-shell" style={{ flex: 1, height: 28, fontSize: 11.5, fontFamily: 'var(--sk-font-mono)' }}>W 160</div>
            <div className="sk-input-shell" style={{ flex: 1, height: 28, fontSize: 11.5, fontFamily: 'var(--sk-font-mono)' }}>H 40</div>
          </div>
        </div>
        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 6, padding: '8px 12px', borderTop: '1px solid var(--sk-border-subtle)', background: 'var(--sk-surface-2)' }}>
          <span className="sk-btn sk-btn-secondary sk-btn-sm">Cancel</span>
          <span className="sk-btn sk-btn-primary sk-btn-sm">Save</span>
        </div>
      </div>
    </div>
  )
}

/** 20. Dropdown */
function StudioDropdown() {
  return (
    <div className="sk-card" style={{ width: '100%', padding: 5, borderRadius: 12, boxShadow: 'var(--sk-shadow-dropdown)' }}>
      {[
        { title: 'Can edit', desc: 'Modify canvas and tokens', checked: true },
        { title: 'Can comment', desc: 'Leave review annotations', checked: false },
        { title: 'Can view', desc: 'Read-only prototype link', checked: false }
      ].map((opt) => (
        <div
          key={opt.title}
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            padding: '7px 9px',
            borderRadius: 8,
            background: opt.checked ? 'var(--sk-surface-hover)' : 'transparent'
          }}
        >
          <div>
            <div style={{ fontSize: 12.5, fontWeight: 500, color: 'var(--sk-text)' }}>{opt.title}</div>
            <div style={{ fontSize: 11, color: 'var(--sk-text-2)' }}>{opt.desc}</div>
          </div>
          {opt.checked && <IconCheck size={13} color="var(--sk-accent-400)" />}
        </div>
      ))}
    </div>
  )
}

/** 21. File Upload */
function StudioFileUpload() {
  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 8 }}>
      <div
        style={{
          border: '1.5px dashed var(--sk-border-strong)',
          borderRadius: 12,
          padding: '14px 12px',
          background: 'var(--sk-surface)',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          gap: 6
        }}
      >
        <span style={{ width: 34, height: 34, borderRadius: 999, background: 'var(--sk-surface-3)', display: 'grid', placeItems: 'center', color: 'var(--sk-text-2)' }}>
          <IconUploadCloud size={17} />
        </span>
        <div style={{ fontSize: 12.5, fontWeight: 600, color: 'var(--sk-text)' }}>Drop files here or click to upload</div>
        <div style={{ fontSize: 11, color: 'var(--sk-text-2)' }}>SVG, PNG, or JSON up to 10MB</div>
      </div>
      <div className="sk-card" style={{ padding: '7px 10px', borderRadius: 10, display: 'flex', alignItems: 'center', gap: 8 }}>
        <IconFileCode size={15} color="#3392ff" />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 11.5, fontWeight: 500 }}>
            <span>tokens.json</span>
            <span style={{ color: 'var(--sk-text-2)', fontVariantNumeric: 'tabular-nums' }}>78%</span>
          </div>
          <div style={{ height: 4, borderRadius: 999, background: 'var(--sk-surface-3)', marginTop: 4, overflow: 'hidden' }}>
            <div style={{ width: '78%', height: '100%', borderRadius: 999, background: 'var(--sk-accent-500)' }} />
          </div>
        </div>
      </div>
    </div>
  )
}

/** 22. Icon Button */
function StudioIconButton({ interactive, onClick }: { interactive: boolean; onClick?: () => void }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
      {[
        { icon: <IconPlus size={17} />, label: 'Add' },
        { icon: <IconSearch size={16} />, label: 'Search' },
        { icon: <IconTrash size={16} />, label: 'Delete' }
      ].map((b) => (
        <button
          key={b.label}
          type="button"
          aria-label={b.label}
          onClick={interactive ? onClick : undefined}
          style={{
            width: 36,
            height: 36,
            borderRadius: 10,
            border: '1px solid var(--sk-border)',
            background: 'var(--sk-surface)',
            color: 'var(--sk-text)',
            display: 'grid',
            placeItems: 'center',
            boxShadow: 'var(--sk-shadow-xs)',
            cursor: interactive ? 'pointer' : 'default'
          }}
        >
          {b.icon}
        </button>
      ))}
    </div>
  )
}

/** 23. Input */
function StudioInput({ item }: { item: StudioRenderableItem }) {
  const placeholder = firstLine(item.text, 'you@company.com')
  return (
    <div style={{ width: '100%' }}>
      <span className="sk-label">Email address</span>
      <div className="sk-input-shell">
        <IconMail size={15} color="var(--sk-text-3)" />
        <span style={{ color: 'var(--sk-text-2)', fontSize: 13 }}>{placeholder}</span>
      </div>
    </div>
  )
}

/** 24. Input OTP */
function StudioInputOtp() {
  const digits = ['2', '0', '4', '9', '', '']
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
      {digits.map((d, idx) => {
        const isFocused = idx === 4
        return (
          <div
            key={idx}
            style={{
              width: 38,
              height: 44,
              borderRadius: 10,
              border: isFocused ? '1.5px solid var(--sk-accent-500)' : '1px solid var(--sk-border)',
              background: 'var(--sk-surface)',
              boxShadow: isFocused ? '0 0 0 2.5px var(--sk-focus-ring)' : 'var(--sk-shadow-xs)',
              display: 'grid',
              placeItems: 'center',
              fontFamily: 'var(--sk-font-mono)',
              fontSize: 16,
              fontWeight: 600,
              color: 'var(--sk-text)'
            }}
          >
            {d || (isFocused ? <span style={{ width: 1.5, height: 16, background: 'var(--sk-accent-500)', borderRadius: 2 }} /> : null)}
          </div>
        )
      })}
    </div>
  )
}

/** 25. Link Button */
function StudioLinkButton({ item, interactive, onClick }: { item: StudioRenderableItem; interactive: boolean; onClick?: () => void }) {
  const label = firstLine(item.text, 'Browse components').replace(/\s*[→↗]$/, '')
  return (
    <button
      type="button"
      onClick={interactive ? onClick : undefined}
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 3,
        background: 'transparent',
        border: 0,
        padding: 0,
        color: 'var(--sk-accent-400)',
        fontSize: 13.5,
        fontWeight: 500,
        cursor: interactive ? 'pointer' : 'default'
      }}
    >
      <span>{label}</span>
      <IconChevronRight size={15} color="var(--sk-accent-400)" />
    </button>
  )
}

/** 26. Meter */
function StudioMeter() {
  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, marginBottom: 6 }}>
          <span style={{ fontWeight: 500, color: 'var(--sk-text)' }}>Storage used</span>
          <span style={{ color: 'var(--sk-text-2)', fontVariantNumeric: 'tabular-nums' }}>7.4 / 10 GB</span>
        </div>
        <div style={{ height: 7, borderRadius: 999, background: 'var(--sk-surface-3)', overflow: 'hidden' }}>
          <div style={{ width: '74%', height: '100%', borderRadius: 999, background: 'linear-gradient(90deg, #3392ff, #2b7fff)' }} />
        </div>
      </div>
      <div>
        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5, marginBottom: 6 }}>
          <span style={{ fontWeight: 500, color: 'var(--sk-text)' }}>Team seats</span>
          <span style={{ color: '#f59e0b', fontWeight: 500, fontVariantNumeric: 'tabular-nums' }}>19 / 20</span>
        </div>
        <div style={{ height: 7, borderRadius: 999, background: 'var(--sk-surface-3)', overflow: 'hidden' }}>
          <div style={{ width: '95%', height: '100%', borderRadius: 999, background: '#f59e0b' }} />
        </div>
      </div>
    </div>
  )
}

/** 27. Modal */
function StudioModal({ interactive, onClick }: { interactive: boolean; onClick?: () => void }) {
  return (
    <div className="sk-card" style={{ position: 'relative', width: '100%', borderRadius: 18, padding: 18, boxShadow: 'var(--sk-shadow-lg)', display: 'flex', flexDirection: 'column', gap: 14 }}>
      <span style={{ position: 'absolute', top: 14, right: 14, color: 'var(--sk-text-2)' }}>
        <IconClose size={14} />
      </span>
      <div style={{ display: 'flex', gap: 11, alignItems: 'flex-start' }}>
        <span style={{ width: 34, height: 34, borderRadius: 10, background: 'var(--sk-rose-bg)', color: 'var(--sk-rose-text)', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
          <IconAlertFill size={18} />
        </span>
        <div>
          <div style={{ fontSize: 14.5, fontWeight: 600, color: 'var(--sk-text)' }}>Delete project?</div>
          <div style={{ fontSize: 12.5, color: 'var(--sk-text-2)', marginTop: 3, lineHeight: 1.45 }}>
            Studio Dashboard and its 24 layers will be permanently removed.
          </div>
        </div>
      </div>
      <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 8 }}>
        <button type="button" className="sk-btn sk-btn-secondary sk-btn-sm">Cancel</button>
        <button type="button" className="sk-btn sk-btn-danger sk-btn-sm" onClick={interactive ? onClick : undefined}>Delete</button>
      </div>
    </div>
  )
}

/** 28. Notification */
function StudioNotification({ item }: { item: StudioRenderableItem }) {
  const title = firstLine(item.text, 'Deployment finished')
  const desc = secondLine(item.text, 'frontwork.dev is live on production.')
  return (
    <div className="sk-card" style={{ width: '100%', padding: 12, borderRadius: 11, display: 'flex', gap: 10, alignItems: 'flex-start', boxShadow: 'var(--sk-shadow-sm)' }}>
      <span style={{ width: 30, height: 30, borderRadius: 999, background: 'var(--sk-lime-bg)', color: 'var(--sk-lime-text)', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
        <IconCheckCircleFill size={17} />
      </span>
      <div style={{ flex: 1, minWidth: 0 }}>
        <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', gap: 8 }}>
          <span style={{ fontSize: 13, fontWeight: 600, color: 'var(--sk-text)' }}>{title}</span>
          <span style={{ fontSize: 11, color: 'var(--sk-text-3)', whiteSpace: 'nowrap' }}>2m ago</span>
        </div>
        <div style={{ fontSize: 12, color: 'var(--sk-text-2)', marginTop: 2 }}>{desc}</div>
      </div>
      <IconClose size={13} color="var(--sk-text-3)" style={{ marginTop: 2, flexShrink: 0 }} />
    </div>
  )
}

/** 29. Number Field */
function StudioNumberField({ interactive }: { interactive: boolean }) {
  const [count, setCount] = useState(5)
  return (
    <div style={{ width: '100%' }}>
      <span className="sk-label">Seats</span>
      <div className="sk-input-shell" style={{ padding: 0, overflow: 'hidden', justifyContent: 'space-between' }}>
        <button
          type="button"
          aria-label="Decrease"
          onClick={interactive ? () => setCount((c) => Math.max(1, c - 1)) : undefined}
          style={{ width: 36, height: '100%', border: 0, borderRight: '1px solid var(--sk-border)', background: 'transparent', color: 'var(--sk-text-2)', display: 'grid', placeItems: 'center', cursor: interactive ? 'pointer' : 'default' }}
        >
          <IconMinus size={14} />
        </button>
        <span style={{ fontSize: 13.5, fontWeight: 600, fontVariantNumeric: 'tabular-nums' }}>{count}</span>
        <button
          type="button"
          aria-label="Increase"
          onClick={interactive ? () => setCount((c) => c + 1) : undefined}
          style={{ width: 36, height: '100%', border: 0, borderLeft: '1px solid var(--sk-border)', background: 'transparent', color: 'var(--sk-text-2)', display: 'grid', placeItems: 'center', cursor: interactive ? 'pointer' : 'default' }}
        >
          <IconPlus size={14} />
        </button>
      </div>
    </div>
  )
}

/** 30. Pagination */
function StudioPagination({ interactive }: { interactive: boolean }) {
  const [page, setPage] = useState(3)
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 4 }}>
      <span className="sk-btn sk-btn-secondary sk-btn-sm" style={{ padding: '0 8px' }}>
        <IconChevronLeft size={14} />
      </span>
      {[1, 2, 3, 4].map((n) => (
        <button
          key={n}
          type="button"
          onClick={interactive ? () => setPage(n) : undefined}
          style={{
            width: 30,
            height: 30,
            borderRadius: 8,
            border: page === n ? '0' : '1px solid transparent',
            background: page === n ? 'var(--sk-btn-primary-bg)' : 'transparent',
            boxShadow: page === n ? 'var(--sk-btn-primary-shadow)' : 'none',
            color: page === n ? '#ffffff' : 'var(--sk-text-2)',
            fontSize: 12.5,
            fontWeight: page === n ? 600 : 500,
            fontVariantNumeric: 'tabular-nums',
            cursor: interactive ? 'pointer' : 'default'
          }}
        >
          {n}
        </button>
      ))}
      <span style={{ padding: '0 4px', color: 'var(--sk-text-3)', fontSize: 12 }}>…</span>
      <span style={{ width: 30, height: 30, display: 'grid', placeItems: 'center', fontSize: 12.5, color: 'var(--sk-text-2)' }}>10</span>
      <span className="sk-btn sk-btn-secondary sk-btn-sm" style={{ padding: '0 8px' }}>
        <IconChevronRight size={14} />
      </span>
    </div>
  )
}

/** 31. Popover */
function StudioPopover() {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 8, width: '100%' }}>
      <div className="sk-card" style={{ position: 'relative', width: '100%', padding: 13, borderRadius: 16, boxShadow: 'var(--sk-shadow-dropdown)' }}>
        <div style={{ fontSize: 13, fontWeight: 600, color: 'var(--sk-text)' }}>Workspace Latency</div>
        <div style={{ fontSize: 12, color: 'var(--sk-text-2)', marginTop: 3, lineHeight: 1.4 }}>
          p95 dropped 18ms after enabling local token caching.
        </div>
        <svg width="16" height="8" viewBox="0 0 16 8" style={{ position: 'absolute', bottom: -7, left: '50%', transform: 'translateX(-50%)' }} aria-hidden="true">
          <path d="M0 0L8 7L16 0" fill="var(--sk-surface)" stroke="var(--sk-border)" strokeWidth="1" />
        </svg>
      </div>
      <span className="sk-btn sk-btn-secondary sk-btn-sm">
        <IconInfoFill size={14} color="var(--sk-accent-400)" />
        Details
      </span>
    </div>
  )
}

/** 32. Progress */
function StudioProgress() {
  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5 }}>
        <span style={{ fontWeight: 500 }}>Uploading release bundle</span>
        <span style={{ color: 'var(--sk-text-2)', fontVariantNumeric: 'tabular-nums', fontWeight: 600 }}>68%</span>
      </div>
      <div style={{ height: 7, borderRadius: 999, background: 'var(--sk-surface-3)', overflow: 'hidden' }}>
        <div style={{ width: '68%', height: '100%', borderRadius: 999, background: 'linear-gradient(90deg, #3392ff, #2b7fff)' }} />
      </div>
    </div>
  )
}

/** 33. Radio */
function StudioRadio({ interactive }: { interactive: boolean }) {
  const [val, setVal] = useState('Weekly')
  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 9 }}>
      {['Weekly', 'Monthly', 'Yearly'].map((opt) => {
        const selected = val === opt
        return (
          <label
            key={opt}
            onClick={interactive ? () => setVal(opt) : undefined}
            style={{ display: 'flex', alignItems: 'center', gap: 9, fontSize: 13, fontWeight: 500, color: 'var(--sk-text)', cursor: interactive ? 'pointer' : 'default' }}
          >
            <span
              style={{
                width: 18,
                height: 18,
                borderRadius: 999,
                display: 'grid',
                placeItems: 'center',
                background: selected ? 'var(--sk-checkbox-bg)' : 'var(--sk-surface)',
                border: selected ? '0' : '1.5px solid var(--sk-border-strong)',
                boxShadow: selected ? 'var(--sk-checkbox-shadow)' : 'var(--sk-shadow-xs)'
              }}
            >
              {selected && <span style={{ width: 6, height: 6, borderRadius: 999, background: '#ffffff' }} />}
            </span>
            <span>{opt}</span>
          </label>
        )
      })}
    </div>
  )
}

/** 34. Search Field */
function StudioSearchField() {
  return (
    <div className="sk-input-shell" style={{ width: '100%', borderRadius: 999, justifyContent: 'space-between', padding: '0 10px 0 13px' }}>
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 8 }}>
        <IconSearch size={15} color="var(--sk-text-2)" />
        <span style={{ fontSize: 13, color: 'var(--sk-text)' }}>Design tokens</span>
      </span>
      <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
        <span style={{ width: 18, height: 18, borderRadius: 999, background: 'var(--sk-surface-3)', display: 'grid', placeItems: 'center', color: 'var(--sk-text-2)' }}>
          <IconClose size={11} />
        </span>
        <span className="sk-kbd">⌘K</span>
      </span>
    </div>
  )
}

/** 35. Segmented Control */
function StudioSegmentedControl({ interactive }: { interactive: boolean }) {
  const [selected, setSelected] = useState('Weekly')
  const items = ['Weekly', 'Monthly', 'Yearly']
  return (
    <div
      style={{
        display: 'inline-flex',
        alignItems: 'center',
        gap: 2,
        padding: 4,
        borderRadius: 10,
        background: 'var(--sk-segmented-track)',
        border: '1px solid var(--sk-border-subtle)'
      }}
    >
      {items.map((label) => {
        const active = selected === label
        return (
          <button
            key={label}
            type="button"
            onClick={interactive ? () => setSelected(label) : undefined}
            style={{
              height: 28,
              padding: '0 11px',
              borderRadius: 6,
              border: 0,
              background: active ? 'var(--sk-segmented-thumb)' : 'transparent',
              boxShadow: active ? 'var(--sk-shadow-xs)' : 'none',
              color: active ? 'var(--sk-text)' : 'var(--sk-text-2)',
              fontSize: 12.5,
              fontWeight: active ? 600 : 500,
              cursor: interactive ? 'pointer' : 'default'
            }}
          >
            {label}
          </button>
        )
      })}
    </div>
  )
}

/** 36. Select */
function StudioSelect({ item }: { item: StudioRenderableItem }) {
  const label = firstLine(item.text, 'React + Tailwind').replace(/\s*[▾⌄]$/, '')
  return (
    <div style={{ width: '100%' }}>
      <span className="sk-label">Framework</span>
      <div className="sk-input-shell" style={{ justifyContent: 'space-between' }}>
        <span style={{ fontWeight: 500, fontSize: 13 }}>{label}</span>
        <IconChevronDown size={15} color="var(--sk-text-2)" />
      </div>
    </div>
  )
}

/** 37. Skeleton */
function StudioSkeleton() {
  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 10 }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
        <div className="sk-skeleton-bar" style={{ width: 34, height: 34, borderRadius: 999, flexShrink: 0 }} />
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 6 }}>
          <div className="sk-skeleton-bar" style={{ height: 10, width: '62%', borderRadius: 6 }} />
          <div className="sk-skeleton-bar" style={{ height: 8, width: '38%', borderRadius: 6 }} />
        </div>
      </div>
      <div className="sk-skeleton-bar" style={{ height: 9, width: '100%', borderRadius: 6 }} />
      <div className="sk-skeleton-bar" style={{ height: 9, width: '78%', borderRadius: 6 }} />
    </div>
  )
}

/** 38. Slider */
function StudioSlider({ interactive }: { interactive: boolean }) {
  const [val, setVal] = useState(64)
  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 8 }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12.5 }}>
        <span style={{ fontWeight: 500 }}>Opacity</span>
        <span style={{ color: 'var(--sk-text-2)', fontVariantNumeric: 'tabular-nums', fontWeight: 500 }}>{val}%</span>
      </div>
      <div style={{ position: 'relative', height: 20, display: 'flex', alignItems: 'center' }}>
        <div style={{ width: '100%', height: 6, borderRadius: 999, background: 'var(--sk-surface-3)', overflow: 'hidden' }}>
          <div style={{ width: `${val}%`, height: '100%', background: 'linear-gradient(90deg, #3392ff, #2b7fff)' }} />
        </div>
        <span
          style={{
            position: 'absolute',
            left: `${val}%`,
            width: 18,
            height: 18,
            borderRadius: 999,
            background: '#ffffff',
            border: '1.5px solid #2b7fff',
            boxShadow: '0 2px 5px rgba(0,0,0,0.28)',
            transform: 'translateX(-50%)'
          }}
        />
        {interactive && (
          <input
            type="range"
            min={0}
            max={100}
            value={val}
            aria-label="Slider value"
            onChange={(e) => setVal(Number(e.target.value))}
            style={{ position: 'absolute', inset: 0, opacity: 0, cursor: 'pointer', margin: 0 }}
          />
        )}
      </div>
    </div>
  )
}

/** 39. Social Button */
function StudioSocialButton({ interactive, onClick }: { interactive: boolean; onClick?: () => void }) {
  return (
    <button
      type="button"
      className="sk-btn sk-btn-secondary"
      style={{ width: '100%', height: 38, gap: 9, fontWeight: 500 }}
      onClick={interactive ? onClick : undefined}
    >
      <IconGoogle size={17} />
      <span>Continue with Google</span>
    </button>
  )
}

/** 40. Spinner */
function StudioSpinner() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 14 }}>
      <svg className="sk-spinner-svg" width="22" height="22" viewBox="0 0 24 24" fill="none" aria-hidden="true">
        <circle cx="12" cy="12" r="9" stroke="var(--sk-surface-3)" strokeWidth="2.8" />
        <path d="M12 3a9 9 0 0 1 9 9" stroke="#3392ff" strokeWidth="2.8" strokeLinecap="round" />
      </svg>
      <span style={{ width: 40, height: 40, borderRadius: 12, background: 'var(--sk-btn-primary-bg)', boxShadow: 'var(--sk-btn-primary-shadow)', display: 'grid', placeItems: 'center' }}>
        <svg className="sk-spinner-svg" width="20" height="20" viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <circle cx="12" cy="12" r="9" stroke="rgba(255,255,255,0.25)" strokeWidth="2.8" />
          <path d="M12 3a9 9 0 0 1 9 9" stroke="#ffffff" strokeWidth="2.8" strokeLinecap="round" />
        </svg>
      </span>
    </div>
  )
}

/** 41. Switch (BoardUI Toggle with embossed thumb chip) */
function StudioSwitch({ item, interactive }: { item: StudioRenderableItem; interactive: boolean }) {
  const [on, setOn] = useState(true)
  const label = firstLine(item.text, 'Auto-sync design tokens').replace(/^[●○◉◯]\s*/, '')
  return (
    <label
      onClick={interactive ? () => setOn((v) => !v) : undefined}
      style={{ display: 'inline-flex', alignItems: 'center', gap: 10, cursor: interactive ? 'pointer' : 'default' }}
    >
      <span
        style={{
          position: 'relative',
          width: 42,
          height: 24,
          borderRadius: 999,
          background: on ? 'var(--sk-checkbox-bg)' : 'var(--sk-surface-3)',
          boxShadow: on ? 'inset 0 1.5px 0 0 rgba(255,255,255,0.25), inset 0 0 0 0.75px #2b7fff' : 'inset 0 1px 2px rgba(0,0,0,0.2)',
          transition: 'background 0.18s ease',
          flexShrink: 0
        }}
      >
        <span
          style={{
            position: 'absolute',
            top: 3,
            left: 3,
            width: 18,
            height: 18,
            borderRadius: 999,
            background: 'linear-gradient(180deg, #ffffff 44%, #e5e7eb 100%)',
            boxShadow: '0 2px 3px rgba(0,0,0,0.22)',
            transform: on ? 'translateX(18px)' : 'translateX(0)',
            transition: 'transform 0.18s ease',
            display: 'grid',
            placeItems: 'center'
          }}
        >
          <span
            style={{
              width: 7,
              height: 7,
              borderRadius: 999,
              background: on ? 'linear-gradient(180deg, #3392ff, #155dfc)' : 'var(--sk-surface-3)'
            }}
          />
        </span>
      </span>
      <span style={{ fontSize: 13, fontWeight: 500, color: 'var(--sk-text)' }}>{label}</span>
    </label>
  )
}

/** 42. Table */
function StudioTable() {
  const rows = [
    { name: 'Olivia Rhye', role: 'Product Designer', status: 'Active', tone: 'lime' as const },
    { name: 'Phoenix Baker', role: 'Staff Engineer', status: 'Active', tone: 'lime' as const },
    { name: 'Lana Steiner', role: 'Design Lead', status: 'Invited', tone: 'blue' as const }
  ]
  return (
    <div className="sk-card" style={{ width: '100%', borderRadius: 12, overflow: 'hidden' }}>
      <div style={{ display: 'grid', gridTemplateColumns: '1.2fr 1.1fr 0.7fr', padding: '8px 12px', background: 'var(--sk-surface-2)', borderBottom: '1px solid var(--sk-border-subtle)', fontSize: 11.5, fontWeight: 600, color: 'var(--sk-text-2)' }}>
        <span>Name</span>
        <span>Role</span>
        <span style={{ textAlign: 'right' }}>Status</span>
      </div>
      {rows.map((r, i) => (
        <div
          key={r.name}
          style={{
            display: 'grid',
            gridTemplateColumns: '1.2fr 1.1fr 0.7fr',
            alignItems: 'center',
            padding: '8px 12px',
            borderTop: i > 0 ? '1px solid var(--sk-border-subtle)' : undefined,
            fontSize: 12.5
          }}
        >
          <span style={{ fontWeight: 500, color: 'var(--sk-text)' }}>{r.name}</span>
          <span style={{ color: 'var(--sk-text-2)' }}>{r.role}</span>
          <span style={{ textAlign: 'right' }}>
            <span className={`sk-chip sk-chip-${r.tone}`} style={{ fontSize: 11, padding: '1px 7px' }}>{r.status}</span>
          </span>
        </div>
      ))}
    </div>
  )
}

/** 43. Tabs */
function StudioTabs({ interactive }: { interactive: boolean }) {
  const [active, setActive] = useState('Components')
  const tabs = [
    { id: 'Components', count: 50 },
    { id: 'Blocks', count: 19 },
    { id: 'Charts', count: 19 }
  ]
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 16, borderBottom: '1px solid var(--sk-border-subtle)', width: '100%' }}>
      {tabs.map((t) => {
        const isSel = active === t.id
        return (
          <button
            key={t.id}
            type="button"
            onClick={interactive ? () => setActive(t.id) : undefined}
            style={{
              display: 'inline-flex',
              alignItems: 'center',
              gap: 6,
              padding: '8px 2px',
              background: 'transparent',
              border: 0,
              borderBottom: isSel ? '2px solid var(--sk-accent-500)' : '2px solid transparent',
              marginBottom: -1,
              color: isSel ? 'var(--sk-text)' : 'var(--sk-text-2)',
              fontSize: 13,
              fontWeight: isSel ? 600 : 500,
              cursor: interactive ? 'pointer' : 'default'
            }}
          >
            <span>{t.id}</span>
            <span
              style={{
                fontSize: 11,
                fontWeight: 600,
                padding: '1px 6px',
                borderRadius: 999,
                background: isSel ? 'var(--sk-accent-soft)' : 'var(--sk-surface-3)',
                color: isSel ? 'var(--sk-accent-soft-text)' : 'var(--sk-text-2)'
              }}
            >
              {t.count}
            </span>
          </button>
        )
      })}
    </div>
  )
}

/** 44. Tag Group */
function StudioTagGroup() {
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 6, alignItems: 'center' }}>
      <span className="sk-chip sk-chip-blue" style={{ height: 26, borderRadius: 8, padding: '0 8px' }}>
        Design <IconClose size={11} />
      </span>
      <span className="sk-chip sk-chip-purple" style={{ height: 26, borderRadius: 8, padding: '0 8px' }}>
        Engineering <IconClose size={11} />
      </span>
      <span className="sk-chip sk-chip-lime" style={{ height: 26, borderRadius: 8, padding: '0 8px' }}>
        Tokens <IconClose size={11} />
      </span>
      <span className="sk-chip sk-chip-neutral" style={{ height: 26, borderRadius: 8, padding: '0 8px' }}>
        Dark UI
      </span>
    </div>
  )
}

/** 45. Textarea */
function StudioTextarea() {
  return (
    <div style={{ width: '100%' }}>
      <span className="sk-label">Release notes</span>
      <div
        className="sk-card"
        style={{
          padding: '9px 11px',
          borderRadius: 10,
          boxShadow: 'var(--sk-shadow-xs)',
          minHeight: 74,
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between'
        }}
      >
        <span style={{ fontSize: 12.5, color: 'var(--sk-text)', lineHeight: 1.45 }}>
          Upgraded all 50 Studio Base primitives with BoardUI craft.
        </span>
        <span style={{ alignSelf: 'flex-end', fontSize: 11, color: 'var(--sk-text-3)', fontVariantNumeric: 'tabular-nums' }}>
          57 / 120
        </span>
      </div>
    </div>
  )
}

/** 46. Time Field */
function StudioTimeField() {
  return (
    <div style={{ width: '100%' }}>
      <span className="sk-label">Opens at</span>
      <div className="sk-input-shell" style={{ gap: 8 }}>
        <IconClock size={15} color="var(--sk-text-2)" />
        <div style={{ display: 'inline-flex', alignItems: 'center', gap: 2, fontSize: 13.5, fontVariantNumeric: 'tabular-nums' }}>
          <span style={{ padding: '1px 5px', borderRadius: 5, background: 'var(--sk-accent-soft)', color: 'var(--sk-accent-soft-text)', fontWeight: 600 }}>09</span>
          <span style={{ color: 'var(--sk-text-3)' }}>:</span>
          <span style={{ padding: '1px 4px' }}>30</span>
          <span style={{ padding: '1px 5px', color: 'var(--sk-text-2)', fontWeight: 500 }}>AM</span>
        </div>
      </div>
    </div>
  )
}

/** 47. Toast */
function StudioToast({ item }: { item: StudioRenderableItem }) {
  const title = firstLine(item.text, 'Changes saved')
  return (
    <div className="sk-card" style={{ width: '100%', padding: '10px 12px', borderRadius: 11, display: 'flex', alignItems: 'center', gap: 9, boxShadow: 'var(--sk-shadow-dropdown)' }}>
      <span style={{ width: 24, height: 24, borderRadius: 999, background: 'var(--sk-lime-bg)', color: 'var(--sk-lime-text)', display: 'grid', placeItems: 'center', flexShrink: 0 }}>
        <IconCheckCircleFill size={15} />
      </span>
      <span style={{ flex: 1, fontSize: 13, fontWeight: 500, color: 'var(--sk-text)' }}>{title}</span>
      <span style={{ fontSize: 12, fontWeight: 600, color: 'var(--sk-accent-400)' }}>Undo</span>
      <IconClose size={13} color="var(--sk-text-3)" />
    </div>
  )
}

/** 48. Token Input */
function StudioTokenInput() {
  return (
    <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: 6 }}>
      <div className="sk-card" style={{ padding: '8px 10px', borderRadius: 11, display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: 5, boxShadow: 'var(--sk-shadow-xs)' }}>
        <span className="sk-chip sk-chip-purple" style={{ fontSize: 11.5, padding: '2px 7px' }}>/review</span>
        <span className="sk-chip sk-chip-blue" style={{ fontSize: 11.5, padding: '2px 7px' }}>@sidebar.tsx</span>
        <span style={{ fontSize: 12.5, color: 'var(--sk-text-2)' }}>check contrast</span>
      </div>
      <div className="sk-card" style={{ padding: 4, borderRadius: 10, boxShadow: 'var(--sk-shadow-dropdown)' }}>
        {[
          { file: 'layout.tsx', dir: 'app', active: true },
          { file: 'theme.css', dir: 'styles', active: false }
        ].map((f) => (
          <div
            key={f.file}
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              padding: '5px 8px',
              borderRadius: 6,
              background: f.active ? 'var(--sk-surface-hover)' : 'transparent',
              fontSize: 12
            }}
          >
            <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6, fontWeight: 500 }}>
              <IconFileCode size={13} color="#3392ff" />
              {f.file}
            </span>
            <span style={{ fontSize: 11, color: 'var(--sk-text-3)' }}>{f.dir}</span>
          </div>
        ))}
      </div>
    </div>
  )
}

/** 49. Tooltip */
function StudioTooltip({ item }: { item: StudioRenderableItem }) {
  const label = firstLine(item.text, 'Save changes').replace(/\s*⌘S$/, '')
  return (
    <div style={{ position: 'relative', display: 'inline-flex', alignItems: 'center', gap: 7, padding: '6px 10px', borderRadius: 8, background: 'var(--sk-surface)', border: '1px solid var(--sk-border)', boxShadow: 'var(--sk-shadow-dropdown)', fontSize: 12, fontWeight: 500, color: 'var(--sk-text)' }}>
      <span>{label}</span>
      <span className="sk-kbd">⌘S</span>
      <svg width="14" height="7" viewBox="0 0 14 7" style={{ position: 'absolute', bottom: -6, left: '50%', transform: 'translateX(-50%)' }} aria-hidden="true">
        <path d="M0 0L7 6L14 0" fill="var(--sk-surface)" stroke="var(--sk-border)" strokeWidth="1" />
      </svg>
    </div>
  )
}

/** 50. Tree View */
function StudioTreeView() {
  const rows = [
    { label: 'src', depth: 0, folder: true, open: true, selected: false },
    { label: 'components', depth: 1, folder: true, open: true, selected: true },
    { label: 'button.tsx', depth: 2, folder: false, color: '#3392ff' },
    { label: 'theme.css', depth: 2, folder: false, color: '#a855f7' },
    { label: 'schema.ts', depth: 1, folder: false, color: '#10b981' }
  ]
  return (
    <div className="sk-card" style={{ width: '100%', padding: 6, borderRadius: 12 }}>
      {rows.map((r) => (
        <div
          key={r.label}
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: 6,
            padding: '5px 8px',
            paddingLeft: 8 + r.depth * 16,
            borderRadius: 7,
            background: r.selected ? 'var(--sk-accent-soft)' : 'transparent',
            color: r.selected ? 'var(--sk-accent-soft-text)' : 'var(--sk-text)',
            fontSize: 12.5,
            fontWeight: r.folder ? 500 : 400
          }}
        >
          {r.folder ? (
            <>
              <IconChevronDown size={12} color="var(--sk-text-3)" />
              <IconFolder size={14} color={r.selected ? 'var(--sk-accent-soft-text)' : 'var(--sk-text-2)'} />
            </>
          ) : (
            <IconFileCode size={14} color={r.color ?? 'var(--sk-text-2)'} style={{ marginLeft: 18 }} />
          )}
          <span>{r.label}</span>
        </div>
      ))}
    </div>
  )
}

function renderKind(
  kind: StudioComponentKind,
  item: StudioRenderableItem,
  interactive: boolean,
  onClick?: () => void
): ReactNode {
  if (isStudioBlockKind(kind)) {
    return renderStudioBlock(kind, interactive, onClick)
  }
  if (isStudioChartKind(kind)) {
    return renderStudioChart(kind)
  }
  switch (kind) {
    case 'accordion': return <StudioAccordion interactive={interactive} />
    case 'announcement': return <StudioAnnouncement item={item} interactive={interactive} onClick={onClick} />
    case 'avatar': return <StudioAvatar item={item} />
    case 'breadcrumb': return <StudioBreadcrumb />
    case 'button': return <StudioButton item={item} interactive={interactive} onClick={onClick} />
    case 'button-group': return <StudioButtonGroup interactive={interactive} />
    case 'carousel': return <StudioCarousel interactive={interactive} />
    case 'checkbox': return <StudioCheckbox interactive={interactive} />
    case 'chip': return <StudioChip item={item} />
    case 'close-button': return <StudioCloseButton interactive={interactive} onClick={onClick} />
    case 'color-picker': return <StudioColorPicker />
    case 'combobox': return <StudioCombobox />
    case 'command-palette': return <StudioCommandPalette />
    case 'context-menu': return <StudioContextMenu />
    case 'counter': return <StudioCounter item={item} />
    case 'date-calendar': return <StudioDateCalendar />
    case 'date-range-picker': return <StudioDateRangePicker />
    case 'divider': return <StudioDivider item={item} />
    case 'drawer': return <StudioDrawer />
    case 'dropdown': return <StudioDropdown />
    case 'file-upload': return <StudioFileUpload />
    case 'icon-button': return <StudioIconButton interactive={interactive} onClick={onClick} />
    case 'input': return <StudioInput item={item} />
    case 'input-otp': return <StudioInputOtp />
    case 'link-button': return <StudioLinkButton item={item} interactive={interactive} onClick={onClick} />
    case 'meter': return <StudioMeter />
    case 'modal': return <StudioModal interactive={interactive} onClick={onClick} />
    case 'notification': return <StudioNotification item={item} />
    case 'number-field': return <StudioNumberField interactive={interactive} />
    case 'pagination': return <StudioPagination interactive={interactive} />
    case 'popover': return <StudioPopover />
    case 'progress': return <StudioProgress />
    case 'radio': return <StudioRadio interactive={interactive} />
    case 'search-field': return <StudioSearchField />
    case 'segmented-control': return <StudioSegmentedControl interactive={interactive} />
    case 'select': return <StudioSelect item={item} />
    case 'skeleton': return <StudioSkeleton />
    case 'slider': return <StudioSlider interactive={interactive} />
    case 'social-button': return <StudioSocialButton interactive={interactive} onClick={onClick} />
    case 'spinner': return <StudioSpinner />
    case 'switch': return <StudioSwitch item={item} interactive={interactive} />
    case 'table': return <StudioTable />
    case 'tabs': return <StudioTabs interactive={interactive} />
    case 'tag-group': return <StudioTagGroup />
    case 'textarea': return <StudioTextarea />
    case 'time-field': return <StudioTimeField />
    case 'toast': return <StudioToast item={item} />
    case 'token-input': return <StudioTokenInput />
    case 'tooltip': return <StudioTooltip item={item} />
    case 'tree-view': return <StudioTreeView />
  }
}

export function StudioElementRenderer({
  item,
  interactive = false,
  preview = false,
  onClick
}: StudioElementRendererProps) {
  const kind = resolveStudioComponent(item)
  if (!kind) return null

  const content = renderKind(kind, item, interactive, onClick)

  if (preview) {
    const naturalWidth = Math.max(item.width, 160)
    const naturalHeight = Math.max(item.height, 44)
    const scale = Math.min(1, 206 / naturalWidth, 118 / naturalHeight)
    return (
      <div
        className="sk-root sk-preview-scaler"
        style={{
          width: naturalWidth,
          transform: scale < 1 ? `scale(${scale.toFixed(3)})` : undefined
        }}
      >
        {content}
      </div>
    )
  }

  const wrapperStyle: CSSProperties = {
    width: '100%',
    height: '100%',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    pointerEvents: interactive ? 'auto' : 'none'
  }

  return (
    <div className="sk-root" style={wrapperStyle}>
      {content}
    </div>
  )
}
