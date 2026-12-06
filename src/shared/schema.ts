export type ComponentType = 'text' | 'rectangle' | 'button' | 'image'

export type ImageFit = 'cover' | 'contain'

export type Project = {
  id: string
  name: string
  createdAt: number
  updatedAt: number
}

export type LibraryComponent = {
  id: string
  name: string
  type: ComponentType
  text: string
  width: number
  height: number
  color: string
  background: string
  imageUrl?: string
  imageFit?: ImageFit
}

export type ColorToken = {
  id: string
  name: string
  value: string
}

export type WorkspaceSettings = {
  workspaceName: string
  theme: 'system' | 'light' | 'dark'
  confirmDelete: boolean
}

export type WorkspaceData = {
  version: 2
  projects: Project[]
  settings: WorkspaceSettings
}

export type LibraryData = {
  version: 2
  components: LibraryComponent[]
  tokens: ColorToken[]
}

export type CanvasFrame = {
  id: string
  name: string
  x: number
  y: number
  width: number
  height: number
  background: string
}

export type CanvasElement = {
  id: string
  frameId: string
  type: ComponentType
  name: string
  x: number
  y: number
  width: number
  height: number
  text: string
  color: string
  background: string
  opacity?: number
  visible?: boolean
  locked?: boolean
  imageUrl?: string
  imageFit?: ImageFit
}

export type CanvasPage = {
  id: string
  name: string
  frames: CanvasFrame[]
  elements: CanvasElement[]
}

export type CanvasDocument = {
  version: 2
  title: string
  activePageId: string
  pages: CanvasPage[]
}

export type RecoverySnapshot = {
  projectId: string
  savedAt: number
  document: CanvasDocument
}

export const SAFE_ID_PATTERN = /^[a-zA-Z0-9_-]{1,120}$/
export const SAFE_ASSET_FILENAME_PATTERN = /^[a-zA-Z0-9._-]{1,160}$/

export const defaultSettings: WorkspaceSettings = {
  workspaceName: 'Personal workspace',
  theme: 'system',
  confirmDelete: true
}

export const defaultComponents: LibraryComponent[] = [
  { id: 'component-primary-button', name: 'Primary button', type: 'button', text: 'Get started', width: 150, height: 44, color: '#ffffff', background: '#6f5be8' },
  { id: 'component-heading', name: 'Heading', type: 'text', text: 'Your next big idea', width: 260, height: 52, color: '#292735', background: 'transparent' },
  { id: 'component-soft-card', name: 'Soft card', type: 'rectangle', text: '', width: 220, height: 140, color: '#292735', background: '#eeeaff' }
]

export const defaultTokens: ColorToken[] = [
  { id: 'token-brand', name: 'Brand violet', value: '#6f5be8' },
  { id: 'token-ink', name: 'Ink', value: '#292735' },
  { id: 'token-surface', name: 'Soft surface', value: '#eeeaff' }
]

export function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

export function isComponentType(value: unknown): value is ComponentType {
  return value === 'text' || value === 'rectangle' || value === 'button' || value === 'image'
}

export function isProject(value: unknown): value is Project {
  return isRecord(value) && typeof value.id === 'string' && typeof value.name === 'string' &&
    typeof value.createdAt === 'number' && Number.isFinite(value.createdAt) &&
    typeof value.updatedAt === 'number' && Number.isFinite(value.updatedAt)
}

export function isLibraryComponent(value: unknown): value is LibraryComponent {
  return isRecord(value) && typeof value.id === 'string' && typeof value.name === 'string' &&
    isComponentType(value.type) &&
    typeof value.text === 'string' &&
    typeof value.width === 'number' && Number.isFinite(value.width) && value.width > 0 &&
    typeof value.height === 'number' && Number.isFinite(value.height) && value.height > 0 &&
    typeof value.color === 'string' && typeof value.background === 'string' &&
    (value.imageUrl === undefined || typeof value.imageUrl === 'string') &&
    (value.imageFit === undefined || value.imageFit === 'cover' || value.imageFit === 'contain')
}

export function isColorToken(value: unknown): value is ColorToken {
  return isRecord(value) && typeof value.id === 'string' && typeof value.name === 'string' &&
    typeof value.value === 'string' && /^#[\da-f]{6}$/i.test(value.value)
}

export function isFrame(value: unknown): value is CanvasFrame {
  return isRecord(value) && typeof value.id === 'string' && typeof value.name === 'string' &&
    typeof value.x === 'number' && Number.isFinite(value.x) &&
    typeof value.y === 'number' && Number.isFinite(value.y) &&
    typeof value.width === 'number' && Number.isFinite(value.width) && value.width > 0 &&
    typeof value.height === 'number' && Number.isFinite(value.height) && value.height > 0 &&
    typeof value.background === 'string'
}

export function isCanvasElement(value: unknown): value is CanvasElement {
  return isRecord(value) && typeof value.id === 'string' && typeof value.frameId === 'string' &&
    isComponentType(value.type) &&
    typeof value.name === 'string' &&
    typeof value.x === 'number' && Number.isFinite(value.x) &&
    typeof value.y === 'number' && Number.isFinite(value.y) &&
    typeof value.width === 'number' && Number.isFinite(value.width) && value.width > 0 &&
    typeof value.height === 'number' && Number.isFinite(value.height) && value.height > 0 &&
    typeof value.text === 'string' &&
    typeof value.color === 'string' && typeof value.background === 'string' &&
    (value.opacity === undefined || (typeof value.opacity === 'number' && Number.isFinite(value.opacity) && value.opacity >= 0 && value.opacity <= 1)) &&
    (value.visible === undefined || typeof value.visible === 'boolean') &&
    (value.locked === undefined || typeof value.locked === 'boolean') &&
    (value.imageUrl === undefined || typeof value.imageUrl === 'string') &&
    (value.imageFit === undefined || value.imageFit === 'cover' || value.imageFit === 'contain')
}

export function createDefaultPage(id = 'page-1', name = 'Page 1'): CanvasPage {
  return {
    id,
    name,
    frames: [{ id: 'frame-start', name: 'Desktop', x: 180, y: 120, width: 760, height: 540, background: '#ffffff' }],
    elements: []
  }
}

export function createDefaultDocument(title = 'Untitled design'): CanvasDocument {
  const page = createDefaultPage()
  return {
    version: 2,
    title,
    activePageId: page.id,
    pages: [page]
  }
}

function sanitizePage(value: unknown): CanvasPage | null {
  if (!isRecord(value) || typeof value.id !== 'string' || typeof value.name !== 'string') return null
  if (!Array.isArray(value.frames) || !Array.isArray(value.elements)) return null
  const frames = value.frames.filter(isFrame)
  if (frames.length === 0) return null
  const frameIds = new Set(frames.map((frame) => frame.id))
  const elements = value.elements.filter(isCanvasElement).filter((element) => frameIds.has(element.frameId))
  return { id: value.id, name: value.name || 'Page', frames, elements }
}

/**
 * Normalizes either a v1 (flat frames/elements) or v2 (multi-page) saved canvas document.
 */
export function normalizeCanvasDocument(saved: unknown, fallbackTitle?: string): CanvasDocument {
  if (!isRecord(saved) || typeof saved.title !== 'string') {
    return createDefaultDocument(fallbackTitle ?? 'Untitled design')
  }

  const title = fallbackTitle ?? saved.title

  // v2 multi-page format
  if (Array.isArray(saved.pages)) {
    const pages = saved.pages.map(sanitizePage).filter((page): page is CanvasPage => page !== null)
    if (pages.length === 0) return createDefaultDocument(title)
    const activePageId = typeof saved.activePageId === 'string' && pages.some((p) => p.id === saved.activePageId)
      ? saved.activePageId
      : pages[0].id
    return { version: 2, title, activePageId, pages }
  }

  // v1 legacy single-page format
  if (Array.isArray(saved.frames) && Array.isArray(saved.elements)) {
    const frames = saved.frames.filter(isFrame)
    if (frames.length === 0) return createDefaultDocument(title)
    const frameIds = new Set(frames.map((frame) => frame.id))
    const elements = saved.elements.filter(isCanvasElement).filter((element) => frameIds.has(element.frameId))
    return {
      version: 2,
      title,
      activePageId: 'page-1',
      pages: [{ id: 'page-1', name: 'Page 1', frames, elements }]
    }
  }

  return createDefaultDocument(title)
}

export function normalizeSettings(saved: unknown): WorkspaceSettings {
  if (!isRecord(saved)) return defaultSettings
  return {
    workspaceName: typeof saved.workspaceName === 'string' && saved.workspaceName.trim() ? saved.workspaceName : defaultSettings.workspaceName,
    theme: saved.theme === 'light' || saved.theme === 'dark' ? saved.theme : 'system',
    confirmDelete: typeof saved.confirmDelete === 'boolean' ? saved.confirmDelete : defaultSettings.confirmDelete
  }
}

export function normalizeWorkspaceData(saved: unknown): WorkspaceData {
  if (!isRecord(saved)) {
    return { version: 2, projects: [], settings: defaultSettings }
  }
  const projects = Array.isArray(saved.projects)
    ? saved.projects.filter(isProject).sort((left, right) => right.updatedAt - left.updatedAt)
    : []
  return {
    version: 2,
    projects,
    settings: normalizeSettings(saved.settings)
  }
}

export function normalizeLibraryData(saved: unknown): LibraryData {
  if (!isRecord(saved)) {
    return { version: 2, components: defaultComponents, tokens: defaultTokens }
  }
  const components = Array.isArray(saved.components) ? saved.components.filter(isLibraryComponent) : defaultComponents
  const tokens = Array.isArray(saved.tokens) ? saved.tokens.filter(isColorToken) : defaultTokens
  return { version: 2, components, tokens }
}
