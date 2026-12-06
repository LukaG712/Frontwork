import { useMemo, useState, type ChangeEvent } from 'react'
import { parseW3cDesignTokens, type ImportedTokenSet } from '../../shared/designTokensCodec'
import { BUILTIN_UI_LIBRARY, LIBRARY_CATEGORIES } from '../../shared/uiLibraryCatalog'
import type { ColorToken, LibraryComponent, Project, ScaleToken, WorkspaceSettings } from './workspace'

type ProjectsViewProps = {
  projects: Project[]
  onCreate: () => void
  onOpen: (project: Project) => void
  onRename: (id: string, name: string) => void
  onDelete: (project: Project) => void
}

export function ProjectsView({ projects, onCreate, onOpen, onRename, onDelete }: ProjectsViewProps) {
  const [query, setQuery] = useState('')
  const visibleProjects = useMemo(() => projects.filter((project) => project.name.toLowerCase().includes(query.trim().toLowerCase())), [projects, query])

  return (
    <div className="page-content app-page">
      <header className="page-heading">
        <div><div className="eyebrow"><span className="eyebrow-line" /> YOUR WORK</div><h1>Projects</h1><p>Keep your designs together and pick up where you left off.</p></div>
        <button className="primary-button page-primary-button" onClick={onCreate}><span aria-hidden="true">＋</span> New project</button>
      </header>
      <label className="page-search"><span aria-hidden="true">⌕</span><input aria-label="Search projects" placeholder="Search projects" value={query} onChange={(event) => setQuery(event.target.value)} /></label>
      {visibleProjects.length > 0 ? (
        <div className="project-grid">
          {visibleProjects.map((project) => (
            <article className="project-card" key={project.id}>
              <button className="project-preview" onClick={() => onOpen(project)} aria-label={`Preview project ${project.name}`}><span className="project-preview-frame"><i /><i /><i /></span><span className="project-preview-open">Open project ↗</span></button>
              <div className="project-card-details">
                <label className="project-name-label"><span className="sr-only">Rename {project.name}</span><input aria-label={`Rename ${project.name}`} value={project.name} onChange={(event) => onRename(project.id, event.target.value)} /></label>
                <div className="project-card-actions"><span>Updated {new Date(project.updatedAt).toLocaleDateString()}</span><button aria-label={`Open ${project.name}`} onClick={() => onOpen(project)}>Open</button><button className="danger-text-button" aria-label={`Delete ${project.name}`} onClick={() => onDelete(project)}>Delete</button></div>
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
  onCreateComponent: (name: string) => void
  onDeleteComponent: (component: LibraryComponent) => void
  onInsertComponent: (component: LibraryComponent) => void
  onCreateToken: (name: string, value: string) => void
  onUpdateToken?: (id: string, value: string) => void
  onImportW3cTokens?: (tokens: ImportedTokenSet) => void
  onDeleteToken: (token: ColorToken) => void
}

export function LibrariesView({
  components,
  tokens,
  spacingTokens = [],
  radiusTokens = [],
  onCreateComponent,
  onDeleteComponent,
  onInsertComponent,
  onCreateToken,
  onUpdateToken,
  onImportW3cTokens,
  onDeleteToken
}: LibrariesViewProps) {
  const [componentName, setComponentName] = useState('')
  const [tokenName, setTokenName] = useState('')
  const [tokenValue, setTokenValue] = useState('#6f5be8')
  const [importStatus, setImportStatus] = useState<string>('')
  const [selectedCategory, setSelectedCategory] = useState<string>('All')

  const filteredUiKit = useMemo(
    () => selectedCategory === 'All'
      ? BUILTIN_UI_LIBRARY
      : BUILTIN_UI_LIBRARY.filter((item) => item.category === selectedCategory),
    [selectedCategory]
  )

  function createComponent(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const name = componentName.trim()
    if (!name) return
    onCreateComponent(name)
    setComponentName('')
  }

  function createToken(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const name = tokenName.trim()
    if (!name) return
    onCreateToken(name, tokenValue)
    setTokenName('')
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
  const assistant = settings.assistant ?? { enabled: false, endpointUrl: 'http://localhost:11434/v1', model: '' }
  const [copiedMcp, setCopiedMcp] = useState(false)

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
      <header className="page-heading"><div><div className="eyebrow"><span className="eyebrow-line" /> PREFERENCES</div><h1>Settings</h1><p>Choose how this local workspace looks and behaves.</p></div></header>
      <section className="settings-card" aria-label="Workspace preferences">
        <div className="settings-group"><div><h2>Workspace</h2><p>This name appears in the navigation sidebar.</p></div><label className="settings-field"><span>Workspace name</span><input value={settings.workspaceName} aria-label="Workspace name" maxLength={60} onChange={(event) => onChange({ ...settings, workspaceName: event.target.value })} /></label></div>
        <div className="settings-group"><div><h2>Appearance</h2><p>Use a light or dark interface, or follow your system setting.</p></div><label className="settings-field"><span>Color theme</span><select aria-label="Color theme" value={settings.theme} onChange={(event) => onChange({ ...settings, theme: event.target.value as WorkspaceSettings['theme'] })}><option value="system">System</option><option value="light">Light</option><option value="dark">Dark</option></select></label></div>
        <div className="settings-group"><div><h2>Project safety</h2><p>Ask before removing a project and its saved canvas.</p></div><label className="settings-checkbox"><input type="checkbox" checked={settings.confirmDelete} aria-label="Confirm before deleting projects" onChange={(event) => onChange({ ...settings, confirmDelete: event.target.checked })} /><span>Confirm before deleting projects</span></label></div>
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
        <div className="settings-group">
          <div>
            <h2>Assisted design (Optional)</h2>
            <p>Off by default. Connect a local or BYOK OpenAI-compatible endpoint to propose visual edits through the same Diff Review gate. Never required for the core editor.</p>
          </div>
          <div style={{ display: 'grid', gap: 10 }}>
            <label className="settings-checkbox">
              <input
                type="checkbox"
                checked={assistant.enabled}
                aria-label="Enable optional assisted design"
                onChange={(event) => onChange({ ...settings, assistant: { ...assistant, enabled: event.target.checked } })}
              />
              <span>Enable optional assisted design</span>
            </label>
            {assistant.enabled && (
              <>
                <label className="settings-field">
                  <span>Endpoint URL (local or custom)</span>
                  <input
                    aria-label="Assistant endpoint URL"
                    placeholder="http://localhost:11434/v1"
                    value={assistant.endpointUrl}
                    onChange={(event) => onChange({ ...settings, assistant: { ...assistant, endpointUrl: event.target.value } })}
                  />
                </label>
                <label className="settings-field">
                  <span>Model name</span>
                  <input
                    aria-label="Assistant model name"
                    placeholder="qwen2.5-coder:7b"
                    value={assistant.model}
                    onChange={(event) => onChange({ ...settings, assistant: { ...assistant, model: event.target.value } })}
                  />
                </label>
              </>
            )}
          </div>
        </div>
        <div className="settings-local-note"><span className="status-dot" /> Preferences and design documents stay on this device.</div>
      </section>
    </div>
  )
}