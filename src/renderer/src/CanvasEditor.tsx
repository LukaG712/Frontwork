import { useEffect, useRef, useState, type FormEvent, type PointerEvent as ReactPointerEvent } from 'react'
import type { DevelopmentProject, DevelopmentServerStatus } from '../../shared/developmentServer'
import type { ColorToken, LibraryComponent } from './workspace'

type CanvasFrame = {
  id: string
  name: string
  x: number
  y: number
  width: number
  height: number
  background: string
}

type CanvasElement = {
  id: string
  frameId: string
  type: 'text' | 'rectangle' | 'button'
  name: string
  x: number
  y: number
  width: number
  height: number
  text: string
  color: string
  background: string
}

type CanvasDocument = {
  title: string
  frames: CanvasFrame[]
  elements: CanvasElement[]
}

type Selection = { type: 'frame' | 'element'; id: string }
type DragState = Selection & { pointerX: number; pointerY: number; originX: number; originY: number }
type PreviewViewport = 'desktop' | 'tablet' | 'mobile'
type PreviewSource = 'design' | 'website'

const storageKey = 'frontwork.canvas.v1'
const defaultDevelopmentCommand = 'npm run dev'

function loadDevelopmentCommand(key: string) {
  try {
    return window.localStorage.getItem(key) ?? defaultDevelopmentCommand
  } catch {
    return defaultDevelopmentCommand
  }
}

function getLocalWebsitePreviewUrl(value: string): string | null {
  try {
    const url = new URL(value.trim())
    const isLoopbackHost = ['localhost', '127.0.0.1', '::1', '[::1]'].includes(url.hostname)
    if ((url.protocol !== 'http:' && url.protocol !== 'https:') || !isLoopbackHost || url.username || url.password) return null
    if (url.origin === window.location.origin) return null
    return url.href
  } catch {
    return null
  }
}

function loadWebsitePreviewUrl(key: string) {
  try {
    const saved = window.localStorage.getItem(key)
    return saved ? getLocalWebsitePreviewUrl(saved) ?? '' : ''
  } catch {
    return ''
  }
}

function createId(prefix: string) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
}

function createDefaultDocument(): CanvasDocument {
  return {
    title: 'Untitled design',
    frames: [{ id: 'frame-start', name: 'Desktop', x: 180, y: 120, width: 760, height: 540, background: '#ffffff' }],
    elements: []
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function isFrame(value: unknown): value is CanvasFrame {
  return isRecord(value) && typeof value.id === 'string' && typeof value.name === 'string' &&
    typeof value.x === 'number' && typeof value.y === 'number' && typeof value.width === 'number' &&
    typeof value.height === 'number' && typeof value.background === 'string'
}

function isCanvasElement(value: unknown): value is CanvasElement {
  return isRecord(value) && typeof value.id === 'string' && typeof value.frameId === 'string' &&
    (value.type === 'text' || value.type === 'rectangle' || value.type === 'button') &&
    typeof value.name === 'string' && typeof value.x === 'number' && typeof value.y === 'number' &&
    typeof value.width === 'number' && typeof value.height === 'number' && typeof value.text === 'string' &&
    typeof value.color === 'string' && typeof value.background === 'string'
}

function loadDocument(key: string, title?: string): CanvasDocument {
  try {
    const saved: unknown = JSON.parse(window.localStorage.getItem(key) ?? 'null')
    if (!isRecord(saved) || typeof saved.title !== 'string' || !Array.isArray(saved.frames) || !Array.isArray(saved.elements)) {
      return { ...createDefaultDocument(), title: title ?? 'Untitled design' }
    }

    const frames = saved.frames.filter(isFrame)
    if (frames.length === 0) return { ...createDefaultDocument(), title: title ?? 'Untitled design' }
    const frameIds = new Set(frames.map((frame) => frame.id))

    return {
      title: title ?? saved.title,
      frames,
      elements: saved.elements.filter(isCanvasElement).filter((element) => frameIds.has(element.frameId))
    }
  } catch {
    return { ...createDefaultDocument(), title: title ?? 'Untitled design' }
  }
}

type CanvasEditorProps = {
  projectId?: string
  projectTitle?: string
  insertComponent?: LibraryComponent | null
  colorTokens?: ColorToken[]
  onComponentInserted?: () => void
  onTitleChange?: (title: string) => void
  onSaveComponent?: (component: Omit<LibraryComponent, 'id'>) => void
}

function CanvasEditor({ projectId, projectTitle, insertComponent, colorTokens, onComponentInserted, onTitleChange, onSaveComponent }: CanvasEditorProps = {}) {
  const documentStorageKey = projectId ? `frontwork.project.${projectId}.canvas.v1` : storageKey
  const websitePreviewStorageKey = projectId ? `frontwork.project.${projectId}.preview-url.v1` : 'frontwork.preview.url.v1'
  const developmentCommandStorageKey = projectId ? `frontwork.project.${projectId}.development-command.v1` : 'frontwork.development-command.v1'
  const [canvas, setCanvas] = useState(() => {
    const document = loadDocument(documentStorageKey, projectTitle)
    return {
      document,
      selection: document.frames[0] ? { type: 'frame', id: document.frames[0].id } as Selection : null
    }
  })
  const [zoom, setZoom] = useState(0.8)
  const [drag, setDrag] = useState<DragState | null>(null)
  const [previewMode, setPreviewMode] = useState(false)
  const [previewSource, setPreviewSource] = useState<PreviewSource>('design')
  const [previewViewport, setPreviewViewport] = useState<PreviewViewport>('desktop')
  const [websitePreviewUrl, setWebsitePreviewUrl] = useState(() => loadWebsitePreviewUrl(websitePreviewStorageKey))
  const [websitePreviewInput, setWebsitePreviewInput] = useState(websitePreviewUrl)
  const [websitePreviewError, setWebsitePreviewError] = useState('')
  const [websitePreviewReload, setWebsitePreviewReload] = useState(0)
  const [developmentServerCommand, setDevelopmentServerCommand] = useState(() => loadDevelopmentCommand(developmentCommandStorageKey))
  const [developmentProject, setDevelopmentProject] = useState<DevelopmentProject | null>(null)
  const [developmentServerStatus, setDevelopmentServerStatus] = useState<DevelopmentServerStatus>({ state: 'idle', message: '' })
  const [choosingProject, setChoosingProject] = useState(false)
  const [startingServer, setStartingServer] = useState(false)
  const [saveStatus, setSaveStatus] = useState<'saving' | 'saved' | 'error'>('saved')
  const { document, selection } = canvas
  const { frames, elements } = document
  const documentRef = useRef(document)
  documentRef.current = document
  const selectedFrame = selection?.type === 'frame'
    ? frames.find((frame) => frame.id === selection.id)
    : frames.find((frame) => frame.id === elements.find((element) => element.id === selection?.id)?.frameId)
  const selectedElement = selection?.type === 'element' ? elements.find((element) => element.id === selection.id) : undefined
  const previewFrame = selectedFrame ?? frames[0]
  const previewWidth = previewViewport === 'mobile' ? 390 : previewViewport === 'tablet' ? 768 : previewFrame?.width ?? 1024
  const surfaceWidth = Math.max(1400, ...frames.map((frame) => frame.x + frame.width + 160))
  const surfaceHeight = Math.max(1000, ...frames.map((frame) => frame.y + frame.height + 160))

  useEffect(() => {
    const bridge = window.frontwork
    if (!bridge) return
    let mounted = true
    const receiveStatus = (status: DevelopmentServerStatus) => {
      if (!mounted) return
      setDevelopmentServerStatus(status)
      if (status.url) {
        const url = getLocalWebsitePreviewUrl(status.url)
        if (url) {
          setWebsitePreviewUrl(url)
          setWebsitePreviewInput(url)
          setWebsitePreviewError('')
          try {
            window.localStorage.setItem(websitePreviewStorageKey, url)
          } catch {
            // The preview remains available for this session if local storage is unavailable.
          }
        }
      }
    }
    const unsubscribe = bridge.onDevelopmentServerStatus(receiveStatus)
    void bridge.getDevelopmentServerStatus().then(receiveStatus).catch(() => undefined)
    return () => {
      mounted = false
      unsubscribe()
    }
  }, [websitePreviewStorageKey])

  useEffect(() => {
    setSaveStatus('saving')
    const timeout = window.setTimeout(() => {
      try {
        window.localStorage.setItem(documentStorageKey, JSON.stringify(document))
        setSaveStatus('saved')
      } catch {
        setSaveStatus('error')
      }
    }, 350)

    return () => window.clearTimeout(timeout)
  }, [document, documentStorageKey])

  useEffect(() => () => {
    try {
      window.localStorage.setItem(documentStorageKey, JSON.stringify(documentRef.current))
    } catch {
      // Local storage may be unavailable or full.
    }
  }, [documentStorageKey])

  function updateDocument(updater: (current: CanvasDocument) => CanvasDocument) {
    setCanvas((current) => ({ ...current, document: updater(current.document) }))
  }

  function select(selection: Selection) {
    setCanvas((current) => ({ ...current, selection }))
  }

  function addFrame() {
    const x = Math.max(80, ...frames.map((frame) => frame.x + frame.width + 120))
    const frame: CanvasFrame = {
      id: createId('frame'),
      name: `Frame ${frames.length + 1}`,
      x,
      y: 120,
      width: 760,
      height: 540,
      background: '#ffffff'
    }
    updateDocument((current) => ({ ...current, frames: [...current.frames, frame] }))
    select({ type: 'frame', id: frame.id })
  }

  function addElement(type: CanvasElement['type']) {
    const frame = selectedFrame ?? frames[0]
    if (!frame) return
    const count = elements.filter((element) => element.frameId === frame.id).length
    const names = { text: 'Text', rectangle: 'Rectangle', button: 'Button' }
    const element: CanvasElement = {
      id: createId(type),
      frameId: frame.id,
      type,
      name: `${names[type]} ${count + 1}`,
      x: 64 + count * 24,
      y: 64 + count * 24,
      width: type === 'text' ? 220 : type === 'button' ? 150 : 180,
      height: type === 'text' ? 48 : type === 'button' ? 44 : 120,
      text: type === 'text' ? 'Add your text' : type === 'button' ? 'Button' : '',
      color: type === 'button' ? '#ffffff' : '#292735',
      background: type === 'button' ? '#6f5be8' : type === 'rectangle' ? '#eeeaff' : 'transparent'
    }
    updateDocument((current) => ({ ...current, elements: [...current.elements, element] }))
    select({ type: 'element', id: element.id })
  }

  useEffect(() => {
    if (!insertComponent) return
    const frame = selectedFrame ?? frames[0]
    if (!frame) return
    const count = elements.filter((element) => element.frameId === frame.id).length
    const element: CanvasElement = {
      ...insertComponent,
      id: createId(insertComponent.type),
      frameId: frame.id,
      name: insertComponent.name,
      x: 64 + count * 24,
      y: 64 + count * 24
    }
    updateDocument((current) => ({ ...current, elements: [...current.elements, element] }))
    select({ type: 'element', id: element.id })
    onComponentInserted?.()
  }, [insertComponent])

  function deleteSelection() {
    if (!selection) return
    if (selection.type === 'element') {
      updateDocument((current) => ({ ...current, elements: current.elements.filter((element) => element.id !== selection.id) }))
      setCanvas((current) => ({ ...current, selection: selectedFrame ? { type: 'frame', id: selectedFrame.id } : null }))
      return
    }
    if (frames.length <= 1) return

    const remainingFrame = frames.find((frame) => frame.id !== selection.id)
    updateDocument((current) => ({
      ...current,
      frames: current.frames.filter((frame) => frame.id !== selection.id),
      elements: current.elements.filter((element) => element.frameId !== selection.id)
    }))
    setCanvas((current) => ({ ...current, selection: remainingFrame ? { type: 'frame', id: remainingFrame.id } : null }))
  }

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      const target = event.target
      if (target instanceof HTMLElement && (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName))) return
      if (event.key === 'Delete' || event.key === 'Backspace') {
        event.preventDefault()
        deleteSelection()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  })

  function startDrag(event: ReactPointerEvent<HTMLElement>, target: Selection, x: number, y: number) {
    if (event.button !== 0) return
    event.preventDefault()
    event.stopPropagation()
    event.currentTarget.setPointerCapture(event.pointerId)
    select(target)
    setDrag({ ...target, pointerX: event.clientX, pointerY: event.clientY, originX: x, originY: y })
  }

  function moveDrag(event: ReactPointerEvent<HTMLDivElement>) {
    if (!drag) return
    const x = Math.max(0, Math.round(drag.originX + (event.clientX - drag.pointerX) / zoom))
    const y = Math.max(0, Math.round(drag.originY + (event.clientY - drag.pointerY) / zoom))
    if (drag.type === 'frame') {
      updateDocument((current) => ({
        ...current,
        frames: current.frames.map((frame) => frame.id === drag.id ? { ...frame, x, y } : frame)
      }))
    } else {
      updateDocument((current) => ({
        ...current,
        elements: current.elements.map((element) => element.id === drag.id ? { ...element, x, y } : element)
      }))
    }
  }

  function updateFrame(id: string, changes: Partial<CanvasFrame>) {
    updateDocument((current) => ({
      ...current,
      frames: current.frames.map((frame) => frame.id === id ? { ...frame, ...changes } : frame)
    }))
  }

  function updateElement(id: string, changes: Partial<CanvasElement>) {
    updateDocument((current) => ({
      ...current,
      elements: current.elements.map((element) => element.id === id ? { ...element, ...changes } : element)
    }))
  }

  function updateDimension(value: string, update: (value: number) => void) {
    const dimension = Number(value)
    if (Number.isFinite(dimension) && dimension > 0) update(Math.round(dimension))
  }

  function loadWebsitePreview(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const url = getLocalWebsitePreviewUrl(websitePreviewInput)
    if (!url) {
      setWebsitePreviewError('Use an HTTP(S) address on localhost, 127.0.0.1, or ::1 that is different from Frontwork.')
      return
    }
    setWebsitePreviewUrl(url)
    setWebsitePreviewInput(url)
    setWebsitePreviewError('')
    setWebsitePreviewReload(0)
    try {
      window.localStorage.setItem(websitePreviewStorageKey, url)
    } catch {
      // The preview remains available for this session if local storage is unavailable.
    }
  }

  async function chooseDevelopmentProject() {
    setChoosingProject(true)
    try {
      const project = await window.frontwork.selectDevelopmentProject()
      if (project) {
        setDevelopmentProject(project)
        if (project.hasDevScript && !developmentServerCommand.trim()) updateDevelopmentServerCommand(defaultDevelopmentCommand)
        if (!project.hasDevScript && developmentServerCommand === defaultDevelopmentCommand) updateDevelopmentServerCommand('')
        if (project.error) setDevelopmentServerStatus({ state: 'error', message: project.error })
        else setDevelopmentServerStatus({ state: 'idle', message: '' })
      }
    } catch (error) {
      setDevelopmentServerStatus({ state: 'error', message: error instanceof Error ? error.message : 'Could not open the project folder picker.' })
    } finally {
      setChoosingProject(false)
    }
  }

  function updateDevelopmentServerCommand(command: string) {
    setDevelopmentServerCommand(command)
    try {
      window.localStorage.setItem(developmentCommandStorageKey, command)
    } catch {
      // Keep the command available for this session if local storage is unavailable.
    }
  }

  async function startDevelopmentServer() {
    const command = developmentServerCommand.trim()
    if (!developmentProject || !command) return
    if (!window.confirm(`Run “${command}” in “${developmentProject.name}”? This command is executed by your system shell with your user permissions. Only run commands from projects you trust.`)) return
    setStartingServer(true)
    setDevelopmentServerStatus({ state: 'starting', message: `Starting ${command} in ${developmentProject.name}…` })
    try {
      const result = await window.frontwork.startDevelopmentServer(command)
      if (!result.ok) setDevelopmentServerStatus({ state: 'error', message: result.message })
    } catch (error) {
      setDevelopmentServerStatus({ state: 'error', message: error instanceof Error ? error.message : 'Could not start the development server.' })
    } finally {
      setStartingServer(false)
    }
  }

  async function stopDevelopmentServer() {
    try {
      const result = await window.frontwork.stopDevelopmentServer()
      setDevelopmentServerStatus({ state: result.ok ? 'stopped' : 'error', message: result.message })
    } catch (error) {
      setDevelopmentServerStatus({ state: 'error', message: error instanceof Error ? error.message : 'Could not stop the development server.' })
    }
  }

  return (
    <section className="canvas-editor" aria-label="Canvas editor">
      <header className="canvas-toolbar">
        <div className="canvas-title-group">
          <input
            className="canvas-title-input"
            aria-label="Design name"
            value={document.title}
            onChange={(event) => {
              const title = event.target.value
              updateDocument((current) => ({ ...current, title }))
              onTitleChange?.(title)
            }}
          />
          <span className={`canvas-save-status${saveStatus === 'error' ? ' save-error' : ''}`}>
            <span className="status-dot" />
            {saveStatus === 'saving' ? 'Saving…' : saveStatus === 'error' ? 'Save failed' : 'Saved locally'}
          </span>
        </div>
        <div className="canvas-tools" aria-label="Add to canvas">
          <button className="canvas-action-button" onClick={addFrame} title="Add frame"><span>▣</span> Frame</button>
          <button className="canvas-action-button" onClick={() => addElement('text')} title="Add text"><span>T</span> Text</button>
          <button className="canvas-action-button" onClick={() => addElement('rectangle')} title="Add rectangle"><span>□</span> Shape</button>
          <button className="canvas-action-button" onClick={() => addElement('button')} title="Add button"><span>▰</span> Button</button>
        </div>
        <button
          className="canvas-action-button preview-mode-button"
          aria-label={previewMode ? 'Edit design' : 'Preview design'}
          aria-pressed={previewMode}
          onClick={() => setPreviewMode((current) => !current)}
        >
          <span aria-hidden="true">{previewMode ? '▧' : '▶'}</span>{previewMode ? 'Edit design' : 'Preview'}
        </button>
        <div className="canvas-zoom-controls" aria-label="Canvas zoom controls">
          <button aria-label="Zoom out" onClick={() => setZoom((current) => Math.max(0.4, Math.round((current - 0.1) * 10) / 10))}>−</button>
          <span>{Math.round(zoom * 100)}%</span>
          <button aria-label="Zoom in" onClick={() => setZoom((current) => Math.min(1.4, Math.round((current + 0.1) * 10) / 10))}>＋</button>
        </div>
      </header>

      <div className="canvas-workspace-grid">
        <aside className="canvas-panel canvas-layers-panel" aria-label="Layers">
          <div className="canvas-panel-heading"><span>Layers</span><button aria-label="Add frame" onClick={addFrame}>＋</button></div>
          <div className="canvas-layer-list">
            {frames.map((frame) => (
              <div className="canvas-layer-group" key={frame.id}>
                <button
                  className={`canvas-layer-row frame-layer${selection?.type === 'frame' && selection.id === frame.id ? ' selected' : ''}`}
                  onClick={() => select({ type: 'frame', id: frame.id })}
                >
                  <span aria-hidden="true">▱</span><span>{frame.name}</span>
                </button>
                {elements.filter((element) => element.frameId === frame.id).map((element) => (
                  <button
                    className={`canvas-layer-row element-layer${selection?.type === 'element' && selection.id === element.id ? ' selected' : ''}`}
                    key={element.id}
                    onClick={() => select({ type: 'element', id: element.id })}
                  >
                    <span aria-hidden="true">{element.type === 'text' ? 'T' : element.type === 'button' ? '▰' : '□'}</span>
                    <span>{element.name}</span>
                  </button>
                ))}
              </div>
            ))}
          </div>
        </aside>

        <div className="canvas-viewport">
          {previewMode ? (
            <section className={`preview-workspace${previewSource === 'website' ? ' website-preview-workspace' : ''}`} aria-label={previewSource === 'design' ? 'Live design preview' : 'Local website preview'}>
              <div className="preview-controls">
                <div className="preview-source-buttons" role="toolbar" aria-label="Preview source">
                  <button aria-pressed={previewSource === 'design'} onClick={() => setPreviewSource('design')}>Design</button>
                  <button aria-label="Website preview" aria-pressed={previewSource === 'website'} onClick={() => setPreviewSource('website')}>Website</button>
                </div>
                {previewSource === 'design' ? <>
                  <label className="preview-page-picker">
                    <span>Page</span>
                    <select aria-label="Preview page" value={previewFrame?.id ?? ''} onChange={(event) => select({ type: 'frame', id: event.target.value })}>
                      {frames.map((frame) => <option value={frame.id} key={frame.id}>{frame.name}</option>)}
                    </select>
                  </label>
                  <div className="preview-viewport-buttons" role="toolbar" aria-label="Preview viewport size">
                    {(['desktop', 'tablet', 'mobile'] as const).map((viewport) => (
                      <button
                        key={viewport}
                        aria-label={`${viewport[0].toUpperCase()}${viewport.slice(1)} viewport`}
                        aria-pressed={previewViewport === viewport}
                        onClick={() => setPreviewViewport(viewport)}
                      >
                        {viewport[0].toUpperCase()}{viewport.slice(1)}
                      </button>
                    ))}
                  </div>
                  <span className="preview-dimensions">{previewWidth} × {previewFrame?.height ?? 540} px</span>
                </> : <div className="website-preview-controls">
                  <div className="development-server-controls">
                    <button type="button" onClick={chooseDevelopmentProject} disabled={choosingProject || developmentServerStatus.state === 'starting' || developmentServerStatus.state === 'running'}>
                      {choosingProject ? 'Opening…' : developmentProject ? 'Change project' : 'Choose project folder'}
                    </button>
                    {developmentProject && <span className="development-project-name" title={developmentProject.name}>{developmentProject.name}</span>}
                  </div>
                  <div className="development-command-controls">
                    <label className="sr-only" htmlFor="development-server-command">Development server command</label>
                    <input
                      id="development-server-command"
                      aria-label="Development server command"
                      value={developmentServerCommand}
                      onChange={(event) => updateDevelopmentServerCommand(event.target.value)}
                      placeholder={developmentProject?.hasDevScript ? 'npm run dev' : 'Enter a command'}
                      disabled={startingServer || developmentServerStatus.state === 'starting' || developmentServerStatus.state === 'running'}
                    />
                    {developmentServerStatus.state === 'starting' || developmentServerStatus.state === 'running'
                      ? <button type="button" onClick={stopDevelopmentServer}>Stop server</button>
                      : developmentProject && <button type="button" onClick={startDevelopmentServer} disabled={startingServer || !developmentServerCommand.trim()}>Start server</button>}
                  </div>
                  <form className="website-preview-form" onSubmit={loadWebsitePreview}>
                    <label>
                      <span className="sr-only">Local website URL</span>
                      <input
                        aria-label="Local website URL"
                        type="url"
                        placeholder="http://localhost:5173"
                        value={websitePreviewInput}
                        onChange={(event) => setWebsitePreviewInput(event.target.value)}
                      />
                    </label>
                    <button type="submit" disabled={!websitePreviewInput.trim()}>Load website</button>
                    {websitePreviewUrl && <button type="button" onClick={() => setWebsitePreviewReload((current) => current + 1)}>Refresh</button>}
                  </form>
                  {developmentServerStatus.message && <span className={`development-server-status${developmentServerStatus.state === 'error' ? ' is-error' : ''}`} role={developmentServerStatus.state === 'error' ? 'alert' : 'status'}>{developmentServerStatus.message}</span>}
                </div>}
              </div>
              {previewSource === 'design' ? <div className="preview-viewport">
                  {previewFrame && <article
                    className="preview-page"
                    aria-label={`Live preview page: ${previewFrame.name}`}
                    style={{ width: previewWidth, height: previewFrame.height, backgroundColor: previewFrame.background }}
                  >
                    {elements.filter((element) => element.frameId === previewFrame.id).map((element) => {
                      const layerStyle = {
                        left: element.x,
                        top: element.y,
                        width: element.width,
                        height: element.height,
                        color: element.color,
                        backgroundColor: element.type === 'text' ? 'transparent' : element.background
                      }
                      if (element.type === 'button') {
                        return <button type="button" className="preview-layer preview-button" key={element.id} style={layerStyle}>{element.text}</button>
                      }
                      return <div
                        className={`preview-layer preview-${element.type}`}
                        key={element.id}
                        style={layerStyle}
                        aria-hidden={element.type === 'rectangle'}
                      >
                        {element.type === 'text' ? element.text : null}
                      </div>
                    })}
                  </article>}
                </div> : <div className="website-preview-content">
                  {websitePreviewError && <p className="website-preview-error" role="alert">{websitePreviewError}</p>}
                  {websitePreviewUrl ? <iframe
                    key={`${websitePreviewUrl}-${websitePreviewReload}`}
                    className="website-preview-frame"
                    title="Local website live preview"
                    src={websitePreviewUrl}
                    sandbox="allow-forms allow-scripts allow-same-origin"
                    referrerPolicy="no-referrer"
                  /> : <div className="website-preview-empty">
                    <h2>Preview a local website</h2>
                    <p>Start your development server, then enter its localhost address above.</p>
                  </div>}
                </div>}
            </section>
          ) : (
            <div className="canvas-world-shell" style={{ width: surfaceWidth * zoom, height: surfaceHeight * zoom }}>
              <div
                className="canvas-world"
                style={{ width: surfaceWidth, height: surfaceHeight, transform: `scale(${zoom})` }}
                onPointerMove={moveDrag}
                onPointerUp={() => setDrag(null)}
                onPointerCancel={() => setDrag(null)}
              >
                {frames.map((frame) => (
                  <article
                    className={`canvas-frame${selection?.type === 'frame' && selection.id === frame.id ? ' selected' : ''}`}
                    key={frame.id}
                    style={{ left: frame.x, top: frame.y, width: frame.width, height: frame.height, backgroundColor: frame.background }}
                    aria-label={`${frame.name} frame`}
                  >
                    <header
                      className="canvas-frame-header"
                      onPointerDown={(event) => startDrag(event, { type: 'frame', id: frame.id }, frame.x, frame.y)}
                    >
                      <span>{frame.name}</span><small>{frame.width} × {frame.height}</small>
                    </header>
                    <div className="canvas-frame-content" onPointerDown={() => select({ type: 'frame', id: frame.id })}>
                      {elements.filter((element) => element.frameId === frame.id).map((element) => (
                        <div
                          className={`canvas-object object-${element.type}${selection?.type === 'element' && selection.id === element.id ? ' is-selected' : ''}`}
                          key={element.id}
                          style={{
                            left: element.x,
                            top: element.y,
                            width: element.width,
                            height: element.height,
                            color: element.color,
                            backgroundColor: element.background
                          }}
                          role="button"
                          tabIndex={0}
                          aria-label={`${element.name}, select and drag`}
                          onPointerDown={(event) => startDrag(event, { type: 'element', id: element.id }, element.x, element.y)}
                          onKeyDown={(event) => {
                            if (event.key === 'Enter' || event.key === ' ') select({ type: 'element', id: element.id })
                          }}
                        >
                          {element.type === 'rectangle' ? null : element.text}
                        </div>
                      ))}
                    </div>
                  </article>
                ))}
              </div>
            </div>
          )}
        </div>

        <aside className="canvas-panel canvas-inspector-panel" aria-label="Properties">
          <div className="canvas-panel-heading"><span>Properties</span></div>
          {selectedElement ? (
            <div className="canvas-inspector-fields">
              <div className="canvas-selection-label"><span className="canvas-property-icon">{selectedElement.type === 'text' ? 'T' : selectedElement.type === 'button' ? '▰' : '□'}</span>{selectedElement.name}</div>
              {selectedElement.type !== 'rectangle' && (
                <label className="canvas-field canvas-field-stack">
                  <span>Text</span>
                  <textarea value={selectedElement.text} onChange={(event) => updateElement(selectedElement.id, { text: event.target.value })} rows={3} />
                </label>
              )}
              {colorTokens && colorTokens.length > 0 && <label className="canvas-field">
                <span>{selectedElement.type === 'text' ? 'Apply color token to text' : 'Apply color token to fill'}</span>
                <select aria-label={selectedElement.type === 'text' ? 'Apply color token to text' : 'Apply color token to fill'} value="" onChange={(event) => {
                  const token = colorTokens.find((item) => item.id === event.target.value)
                  if (token) updateElement(selectedElement.id, selectedElement.type === 'text' ? { color: token.value } : { background: token.value })
                }}>
                  <option value="">Choose a token</option>
                  {colorTokens.map((token) => <option value={token.id} key={token.id}>{token.name}</option>)}
                </select>
              </label>}
              <div className="canvas-field-grid">
                <label className="canvas-field"><span>Width</span><input type="number" min="1" value={selectedElement.width} onChange={(event) => updateDimension(event.target.value, (width) => updateElement(selectedElement.id, { width }))} /></label>
                <label className="canvas-field"><span>Height</span><input type="number" min="1" value={selectedElement.height} onChange={(event) => updateDimension(event.target.value, (height) => updateElement(selectedElement.id, { height }))} /></label>
              </div>
              <label className="canvas-field canvas-color-field"><span>Text color</span><input type="color" value={selectedElement.color} onChange={(event) => updateElement(selectedElement.id, { color: event.target.value })} /></label>
              {selectedElement.type !== 'text' && (
                <label className="canvas-field canvas-color-field"><span>Fill</span><input type="color" value={selectedElement.background} onChange={(event) => updateElement(selectedElement.id, { background: event.target.value })} /></label>
              )}
              <button className="canvas-delete-button" onClick={deleteSelection}>Delete layer <span aria-hidden="true">⌫</span></button>
              {onSaveComponent && <button className="canvas-save-component" onClick={() => onSaveComponent({
                name: selectedElement.name,
                type: selectedElement.type,
                text: selectedElement.text,
                width: selectedElement.width,
                height: selectedElement.height,
                color: selectedElement.color,
                background: selectedElement.background
              })}>Save as library component</button>}
            </div>
          ) : selectedFrame ? (
            <div className="canvas-inspector-fields">
              <div className="canvas-selection-label"><span className="canvas-property-icon">▱</span>Frame</div>
              <label className="canvas-field canvas-field-stack">
                <span>Name</span>
                <input value={selectedFrame.name} onChange={(event) => updateFrame(selectedFrame.id, { name: event.target.value })} />
              </label>
              <div className="canvas-field-grid">
                <label className="canvas-field"><span>Width</span><input type="number" min="1" value={selectedFrame.width} onChange={(event) => updateDimension(event.target.value, (width) => updateFrame(selectedFrame.id, { width }))} /></label>
                <label className="canvas-field"><span>Height</span><input type="number" min="1" value={selectedFrame.height} onChange={(event) => updateDimension(event.target.value, (height) => updateFrame(selectedFrame.id, { height }))} /></label>
              </div>
              <label className="canvas-field canvas-color-field"><span>Background</span><input type="color" value={selectedFrame.background} onChange={(event) => updateFrame(selectedFrame.id, { background: event.target.value })} /></label>
              {colorTokens && colorTokens.length > 0 && <label className="canvas-field">
                <span>Apply color token to frame</span>
                <select aria-label="Apply color token to frame" value="" onChange={(event) => {
                  const token = colorTokens.find((item) => item.id === event.target.value)
                  if (token) updateFrame(selectedFrame.id, { background: token.value })
                }}>
                  <option value="">Choose a token</option>
                  {colorTokens.map((token) => <option value={token.id} key={token.id}>{token.name}</option>)}
                </select>
              </label>}
              <button className="canvas-delete-button" onClick={deleteSelection} disabled={frames.length <= 1}>Delete frame <span aria-hidden="true">⌫</span></button>
            </div>
          ) : (
            <p className="canvas-inspector-empty">Select a frame or layer to edit its properties.</p>
          )}
        </aside>
      </div>
    </section>
  )
}

export default CanvasEditor