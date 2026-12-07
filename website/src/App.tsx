import { useEffect, useMemo, useState } from 'react'
import { SegmentedControl, SegmentedControlIndicator, SegmentedControlItem } from '@ui-sdk/react/segmented-control'
import { Tabs, TabsIndicator, TabsList, TabsTab } from '@ui-sdk/react/tabs'

type KitComponent = {
  name: string
  type: 'text' | 'rectangle' | 'button' | 'image'
  text: string
  width: number
  height: number
  color: string
  background: string
  fontSize?: number
  fontWeight?: string
  fontFamily?: string
  borderRadius?: number
  category?: string
}

type KitToken = {
  name: string
  value: string
}

type KitPack = {
  id: string
  name: string
  description: string
  version: string
  category: string
  accent?: string
  tokens: KitToken[]
  components: KitComponent[]
}

type RegistryEntry = {
  id: string
  name: string
  description: string
  version: string
  category: string
  accent?: string
  componentCount: number
  tokenCount?: number
  url: string
}

const RAW_BASE = 'https://raw.githubusercontent.com/LukaG712/Frontwork/main/kits'

async function fetchJsonWithFallback<T>(localPath: string, remoteUrl: string): Promise<T> {
  try {
    const res = await fetch(localPath)
    if (res.ok) return (await res.json()) as T
  } catch {
    // Fall back to GitHub raw
  }
  const fallback = await fetch(remoteUrl)
  if (!fallback.ok) throw new Error(`HTTP ${fallback.status}`)
  return (await fallback.json()) as T
}

export default function App() {
  const [kits, setKits] = useState<RegistryEntry[]>([])
  const [activeKitId, setActiveKitId] = useState<string>('')
  const [loadedPacks, setLoadedPacks] = useState<Record<string, KitPack>>({})
  const [loadingPack, setLoadingPack] = useState(false)
  const [category, setCategory] = useState('All')
  const [query, setQuery] = useState('')
  const [copiedId, setCopiedId] = useState<string | null>(null)

  useEffect(() => {
    void fetchJsonWithFallback<{ kits: RegistryEntry[] }>('./kits/registry.json', `${RAW_BASE}/registry.json`)
      .then((data) => {
        const list = Array.isArray(data.kits) ? data.kits : []
        setKits(list)
        if (list[0]) setActiveKitId(list[0].id)
      })
      .catch(() => undefined)
  }, [])

  const activeEntry = kits.find((k) => k.id === activeKitId) ?? kits[0]
  const activePack = activeEntry ? loadedPacks[activeEntry.id] : undefined

  useEffect(() => {
    if (!activeEntry || loadedPacks[activeEntry.id]) return
    let mounted = true
    setLoadingPack(true)
    const filename = `${activeEntry.id}.frontwork-kit.json`
    void fetchJsonWithFallback<KitPack>(`./kits/${filename}`, activeEntry.url)
      .then((pack) => {
        if (!mounted) return
        setLoadedPacks((prev) => ({ ...prev, [activeEntry.id]: pack }))
      })
      .catch(() => undefined)
      .finally(() => {
        if (mounted) setLoadingPack(false)
      })
    return () => { mounted = false }
  }, [activeEntry, loadedPacks])

  useEffect(() => {
    setCategory('All')
    setQuery('')
  }, [activeKitId])

  const categories = useMemo(() => {
    if (!activePack) return ['All']
    const set = new Set<string>()
    for (const c of activePack.components) {
      if (c.category) set.add(c.category)
    }
    return ['All', ...Array.from(set)]
  }, [activePack])

  const filteredComponents = useMemo(() => {
    if (!activePack) return []
    const q = query.trim().toLowerCase()
    return activePack.components.filter((c) => {
      if (category !== 'All' && (c.category ?? '') !== category) return false
      if (q && !`${c.name} ${c.type} ${c.text} ${c.category ?? ''}`.toLowerCase().includes(q)) return false
      return true
    })
  }, [activePack, category, query])

  function handleDownloadPack(pack: KitPack) {
    const blob = new Blob([JSON.stringify(pack, null, 2)], { type: 'application/json;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = document.createElement('a')
    link.href = url
    link.download = `${pack.id}.frontwork-kit.json`
    link.click()
    URL.revokeObjectURL(url)
  }

  async function handleCopySkill() {
    try {
      await navigator.clipboard.writeText('npx skills add LukaG712/Frontwork')
      setCopiedId('skill')
      window.setTimeout(() => setCopiedId(null), 1800)
    } catch {
      // Ignore clipboard failures
    }
  }

  const totalComponents = kits.reduce((sum, k) => sum + k.componentCount, 0)

  return (
    <div className="site-shell">
      <header className="site-header">
        <div className="site-container site-header-inner">
          <div className="brand-lockup">
            <span className="brand-mark" aria-hidden="true">f.</span>
            <strong>frontwork</strong>
            <span className="header-pill">Built with UI SDK</span>
          </div>
          <nav className="header-links">
            <a href="#kits">UI Kits ({totalComponents || 121})</a>
            <a href="https://github.com/LukaG712/Frontwork" target="_blank" rel="noreferrer">GitHub</a>
            <a
              className="primary-cta"
              href="https://github.com/LukaG712/Frontwork/releases/latest"
              target="_blank"
              rel="noreferrer"
            >
              Download Desktop App ↗
            </a>
          </nav>
        </div>
      </header>

      <main className="site-container">
        <section className="hero-section">
          <span className="hero-eyebrow">LOCAL-FIRST DESIGN STUDIO · OPEN KIT REGISTRY</span>
          <h1>Preview every Frontwork UI kit &amp; display font live.</h1>
          <p className="hero-copy">
            Browse all <strong>{totalComponents || 121}+</strong> obsidian dashboard components, agentic blocks,
            data charts, and commercial-free display fonts — then install any kit directly inside the Frontwork desktop app in 1 click.
          </p>
          <div className="hero-actions">
            <a
              className="primary-cta lg"
              href="https://github.com/LukaG712/Frontwork/releases/latest"
              target="_blank"
              rel="noreferrer"
            >
              Download Frontwork (Win · Mac · Linux) ↗
            </a>
            <button type="button" className="secondary-cta lg" onClick={() => void handleCopySkill()}>
              <code>npx skills add LukaG712/Frontwork</code>
              <span>{copiedId === 'skill' ? 'Copied ✓' : 'Copy'}</span>
            </button>
          </div>
        </section>

        <section id="kits" className="gallery-section">
          <div className="gallery-top">
            <div>
              <h2>Live UI Kit Registry</h2>
              <p>Powered by <code>@ui-sdk/react</code> keyboard-navigable tabs and segmented controls.</p>
            </div>
            {activePack && (
              <button type="button" className="secondary-cta" onClick={() => handleDownloadPack(activePack)}>
                Download {activePack.id}.frontwork-kit.json ↓
              </button>
            )}
          </div>

          {kits.length > 0 && (
            <Tabs value={activeKitId} onValueChange={(v) => { if (v) setActiveKitId(v) }}>
              <TabsList className="sdk-tabs-list" aria-label="Available Frontwork UI Kits">
                <TabsIndicator className="sdk-tabs-indicator" />
                {kits.map((kit) => (
                  <TabsTab key={kit.id} value={kit.id} className="sdk-tab">
                    <span className="kit-dot" style={{ background: kit.accent ?? '#3b82f6' }} />
                    <span>{kit.name}</span>
                    <span className="tab-count">{kit.componentCount}</span>
                  </TabsTab>
                ))}
              </TabsList>
            </Tabs>
          )}

          {activePack && (
            <div className="kit-detail-card">
              <div className="kit-detail-header">
                <div>
                  <h3>{activePack.name} <span className="ver-pill">v{activePack.version}</span></h3>
                  <p>{activePack.description}</p>
                </div>
                <label className="search-box">
                  <span aria-hidden="true">⌕</span>
                  <input
                    aria-label="Search components"
                    placeholder={`Search ${activePack.components.length} components…`}
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                  />
                </label>
              </div>

              {activePack.tokens.length > 0 && (
                <div className="token-strip">
                  {activePack.tokens.map((t) => (
                    <div className="token-chip" key={t.name}>
                      <span className="token-swatch" style={{ backgroundColor: t.value }} />
                      <span>{t.name}</span>
                      <code>{t.value}</code>
                    </div>
                  ))}
                </div>
              )}

              {categories.length > 1 && (
                <SegmentedControl
                  className="sdk-segmented"
                  value={category}
                  onValueChange={(val) => { if (val) setCategory(val) }}
                  aria-label="Filter components by category"
                >
                  <SegmentedControlIndicator className="sdk-segmented-indicator" />
                  {categories.map((cat) => (
                    <SegmentedControlItem key={cat} value={cat} className="sdk-segmented-item">
                      {cat}
                    </SegmentedControlItem>
                  ))}
                </SegmentedControl>
              )}

              {loadingPack ? (
                <p className="empty-msg">Loading kit components…</p>
              ) : (
                <div className="component-grid">
                  {filteredComponents.map((comp, idx) => (
                    <article className="component-card" key={`${comp.name}-${idx}`}>
                      <div className="component-stage">
                        <div
                          className={`component-preview type-${comp.type}`}
                          style={{
                            color: comp.color,
                            backgroundColor: comp.background,
                            borderRadius: comp.borderRadius ?? 8,
                            fontSize: comp.fontSize ? Math.min(comp.fontSize, 20) : 13,
                            fontWeight: comp.fontWeight ?? '500',
                            fontFamily: comp.fontFamily,
                            maxWidth: Math.min(comp.width, 260),
                            minHeight: Math.min(comp.height, 84)
                          }}
                        >
                          {comp.text || comp.name}
                        </div>
                      </div>
                      <div className="component-meta">
                        <strong>{comp.name}</strong>
                        <span>{comp.category ?? comp.type} · {comp.width} × {comp.height}</span>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </div>
          )}
        </section>
      </main>

      <footer className="site-footer">
        <div className="site-container site-footer-inner">
          <span>Frontwork Studio · Local-first visual design &amp; live React/Tailwind editor</span>
          <a href="https://github.com/LukaG712/Frontwork" target="_blank" rel="noreferrer">github.com/LukaG712/Frontwork</a>
        </div>
      </footer>
    </div>
  )
}
