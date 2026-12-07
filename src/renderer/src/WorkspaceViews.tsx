import { useEffect, useMemo, useState, type ChangeEvent, type FormEvent } from 'react'
import { Badge } from '@astryxdesign/core/Badge'
import { Button } from '@astryxdesign/core/Button'
import {
  AI_PROVIDER_PRESETS,
  type AiKeyStatus,
  type AiProviderId,
  type AiRequestConfig,
  type AiThemeResult
} from '../../shared/aiTypes'
import {
  ASTRYX_CATEGORIES,
  ASTRYX_COMPONENT_KIT,
  ASTRYX_PAGE_TEMPLATES,
  ASTRYX_THEMES,
  type AstryxPageTemplate
} from '../../shared/astryxCatalog'
import { parseW3cDesignTokens, type ImportedTokenSet } from '../../shared/designTokensCodec'
import { normalizeCanvasDocument, type AstryxThemeId, type CanvasDocument } from '../../shared/schema'
import { BUILTIN_UI_LIBRARY, LIBRARY_CATEGORIES } from '../../shared/uiLibraryCatalog'
import type { ColorToken, LibraryComponent, Project, ScaleToken, WorkspaceSettings } from './workspace'

type ProjectsViewProps = {
  projects: Project[]
  onCreate: () => void
  onOpen: (project: Project) => void
  onRename: (id: string, name: string) => void
  onDuplicate?: (project: Project) => void
  onImportProjectJson?: (name: string, doc: CanvasDocument) => void
  onDelete: (project: Project) => void
}

export function ProjectsView({ projects, onCreate, onOpen, onRename, onDuplicate, onImportProjectJson, onDelete }: ProjectsViewProps) {
  const [query, setQuery] = useState('')
  const [importError, setImportError] = useState('')
  const visibleProjects = useMemo(() => projects.filter((project) => project.name.toLowerCase().includes(query.trim().toLowerCase())), [projects, query])

  async function handleImportJson(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file || !onImportProjectJson) return
    try {
      const text = await file.text()
      const parsed: unknown = JSON.parse(text)
      const fallbackName = file.name.replace(/\.frontwork\.json$|\.json$/i, '') || 'Imported project'
      const normalized = normalizeCanvasDocument(parsed, fallbackName)
      setImportError('')
      onImportProjectJson(normalized.title || fallbackName, normalized)
    } catch {
      setImportError('Could not import file: invalid .frontwork.json document.')
    }
  }

  return (
    <div className="page-content app-page">
      <header className="page-heading">
        <div><div className="eyebrow"><span className="eyebrow-line" /> YOUR WORK</div><h1>Projects</h1><p>Keep your designs together, clone starting points, or import portable .frontwork.json files.</p></div>
        <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
          {onImportProjectJson && (
            <label className="secondary-button" style={{ marginTop: 0, cursor: 'pointer' }}>
              Import .frontwork.json
              <input type="file" accept=".json,.frontwork.json" className="sr-only" onChange={(event) => void handleImportJson(event)} />
            </label>
          )}
          <button className="primary-button page-primary-button" style={{ marginTop: 0 }} onClick={onCreate}><span aria-hidden="true">＋</span> New project</button>
        </div>
      </header>
      {importError && <p className="website-preview-error" role="alert" style={{ marginBottom: 14 }}>{importError}</p>}
      <label className="page-search"><span aria-hidden="true">⌕</span><input aria-label="Search projects" placeholder="Search projects" value={query} onChange={(event) => setQuery(event.target.value)} /></label>
      {visibleProjects.length > 0 ? (
        <div className="project-grid">
          {visibleProjects.map((project) => (
            <article className="project-card" key={project.id}>
              <button className="project-preview" onClick={() => onOpen(project)} aria-label={`Preview project ${project.name}`}><span className="project-preview-frame"><i /><i /><i /></span><span className="project-preview-open">Open project ↗</span></button>
              <div className="project-card-details">
                <label className="project-name-label"><span className="sr-only">Rename {project.name}</span><input aria-label={`Rename ${project.name}`} value={project.name} onChange={(event) => onRename(project.id, event.target.value)} /></label>
                <div className="project-card-actions">
                  <span>Updated {new Date(project.updatedAt).toLocaleDateString()}</span>
                  <button aria-label={`Open ${project.name}`} onClick={() => onOpen(project)}>Open</button>
                  {onDuplicate && <button aria-label={`Duplicate ${project.name}`} onClick={() => onDuplicate(project)}>Duplicate</button>}
                  <button className="danger-text-button" aria-label={`Delete ${project.name}`} onClick={() => onDelete(project)}>Delete</button>
                </div>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="empty-workspace"><div className="feature-illustration" aria-hidden="true"><span className="feature-illustration-inner">▤</span></div><h2>{query ? 'No matching projects' : 'Your projects start here'}</h2><p>{query ? 'Try another name or clear the search.' : 'Create a project to give your designs a home.'}</p>{!query && <button className="secondary-button" onClick={onCreate}>Create your first project</button>}</div>
      )}
    </div>
  )
}

type LibrariesViewProps = {
  components: LibraryComponent[]
  tokens: ColorToken[]
  spacingTokens?: ScaleToken[]
  radiusTokens?: ScaleToken[]
  activeAstryxTheme?: AstryxThemeId
  aiConfig?: AiRequestConfig
  onCreateComponent: (name: string) => void
  onDeleteComponent: (component: LibraryComponent) => void
  onInsertComponent: (component: LibraryComponent) => void
  onInsertTemplate?: (template: AstryxPageTemplate) => void
  onCreateToken: (name: string, value: string) => void
  onUpdateToken?: (id: string, value: string) => void
  onImportW3cTokens?: (tokens: ImportedTokenSet) => void
  onApplyAiTheme?: (theme: AiThemeResult) => void
  onSelectAstryxTheme?: (themeId: AstryxThemeId) => void
  onImportAstryxThemeTokens?: (themeId: AstryxThemeId) => void
  onDeleteToken: (token: ColorToken) => void
  onOpenSettings?: () => void
}

export function LibrariesView({
  components,
  tokens,
  spacingTokens = [],
  radiusTokens = [],
  activeAstryxTheme = 'neutral',
  aiConfig,
  onCreateComponent,
  onDeleteComponent,
  onInsertComponent,
  onInsertTemplate,
  onCreateToken,
  onUpdateToken,
  onImportW3cTokens,
  onApplyAiTheme,
  onSelectAstryxTheme,
  onImportAstryxThemeTokens,
  onDeleteToken,
  onOpenSettings
}: LibrariesViewProps) {
  const [componentName, setComponentName] = useState('')
  const [tokenName, setTokenName] = useState('')
  const [tokenValue, setTokenValue] = useState('#6f5be8')
  const [importStatus, setImportStatus] = useState<string>('')
  const [selectedCategory, setSelectedCategory] = useState<string>('All')
  const [selectedAstryxCategory, setSelectedAstryxCategory] = useState<string>('All')
  const [themePrompt, setThemePrompt] = useState('')
  const [themeBusy, setThemeBusy] = useState(false)
  const [themeError, setThemeError] = useState('')
  const [generatedTheme, setGeneratedTheme] = useState<AiThemeResult | null>(null)

  const filteredAstryxKit = useMemo(
    () => selectedAstryxCategory === 'All'
      ? ASTRYX_COMPONENT_KIT
      : ASTRYX_COMPONENT_KIT.filter((item) => item.category === selectedAstryxCategory),
    [selectedAstryxCategory]
  )

  const filteredUiKit = useMemo(
    () => selectedCategory === 'All'
      ? BUILTIN_UI_LIBRARY
      : BUILTIN_UI_LIBRARY.filter((item) => item.category === selectedCategory),
    [selectedCategory]
  )

  function createComponent(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const name = componentName.trim()
    if (!name) return
    onCreateComponent(name)
    setComponentName('')
  }

  function createToken(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const name = tokenName.trim()
    if (!name) return
    onCreateToken(name, tokenValue)
    setTokenName('')
  }

  async function handleGenerateTheme(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const prompt = themePrompt.trim()
    if (!prompt || !aiConfig) return
    const aiBridge = window.frontwork?.ai
    if (!aiBridge) {
      setThemeError('AI theme generation requires the Frontwork desktop app.')
      return
    }
    setThemeBusy(true)
    setThemeError('')
    try {
      const result = await aiBridge.generateTheme(aiConfig, prompt)
      if (!result.ok) {
        setThemeError(result.error)
      } else {
        setGeneratedTheme(result.data)
      }
    } catch (error) {
      setThemeError(error instanceof Error ? error.message : 'Failed to generate theme.')
    } finally {
      setThemeBusy(false)
    }
  }

  async function handleTokenFileImport(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file || !onImportW3cTokens) return
    const text = await file.text()
    const parsed = parseW3cDesignTokens(text)
    if (!parsed.ok) {
      setImportStatus(parsed.error)
      return
    }
    onImportW3cTokens(parsed.tokens)
    const count = parsed.tokens.colorTokens.length + parsed.tokens.spacingTokens.length + parsed.tokens.radiusTokens.length
    setImportStatus(`Imported ${count} token${count === 1 ? '' : 's'} from ${file.name}.`)
  }

  return (
    <div className="page-content app-page">
      <header className="page-heading">
        <div><div className="eyebrow"><span className="eyebrow-line" /> REUSABLE DESIGN</div><h1>Libraries</h1><p>Save interface patterns, browse the built-in UI kit, and manage design tokens.</p></div>
        {onImportW3cTokens && (
          <label className="secondary-button page-primary-button" style={{ cursor: 'pointer' }}>
            Import W3C .tokens.json
            <input type="file" accept=".json,.tokens.json" className="sr-only" onChange={(event) => void handleTokenFileImport(event)} />
          </label>
        )}
      </header>
      {importStatus && <p className="empty-inline" role="status" style={{ marginBottom: 18 }}>{importStatus}</p>}

      {onApplyAiTheme && aiConfig && (
        <section className="workspace-section ai-theme-section" aria-labelledby="ai-theme-heading">
          <div className="workspace-section-heading">
            <div>
              <h2 id="ai-theme-heading">✦ AI Theme &amp; Token Generator</h2>
              <p>Describe a brand aesthetic to generate a cohesive palette of color and radius tokens.</p>
            </div>
          </div>
          <form className="inline-create-form" onSubmit={(event) => void handleGenerateTheme(event)}>
            <label className="page-search">
              <span aria-hidden="true">✦</span>
              <input
                aria-label="AI theme prompt"
                placeholder="e.g. Warm editorial luxury with deep forest green and ivory"
                value={themePrompt}
                disabled={themeBusy}
                onChange={(event) => setThemePrompt(event.target.value)}
              />
            </label>
            <button className="primary-button" style={{ marginTop: 0 }} type="submit" disabled={themeBusy || !themePrompt.trim()}>
              {themeBusy ? 'Generating…' : 'Generate theme'}
            </button>
          </form>
          {themeError && (
            <div className="ai-prompt-error" role="alert" style={{ marginTop: 10 }}>
              <span>{themeError}</span>
              {onOpenSettings && (
                <button type="button" className="icon-text-button" onClick={onOpenSettings}>Open AI Settings</button>
              )}
            </div>
          )}
          {generatedTheme && (
            <div className="ai-theme-preview">
              <div className="ai-theme-preview-header">
                <strong>{generatedTheme.name}</strong>
                <button
                  type="button"
                  className="secondary-button"
                  style={{ marginTop: 0 }}
                  onClick={() => {
                    onApplyAiTheme(generatedTheme)
                    setImportStatus(`Applied AI theme “${generatedTheme.name}” (${generatedTheme.colorTokens.length} colors, ${generatedTheme.radiusTokens.length} radii).`)
                    setGeneratedTheme(null)
                    setThemePrompt('')
                  }}
                >
                  Apply theme tokens
                </button>
              </div>
              <div className="ai-theme-swatches">
                {generatedTheme.colorTokens.map((t) => (
                  <div className="ai-theme-swatch" key={t.name}>
                    <span className="token-swatch" style={{ backgroundColor: t.value }} />
                    <span>{t.name}</span>
                    <code>{t.value}</code>
                  </div>
                ))}
              </div>
            </div>
          )}
        </section>
      )}

      <section className="workspace-section astryx-section" aria-labelledby="astryx-heading">
        <div className="workspace-section-heading">
          <div>
            <h2 id="astryx-heading">Astryx Design System (Meta · MIT)</h2>
            <p>Switch between all 7 official Astryx themes live across Frontwork, import their tokens, or insert @astryxdesign/core components that export cleanly to React 19.</p>
          </div>
          <Badge label="@astryxdesign/core" variant="neutral" />
        </div>

        <div className="astryx-theme-grid" role="list" aria-label="Astryx official themes">
          {ASTRYX_THEMES.map((theme) => {
            const isActive = activeAstryxTheme === theme.id
            return (
              <article
                className={`astryx-theme-card${isActive ? ' is-active' : ''}`}
                key={theme.id}
                role="listitem"
              >
                <div className="astryx-theme-swatches">
                  <span style={{ backgroundColor: theme.tokens.canvas }} title="Canvas" />
                  <span style={{ backgroundColor: theme.tokens.surface }} title="Surface" />
                  <span style={{ backgroundColor: theme.tokens.accent }} title="Accent" />
                  <span style={{ backgroundColor: theme.tokens.text }} title="Text" />
                </div>
                <div className="astryx-theme-copy">
                  <div className="astryx-theme-title-row">
                    <strong>{theme.name}</strong>
                    {isActive && <Badge label="Active" variant="neutral" />}
                  </div>
                  <p>{theme.description}</p>
                </div>
                <div className="astryx-theme-actions">
                  {onSelectAstryxTheme && (
                    <Button
                      label={isActive ? 'Using theme' : 'Use theme'}
                      variant={isActive ? 'secondary' : 'primary'}
                      size="sm"
                      onClick={() => onSelectAstryxTheme(theme.id)}
                    />
                  )}
                  {onImportAstryxThemeTokens && (
                    <button
                      type="button"
                      className="icon-text-button"
                      onClick={() => {
                        onImportAstryxThemeTokens(theme.id)
                        setImportStatus(`Imported 5 Astryx ${theme.name} color tokens.`)
                      }}
                    >
                      Import tokens
                    </button>
                  )}
                </div>
              </article>
            )
          })}
        </div>

        {onInsertTemplate && (
          <div style={{ marginTop: 22 }}>
            <h3 style={{ margin: '0 0 4px', fontSize: 14 }}>Astryx Page Templates</h3>
            <p style={{ margin: 0, fontSize: 12, color: 'var(--muted)' }}>Drop a complete multi-component screen onto the canvas with live Astryx components and animated agents.</p>
            <div className="astryx-template-grid">
              {ASTRYX_PAGE_TEMPLATES.map((template) => (
                <article className="astryx-template-card" key={template.id}>
                  <span className="astryx-template-meta">{template.category} · {template.elements.length} layers</span>
                  <strong>{template.name}</strong>
                  <p>{template.description}</p>
                  <div style={{ marginTop: 'auto', paddingTop: 6 }}>
                    <Button
                      label="Insert template ↗"
                      variant="primary"
                      size="sm"
                      onClick={() => onInsertTemplate(template)}
                    />
                  </div>
                </article>
              ))}
            </div>
          </div>
        )}

        <div className="category-pill-bar" role="toolbar" aria-label="Astryx component categories" style={{ marginTop: 18 }}>
          {['All', ...ASTRYX_CATEGORIES].map((category) => (
            <button
              key={category}
              type="button"
              className="category-pill"
              aria-pressed={selectedAstryxCategory === category}
              onClick={() => setSelectedAstryxCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>

        <div className="library-component-grid">
          {filteredAstryxKit.map((component) => (
            <article className="library-component-card" key={component.id}>
              <div className="library-component-preview">
                {component.astryxComponent === 'Button' ? (
                  <Button
                    label={component.text}
                    variant={component.astryxVariant === 'secondary' ? 'secondary' : 'primary'}
                    size="sm"
                  />
                ) : component.astryxComponent === 'Badge' ? (
                  <Badge label={component.text} variant="neutral" />
                ) : (
                  <span
                    className={`library-sample sample-${component.type}`}
                    style={{
                      color: component.color,
                      backgroundColor: component.background,
                      width: Math.min(component.width, 210),
                      minHeight: Math.min(component.height, 64),
                      borderRadius: component.borderRadius,
                      fontSize: component.fontSize ? Math.min(component.fontSize, 15) : undefined,
                      fontWeight: component.fontWeight
                    }}
                  >
                    {component.type === 'rectangle' ? '' : component.text}
                  </span>
                )}
              </div>
              <div className="library-component-details">
                <strong>{component.name}</strong>
                <span>{component.description}</span>
                <div>
                  <button
                    className="library-add-button"
                    aria-label={`Insert ${component.name} onto canvas`}
                    onClick={() => onInsertComponent(component)}
                  >
                    Add to canvas <span aria-hidden="true">↗</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="workspace-section" aria-labelledby="components-heading">
        <div className="workspace-section-heading"><div><h2 id="components-heading">Saved components</h2><p>Add a component to your canvas, or save a selected layer from the canvas inspector.</p></div></div>
        <form className="inline-create-form" onSubmit={createComponent}>
          <label className="page-search"><span aria-hidden="true">＋</span><input aria-label="Component name" placeholder="Name a button component" value={componentName} onChange={(event) => setComponentName(event.target.value)} /></label>
          <button className="secondary-button" type="submit" disabled={!componentName.trim()}>Create component</button>
        </form>
        {components.length ? <div className="library-component-grid">{components.map((component) => (
          <article className="library-component-card" key={component.id}>
            <div className="library-component-preview"><span className={`library-sample sample-${component.type}`} style={{ color: component.color, backgroundColor: component.background, width: Math.min(component.width, 220), minHeight: Math.min(component.height, 70), borderRadius: component.borderRadius }}>{component.type === 'rectangle' ? '' : component.text}</span></div>
            <div className="library-component-details"><strong>{component.name}</strong><span>{component.type} · {component.width} × {component.height}</span><div><button className="library-add-button" aria-label={`Add ${component.name} to canvas`} onClick={() => onInsertComponent(component)}>Add to canvas <span aria-hidden="true">↗</span></button><button className="icon-text-button" aria-label={`Delete component ${component.name}`} onClick={() => onDeleteComponent(component)}>Remove</button></div></div>
          </article>
        ))}</div> : <p className="empty-inline">No components saved yet. Create one or save a selected canvas layer.</p>}
      </section>
      <section className="workspace-section" aria-labelledby="uikit-heading">
        <div className="workspace-section-heading"><div><h2 id="uikit-heading">Frontwork UI Kit</h2><p>Ready-to-use buttons, inputs, cards, navigation, feedback, and typography primitives.</p></div></div>
        <div className="category-pill-bar" role="toolbar" aria-label="UI kit categories">
          {['All', ...LIBRARY_CATEGORIES].map((category) => (
            <button
              key={category}
              type="button"
              className="category-pill"
              aria-pressed={selectedCategory === category}
              onClick={() => setSelectedCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
        <div className="library-component-grid">
          {filteredUiKit.map((component) => (
            <article className="library-component-card" key={component.id}>
              <div className="library-component-preview">
                <span
                  className={`library-sample sample-${component.type}`}
                  style={{
                    color: component.color,
                    backgroundColor: component.background,
                    width: Math.min(component.width, 210),
                    minHeight: Math.min(component.height, 64),
                    borderRadius: component.borderRadius,
                    fontSize: component.fontSize ? Math.min(component.fontSize, 16) : undefined,
                    fontWeight: component.fontWeight
                  }}
                >
                  {component.type === 'rectangle' ? '' : component.text}
                </span>
              </div>
              <div className="library-component-details">
                <strong>{component.name}</strong>
                <span>{component.category} · {component.width} × {component.height}</span>
                <div>
                  <button className="library-add-button" aria-label={`Insert ${component.name} from UI kit`} onClick={() => onInsertComponent(component)}>
                    Add to canvas <span aria-hidden="true">↗</span>
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
      <section className="workspace-section" aria-labelledby="tokens-heading">
        <div className="workspace-section-heading"><div><h2 id="tokens-heading">Color tokens</h2><p>Edit a token color to update every linked layer across your designs.</p></div></div>
        <form className="inline-create-form token-create-form" onSubmit={createToken}>
          <label className="page-search"><span aria-hidden="true">＋</span><input aria-label="Token name" placeholder="Token name" value={tokenName} onChange={(event) => setTokenName(event.target.value)} /></label>
          <label className="token-color-input"><span>Color</span><input aria-label="Token value" type="color" value={tokenValue} onChange={(event) => setTokenValue(event.target.value)} /></label>
          <button className="secondary-button" type="submit" disabled={!tokenName.trim()}>Add color token</button>
        </form>
        <div className="token-grid">{tokens.map((token) => <article className="token-card" key={token.id}>
          {onUpdateToken ? (
            <input
              type="color"
              className="token-swatch-input"
              aria-label={`Edit color for ${token.name}`}
              value={token.value}
              onChange={(event) => onUpdateToken(token.id, event.target.value)}
            />
          ) : (
            <span className="token-swatch" style={{ backgroundColor: token.value }} />
          )}
          <div className="token-copy"><strong>{token.name}</strong><code>{token.value}</code></div>
          <button className="icon-text-button" aria-label={`Delete token ${token.name}`} onClick={() => onDeleteToken(token)}>Remove</button>
        </article>)}</div>
      </section>
      {(spacingTokens.length > 0 || radiusTokens.length > 0) && (
        <section className="workspace-section" aria-labelledby="scale-tokens-heading">
          <div className="workspace-section-heading"><div><h2 id="scale-tokens-heading">Spacing &amp; Radius tokens</h2><p>Reusable scale values exported directly into Tailwind CSS variables.</p></div></div>
          <div className="token-grid">
            {spacingTokens.map((token) => (
              <article className="token-card" key={token.id}>
                <span className="token-scale-badge">↔</span>
                <div className="token-copy"><strong>{token.name}</strong><code>{token.value}px</code></div>
              </article>
            ))}
            {radiusTokens.map((token) => (
              <article className="token-card" key={token.id}>
                <span className="token-scale-badge" style={{ borderRadius: Math.min(token.value, 14) }}>▢</span>
                <div className="token-copy"><strong>{token.name}</strong><code>{token.value}px</code></div>
              </article>
            ))}
          </div>
        </section>
      )}
    </div>
  )
}

type SettingsViewProps = {
  settings: WorkspaceSettings
  onChange: (settings: WorkspaceSettings) => void
}

const MCP_CONFIG_SNIPPET = JSON.stringify({
  mcpServers: {
    frontwork: {
      command: 'node',
      args: ['<path-to-frontwork>/out/main/mcp.js']
    }
  }
}, null, 2)

export function SettingsView({ settings, onChange }: SettingsViewProps) {
  const provider: AiProviderId = settings.assistant?.provider ?? 'openrouter'
  const preset = AI_PROVIDER_PRESETS[provider]
  const assistant = {
    enabled: settings.assistant?.enabled ?? true,
    provider,
    endpointUrl: settings.assistant?.endpointUrl || preset.defaultBaseUrl,
    model: settings.assistant?.model || preset.defaultModel,
    animateCursors: settings.assistant?.animateCursors ?? true
  }

  const [copiedMcp, setCopiedMcp] = useState(false)
  const [apiKeyInput, setApiKeyInput] = useState('')
  const [keyStatus, setKeyStatus] = useState<AiKeyStatus>({ openrouter: false, openai: false, anthropic: false })
  const [keyMessage, setKeyMessage] = useState('')
  const [testStatus, setTestStatus] = useState<{ state: 'idle' | 'testing' | 'ok' | 'error'; message: string }>({ state: 'idle', message: '' })

  useEffect(() => {
    let active = true
    void window.frontwork?.ai?.getKeyStatus().then((status) => {
      if (active && status) setKeyStatus(status)
    }).catch(() => undefined)
    return () => { active = false }
  }, [])

  function updateAssistant(patch: Partial<typeof assistant>) {
    onChange({
      ...settings,
      assistant: { ...assistant, ...patch }
    })
  }

  function handleProviderChange(nextProvider: AiProviderId) {
    const nextPreset = AI_PROVIDER_PRESETS[nextProvider]
    setApiKeyInput('')
    setKeyMessage('')
    setTestStatus({ state: 'idle', message: '' })
    updateAssistant({
      provider: nextProvider,
      endpointUrl: nextPreset.defaultBaseUrl,
      model: nextPreset.defaultModel
    })
  }

  async function handleSaveKey() {
    const aiBridge = window.frontwork?.ai
    if (!aiBridge) {
      setKeyMessage('OS-encrypted key storage is available in the desktop app.')
      return
    }
    const result = await aiBridge.setKey(provider, apiKeyInput.trim())
    if (result.ok) {
      setApiKeyInput('')
      setKeyMessage(apiKeyInput.trim() ? `Saved ${preset.label} API key in OS keychain.` : `Cleared ${preset.label} API key.`)
      const status = await aiBridge.getKeyStatus()
      setKeyStatus(status)
    } else {
      setKeyMessage(result.error ?? 'Could not save API key.')
    }
  }

  async function handleClearKey() {
    const aiBridge = window.frontwork?.ai
    if (!aiBridge) return
    const result = await aiBridge.setKey(provider, '')
    if (result.ok) {
      setKeyMessage(`Cleared ${preset.label} API key.`)
      const status = await aiBridge.getKeyStatus()
      setKeyStatus(status)
    }
  }

  async function handleTestConnection() {
    const aiBridge = window.frontwork?.ai
    if (!aiBridge) {
      setTestStatus({ state: 'error', message: 'Connection test requires the desktop app.' })
      return
    }
    setTestStatus({ state: 'testing', message: `Testing ${preset.label}…` })
    const result = await aiBridge.testConnection({
      provider,
      baseUrl: assistant.endpointUrl,
      model: assistant.model
    })
    if (result.ok) {
      setTestStatus({ state: 'ok', message: result.data.message })
    } else {
      setTestStatus({ state: 'error', message: result.error })
    }
  }

  async function copyMcpConfig() {
    try {
      await navigator.clipboard.writeText(MCP_CONFIG_SNIPPET)
      setCopiedMcp(true)
      window.setTimeout(() => setCopiedMcp(false), 1800)
    } catch {
      // Clipboard may be unavailable.
    }
  }

  return (
    <div className="page-content app-page">
      <header className="page-heading"><div><div className="eyebrow"><span className="eyebrow-line" /> PREFERENCES</div><h1>Settings</h1><p>Choose how this local workspace looks, connects to AI providers, and behaves.</p></div></header>
      <section className="settings-card" aria-label="Workspace preferences">
        <div className="settings-group"><div><h2>Workspace</h2><p>This name appears in the navigation sidebar.</p></div><label className="settings-field"><span>Workspace name</span><input value={settings.workspaceName} aria-label="Workspace name" maxLength={60} onChange={(event) => onChange({ ...settings, workspaceName: event.target.value })} /></label></div>
        <div className="settings-group">
          <div>
            <h2>Appearance</h2>
            <p>Use a light or dark interface, and pick any of Meta&apos;s 7 official Astryx design system themes.</p>
          </div>
          <div style={{ display: 'grid', gap: 10 }}>
            <label className="settings-field">
              <span>Color theme</span>
              <select aria-label="Color theme" value={settings.theme} onChange={(event) => onChange({ ...settings, theme: event.target.value as WorkspaceSettings['theme'] })}>
                <option value="system">System</option>
                <option value="light">Light</option>
                <option value="dark">Dark</option>
              </select>
            </label>
            <label className="settings-field">
              <span>Astryx design system theme</span>
              <select
                aria-label="Astryx design system theme"
                value={settings.astryxTheme ?? 'neutral'}
                onChange={(event) => onChange({ ...settings, astryxTheme: event.target.value as AstryxThemeId })}
              >
                {ASTRYX_THEMES.map((t) => (
                  <option key={t.id} value={t.id}>{t.name} — {t.packageName}</option>
                ))}
              </select>
            </label>
            <div className="astryx-live-preview-strip">
              <Button label="Primary" variant="primary" size="sm" />
              <Button label="Secondary" variant="secondary" size="sm" />
              <Badge label={`Theme: ${settings.astryxTheme ?? 'neutral'}`} variant="neutral" />
            </div>
          </div>
        </div>
        <div className="settings-group"><div><h2>Project safety</h2><p>Ask before removing a project and its saved canvas.</p></div><label className="settings-checkbox"><input type="checkbox" checked={settings.confirmDelete} aria-label="Confirm before deleting projects" onChange={(event) => onChange({ ...settings, confirmDelete: event.target.checked })} /><span>Confirm before deleting projects</span></label></div>

        <div className="settings-group">
          <div>
            <h2>AI Providers (BYOK)</h2>
            <p>Connect OpenRouter, OpenAI, or Anthropic Claude for AI canvas generation, critique &amp; auto-polish, theme tokens, and diff-gated live code edits. Keys are encrypted via your OS keychain and never stored in project files.</p>
          </div>
          <div style={{ display: 'grid', gap: 12 }}>
            <label className="settings-field">
              <span>Provider</span>
              <select
                aria-label="AI provider"
                value={provider}
                onChange={(event) => handleProviderChange(event.target.value as AiProviderId)}
              >
                <option value="openrouter">OpenRouter (100+ models)</option>
                <option value="openai">OpenAI</option>
                <option value="anthropic">Anthropic Claude</option>
              </select>
            </label>

            <label className="settings-field">
              <span>Model</span>
              <input
                aria-label="AI model"
                placeholder={preset.defaultModel}
                value={assistant.model}
                onChange={(event) => updateAssistant({ model: event.target.value })}
              />
            </label>

            <label className="settings-field">
              <span>Base URL</span>
              <input
                aria-label="AI base URL"
                placeholder={preset.defaultBaseUrl}
                value={assistant.endpointUrl}
                onChange={(event) => updateAssistant({ endpointUrl: event.target.value })}
              />
            </label>

            <div className="settings-field">
              <span>
                API Key {keyStatus[provider] ? <em className="key-saved-badge">Saved in OS keychain</em> : <em className="key-missing-badge">Not set</em>}
              </span>
              <div className="settings-key-row">
                <input
                  aria-label="AI API key"
                  type="password"
                  placeholder={keyStatus[provider] ? '•••••••••••• (enter new key to replace)' : preset.placeholderKey}
                  value={apiKeyInput}
                  onChange={(event) => setApiKeyInput(event.target.value)}
                />
                <button type="button" className="secondary-button" style={{ marginTop: 0 }} disabled={!apiKeyInput.trim()} onClick={() => void handleSaveKey()}>
                  Save key
                </button>
                {keyStatus[provider] && (
                  <button type="button" className="icon-text-button" onClick={() => void handleClearKey()}>
                    Clear
                  </button>
                )}
              </div>
              {keyMessage && <span className="settings-inline-note" role="status">{keyMessage}</span>}
            </div>

            <div className="settings-key-row">
              <button
                type="button"
                className="secondary-button"
                style={{ marginTop: 0 }}
                disabled={testStatus.state === 'testing'}
                onClick={() => void handleTestConnection()}
              >
                {testStatus.state === 'testing' ? 'Testing…' : 'Test connection'}
              </button>
              {testStatus.message && (
                <span className={`settings-inline-note${testStatus.state === 'error' ? ' is-error' : ''}`} role="status">
                  {testStatus.message}
                </span>
              )}
            </div>

            <label className="settings-checkbox">
              <input
                type="checkbox"
                checked={assistant.animateCursors}
                aria-label="Animate multiplayer AI agent cursors"
                onChange={(event) => updateAssistant({ animateCursors: event.target.checked })}
              />
              <span>Animate multiplayer AI agent cursors while generating</span>
            </label>
          </div>
        </div>

        <div className="settings-group">
          <div>
            <h2>MCP Server (t3code &amp; coding agents)</h2>
            <p>Connect Frontwork directly to t3code or any MCP client to read projects, insert UI Kit components, export React + Tailwind code, and preview JSX diffs locally.</p>
          </div>
          <div style={{ display: 'grid', gap: 8 }}>
            <pre className="mcp-config-block"><code>{MCP_CONFIG_SNIPPET}</code></pre>
            <button type="button" className="secondary-button" style={{ marginTop: 0, justifySelf: 'start' }} onClick={() => void copyMcpConfig()}>
              {copiedMcp ? 'Copied MCP config!' : 'Copy MCP config for t3code'}
            </button>
          </div>
        </div>
        <div className="settings-local-note"><span className="status-dot" /> Preferences and design documents stay on this device.</div>
      </section>
    </div>
  )
}