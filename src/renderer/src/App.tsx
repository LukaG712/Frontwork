import { useEffect, useState } from 'react'
import CanvasEditor from './CanvasEditor'
import { LibrariesView, ProjectsView, SettingsView } from './WorkspaceViews'
import {
  createWorkspaceId,
  hydrateWorkspaceFromDisk,
  loadColorTokens,
  loadLibraryComponents,
  loadProjects,
  loadRadiusTokens,
  loadSpacingTokens,
  loadWorkspaceSettings,
  saveColorTokens,
  saveLibraryComponents,
  saveProjects,
  saveWorkspaceSettings,
  syncLibrariesToDisk,
  syncWorkspaceToDisk,
  type ColorToken,
  type LibraryComponent,
  type Project
} from './workspace'

type View = 'Home' | 'Canvas' | 'Projects' | 'Libraries' | 'Settings'

const navigation: { label: View; icon: string }[] = [
  { label: 'Home', icon: '⌂' },
  { label: 'Canvas', icon: '▧' },
  { label: 'Projects', icon: '▤' },
  { label: 'Libraries', icon: '◫' }
]


function App() {
  const [activeView, setActiveView] = useState<View>('Home')
  const [projects, setProjects] = useState(loadProjects)
  const [components, setComponents] = useState(loadLibraryComponents)
  const [tokens, setTokens] = useState(loadColorTokens)
  const [spacingTokens, setSpacingTokens] = useState(loadSpacingTokens)
  const [radiusTokens, setRadiusTokens] = useState(loadRadiusTokens)
  const [settings, setSettings] = useState(loadWorkspaceSettings)
  const [activeProjectId, setActiveProjectId] = useState<string | null>(null)
  const [pendingComponent, setPendingComponent] = useState<LibraryComponent | null>(null)
  const activeProject = projects.find((project) => project.id === activeProjectId)

  useEffect(() => {
    let active = true
    void hydrateWorkspaceFromDisk().then((hydrated) => {
      if (!active || !hydrated) return
      setProjects(hydrated.workspace.projects)
      setSettings(hydrated.workspace.settings)
      setComponents(hydrated.libraries.components)
      setTokens(hydrated.libraries.tokens)
      if (hydrated.libraries.spacingTokens) setSpacingTokens(hydrated.libraries.spacingTokens)
      if (hydrated.libraries.radiusTokens) setRadiusTokens(hydrated.libraries.radiusTokens)
    }).catch(() => undefined)
    return () => { active = false }
  }, [])

  useEffect(() => {
    saveWorkspaceSettings(settings)
    syncWorkspaceToDisk(projects, settings)
  }, [settings])

  useEffect(() => {
    const applyTheme = () => {
      const prefersDark = window.matchMedia?.('(prefers-color-scheme: dark)').matches ?? false
      document.documentElement.dataset.theme = settings.theme === 'system' ? (prefersDark ? 'dark' : 'light') : settings.theme
    }
    applyTheme()
    const mediaQuery = window.matchMedia?.('(prefers-color-scheme: dark)')
    mediaQuery?.addEventListener?.('change', applyTheme)
    return () => mediaQuery?.removeEventListener?.('change', applyTheme)
  }, [settings.theme])

  function updateProjects(next: Project[]) {
    setProjects(next)
    saveProjects(next)
    syncWorkspaceToDisk(next, settings)
  }

  function createProject() {
    const now = Date.now()
    const project: Project = { id: createWorkspaceId('project'), name: 'Untitled project', createdAt: now, updatedAt: now }
    updateProjects([project, ...projects])
    setActiveProjectId(project.id)
    setActiveView('Canvas')
  }

  function openProject(project: Project) {
    setActiveProjectId(project.id)
    setPendingComponent(null)
    setActiveView('Canvas')
  }

  function renameProject(id: string, name: string) {
    const now = Date.now()
    updateProjects(projects.map((project) => project.id === id
      ? { ...project, name: name.trim() || project.name, updatedAt: now }
      : project))
  }

  function deleteProject(project: Project) {
    if (settings.confirmDelete && !window.confirm(`Delete “${project.name}” and its saved canvas? This cannot be undone.`)) return
    try {
      window.localStorage.removeItem(`frontwork.project.${project.id}.canvas.v1`)
      window.localStorage.removeItem(`frontwork.project.${project.id}.preview-url.v1`)
    } catch {
      // The project record can still be removed if local storage is unavailable.
    }
    void window.frontwork?.storage?.deleteProject(project.id).catch(() => undefined)
    updateProjects(projects.filter((item) => item.id !== project.id))
    if (activeProjectId === project.id) setActiveProjectId(null)
  }

  function updateComponents(next: LibraryComponent[]) {
    setComponents(next)
    saveLibraryComponents(next)
    syncLibrariesToDisk(next, tokens, spacingTokens, radiusTokens)
  }

  function createComponent(name: string) {
    const component: LibraryComponent = {
      id: createWorkspaceId('component'),
      name,
      type: 'button',
      text: name,
      width: 150,
      height: 44,
      color: '#ffffff',
      background: '#6f5be8',
      borderRadius: 8,
      fontSize: 13,
      fontWeight: '600'
    }
    updateComponents([component, ...components])
  }

  function saveComponent(component: Omit<LibraryComponent, 'id'>) {
    updateComponents([{ ...component, id: createWorkspaceId('component') }, ...components])
    setActiveView('Libraries')
  }

  function updateTokens(next: ColorToken[]) {
    setTokens(next)
    saveColorTokens(next)
    syncLibrariesToDisk(components, next, spacingTokens, radiusTokens)
  }

  function createToken(name: string, value: string) {
    updateTokens([{ id: createWorkspaceId('token'), name, value }, ...tokens])
  }

  function updateTokenValue(id: string, value: string) {
    updateTokens(tokens.map((token) => token.id === id ? { ...token, value } : token))
  }

  function importW3cTokens(imported: { colorTokens: ColorToken[]; spacingTokens: { id: string; name: string; value: number }[]; radiusTokens: { id: string; name: string; value: number }[] }) {
    const nextColors = [...imported.colorTokens, ...tokens]
    const nextSpacing = [...imported.spacingTokens, ...spacingTokens]
    const nextRadius = [...imported.radiusTokens, ...radiusTokens]
    setTokens(nextColors)
    setSpacingTokens(nextSpacing)
    setRadiusTokens(nextRadius)
    saveColorTokens(nextColors)
    syncLibrariesToDisk(components, nextColors, nextSpacing, nextRadius)
  }

  function insertComponent(component: LibraryComponent) {
    setPendingComponent(component)
    setActiveView('Canvas')
  }

  const workspaceInitial = settings.workspaceName.trim().slice(0, 1).toUpperCase() || 'P'

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <button className="brand" onClick={() => setActiveView('Home')} aria-label="Frontwork home">
          <span className="brand-mark">f</span>
          <span className="brand-name">frontwork</span>
        </button>

        <div className="workspace-switcher">
          <span className="workspace-avatar">{workspaceInitial}</span>
          <span className="workspace-name">{settings.workspaceName || 'Personal workspace'}</span>
          <span className="switcher-chevron">⌄</span>
        </div>

        <div className="sidebar-label">WORKSPACE</div>
        <nav className="navigation" aria-label="Main navigation">
          {navigation.map(({ label, icon }) => (
            <button
              className={`nav-item${activeView === label ? ' active' : ''}`}
              key={label}
              onClick={() => setActiveView(label)}
              aria-current={activeView === label ? 'page' : undefined}
            >
              <span className="nav-icon" aria-hidden="true">{icon}</span>
              {label}
            </button>
          ))}
        </nav>

        <div className="sidebar-bottom">
          <button
            className={`nav-item${activeView === 'Settings' ? ' active' : ''}`}
            onClick={() => setActiveView('Settings')}
            aria-current={activeView === 'Settings' ? 'page' : undefined}
          >
            <span className="nav-icon" aria-hidden="true">⚙</span>
            Settings
          </button>
          <div className="local-status">
            <span className="status-dot" />
            <span>Local-first workspace</span>
          </div>
          <div className="platform-label">Desktop · {window.frontwork?.platform ?? 'local'}</div>
        </div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="breadcrumb"><span>{settings.workspaceName || 'Workspace'}</span><span className="breadcrumb-divider">/</span>{activeView}{activeProject && activeView === 'Canvas' && <><span className="breadcrumb-divider">/</span>{activeProject.name}</>}</div>
          <div className="topbar-actions">
            <span className="release-badge">EARLY ACCESS</span>
            <button className="avatar-button" aria-label="Open settings" onClick={() => setActiveView('Settings')}>{workspaceInitial}</button>
          </div>
        </header>

        {activeView === 'Home' ? (
          <HomeView onNavigate={setActiveView} projects={projects} onOpenProject={openProject} />
        ) : activeView === 'Canvas' ? (
          <CanvasEditor
            projectId={activeProject?.id}
            projectTitle={activeProject?.name}
            insertComponent={pendingComponent}
            colorTokens={tokens}
            spacingTokens={spacingTokens}
            radiusTokens={radiusTokens}
            onComponentInserted={() => setPendingComponent(null)}
            onTitleChange={activeProject ? (title) => renameProject(activeProject.id, title) : undefined}
            onSaveComponent={saveComponent}
          />
        ) : activeView === 'Projects' ? (
          <ProjectsView
            projects={projects}
            onCreate={createProject}
            onOpen={openProject}
            onRename={renameProject}
            onDelete={deleteProject}
          />
        ) : activeView === 'Libraries' ? (
          <LibrariesView
            components={components}
            tokens={tokens}
            spacingTokens={spacingTokens}
            radiusTokens={radiusTokens}
            onCreateComponent={createComponent}
            onDeleteComponent={(component) => updateComponents(components.filter((item) => item.id !== component.id))}
            onInsertComponent={insertComponent}
            onCreateToken={createToken}
            onUpdateToken={updateTokenValue}
            onImportW3cTokens={importW3cTokens}
            onDeleteToken={(token) => updateTokens(tokens.filter((item) => item.id !== token.id))}
          />
        ) : (
          <SettingsView settings={settings} onChange={setSettings} />
        )}
      </main>
    </div>
  )
}

function HomeView({ onNavigate, projects, onOpenProject }: { onNavigate: (view: View) => void; projects: Project[]; onOpenProject: (project: Project) => void }) {
  return (
    <div className="page-content home-content">
      <section className="welcome-card">
        <div className="welcome-copy">
          <div className="eyebrow"><span className="eyebrow-line" /> YOUR CREATIVE WORKSPACE</div>
          <h1>Good ideas deserve<br />a space to take shape.</h1>
          <p>Design, explore, and build thoughtful interfaces — all in one place.</p>
          <button className="primary-button" onClick={() => onNavigate('Canvas')}>
            <span aria-hidden="true">＋</span> Start with a canvas <span className="button-arrow" aria-hidden="true">↗</span>
          </button>
        </div>
        <div className="welcome-art" aria-hidden="true">
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <div className="art-card art-card-back"><span /><span /><span /></div>
          <div className="art-card art-card-front"><div className="art-card-top"><i /><i /><i /></div><div className="art-card-shape" /><div className="art-card-lines"><i /><i /></div></div>
          <div className="art-sparkle sparkle-one">✳</div>
          <div className="art-sparkle sparkle-two">✦</div>
        </div>
      </section>

      <section className="section-block">
        <div className="section-heading">
          <div>
            <div className="eyebrow muted-eyebrow">A PLACE TO BEGIN</div>
            <h2>Make something new</h2>
          </div>
          <span className="section-note">Choose a starting point</span>
        </div>
        <div className="start-grid">
          <button className="start-card" onClick={() => onNavigate('Canvas')}>
            <span className="start-icon canvas-icon">▧</span>
            <span className="start-card-copy"><strong>Blank canvas</strong><small>Explore an idea from scratch</small></span>
            <span className="card-arrow">↗</span>
          </button>
          <button className="start-card" onClick={() => onNavigate('Projects')}>
            <span className="start-icon project-icon">▤</span>
            <span className="start-card-copy"><strong>Web project</strong><small>Bring a real project into your space</small></span>
            <span className="card-arrow">↗</span>
          </button>
          <button className="start-card" onClick={() => onNavigate('Libraries')}>
            <span className="start-icon library-icon">◫</span>
            <span className="start-card-copy"><strong>UI library</strong><small>Collect patterns you want to reuse</small></span>
            <span className="card-arrow">↗</span>
          </button>
        </div>
      </section>

      <section className="recent-section">
        <div className="section-heading recent-heading">
          <div>
            <div className="eyebrow muted-eyebrow">PICK UP WHERE YOU LEFT OFF</div>
            <h2>Recent work</h2>
          </div>
        </div>
        {projects.length ? (
          <div className="recent-project-grid">
            {projects.slice(0, 3).map((project) => <button className="recent-project-card" key={project.id} onClick={() => onOpenProject(project)}>
              <span className="recent-project-thumb" aria-hidden="true">▤</span><span><strong>{project.name}</strong><small>Updated {new Date(project.updatedAt).toLocaleDateString()}</small></span><span className="card-arrow" aria-hidden="true">↗</span>
            </button>)}
            <button className="text-button recent-all-button" onClick={() => onNavigate('Projects')}>All projects <span aria-hidden="true">→</span></button>
          </div>
        ) : (
          <div className="empty-recent">
            <div className="empty-stack"><span /><span /><span /></div>
            <div><strong>Your next project starts here</strong><p>Create a project or canvas to see it here.</p></div>
            <button className="text-button" onClick={() => onNavigate('Projects')}>Create a project <span aria-hidden="true">→</span></button>
          </div>
        )}
      </section>
    </div>
  )
}

export default App