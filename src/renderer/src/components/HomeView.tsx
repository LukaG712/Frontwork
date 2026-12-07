import type { SidebarView } from './DashboardSidebar'
import { StudioComposer } from './StudioComposer'
import mascotLeap from '../assets/mascot-leap.png'
import mascotSleep from '../assets/mascot-sleep.png'
import type { Project } from '../workspace'

type HomeViewProps = {
  onNavigate: (view: SidebarView) => void
  projects: Project[]
  onOpenProject: (project: Project) => void
  onStartAi: (prompt?: string, useAstryx?: boolean) => void
  providerLabel: string
  modelLabel: string
  activeAstryxName: string
  useAstryx: boolean
  onToggleUseAstryx: () => void
}

export function HomeView({
  onNavigate,
  projects,
  onOpenProject,
  onStartAi,
  providerLabel,
  modelLabel,
  activeAstryxName,
  useAstryx,
  onToggleUseAstryx
}: HomeViewProps) {
  return (
    <div className="page-content home-content">
      <section className="welcome-card studio-launchpad">
        <div className="welcome-copy">
          <div className="launchpad-hero-row">
            <div>
              <div className="eyebrow"><span className="eyebrow-line" /> FRONTWORK STUDIO · LOCAL-FIRST</div>
              <h1>Design, preview, and ship<br />interfaces at full speed.</h1>
              <p>Visual canvas, Meta Astryx components, live code inspection, and multi-agent AI cursors — in one obsidian workspace.</p>
            </div>
            <img src={mascotLeap} alt="Frontwork tiger mascot" className="launchpad-mascot-img" />
          </div>
          <StudioComposer
            providerLabel={providerLabel}
            modelLabel={modelLabel}
            activeAstryxName={activeAstryxName}
            useAstryx={useAstryx}
            onToggleUseAstryx={onToggleUseAstryx}
            onSubmitPrompt={(promptText, astryxFlag) => onStartAi(promptText, astryxFlag)}
            onOpenSettings={() => onNavigate('Settings')}
          />
          <div className="launchpad-actions">
            <button className="primary-button" onClick={() => onNavigate('Canvas')}>
              <span aria-hidden="true">＋</span> Start with a canvas <span className="button-arrow" aria-hidden="true">↗</span>
            </button>
            <button className="secondary-button" style={{ marginTop: 0 }} onClick={() => onNavigate('Libraries')}>
              Browse Astryx &amp; Templates
            </button>
          </div>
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
            <span className="start-card-copy"><strong>UI library</strong><small>Astryx themes, templates &amp; tokens</small></span>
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
            <img src={mascotSleep} alt="Sleeping Frontwork tiger mascot" className="empty-mascot-img" />
            <div><strong>Your next project starts here</strong><p>Create a project or canvas to wake up your workspace.</p></div>
            <button className="text-button" onClick={() => onNavigate('Projects')}>Create a project <span aria-hidden="true">→</span></button>
          </div>
        )}
      </section>
    </div>
  )
}