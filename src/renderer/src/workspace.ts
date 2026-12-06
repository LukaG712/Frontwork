export type ComponentType = 'text' | 'rectangle' | 'button'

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

export const projectStorageKey = 'frontwork.projects.v1'
export const libraryComponentsStorageKey = 'frontwork.library.components.v1'
export const colorTokensStorageKey = 'frontwork.library.tokens.v1'
export const settingsStorageKey = 'frontwork.settings.v1'

export const defaultSettings: WorkspaceSettings = {
  workspaceName: 'Personal workspace',
  theme: 'system',
  confirmDelete: true
}

const defaultComponents: LibraryComponent[] = [
  { id: 'component-primary-button', name: 'Primary button', type: 'button', text: 'Get started', width: 150, height: 44, color: '#ffffff', background: '#6f5be8' },
  { id: 'component-heading', name: 'Heading', type: 'text', text: 'Your next big idea', width: 260, height: 52, color: '#292735', background: 'transparent' },
  { id: 'component-soft-card', name: 'Soft card', type: 'rectangle', text: '', width: 220, height: 140, color: '#292735', background: '#eeeaff' }
]

const defaultTokens: ColorToken[] = [
  { id: 'token-brand', name: 'Brand violet', value: '#6f5be8' },
  { id: 'token-ink', name: 'Ink', value: '#292735' },
  { id: 'token-surface', name: 'Soft surface', value: '#eeeaff' }
]

export function createWorkspaceId(prefix: string) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`
}

function readArray(key: string): unknown[] | null {
  try {
    const saved: unknown = JSON.parse(window.localStorage.getItem(key) ?? 'null')
    return Array.isArray(saved) ? saved : null
  } catch {
    return null
  }
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null
}

function isProject(value: unknown): value is Project {
  return isRecord(value) && typeof value.id === 'string' && typeof value.name === 'string' &&
    typeof value.createdAt === 'number' && typeof value.updatedAt === 'number'
}

function isLibraryComponent(value: unknown): value is LibraryComponent {
  return isRecord(value) && typeof value.id === 'string' && typeof value.name === 'string' &&
    (value.type === 'text' || value.type === 'rectangle' || value.type === 'button') &&
    typeof value.text === 'string' && typeof value.width === 'number' && Number.isFinite(value.width) && value.width > 0 &&
    typeof value.height === 'number' && Number.isFinite(value.height) && value.height > 0 &&
    typeof value.color === 'string' && typeof value.background === 'string'
}

function isColorToken(value: unknown): value is ColorToken {
  return isRecord(value) && typeof value.id === 'string' && typeof value.name === 'string' &&
    typeof value.value === 'string' && /^#[\da-f]{6}$/i.test(value.value)
}

export function loadProjects(): Project[] {
  return (readArray(projectStorageKey) ?? []).filter(isProject).sort((left, right) => right.updatedAt - left.updatedAt)
}

export function saveProjects(projects: Project[]) {
  return saveValue(projectStorageKey, projects)
}

export function loadLibraryComponents(): LibraryComponent[] {
  const saved = readArray(libraryComponentsStorageKey)
  return (saved ?? defaultComponents).filter(isLibraryComponent)
}

export function saveLibraryComponents(components: LibraryComponent[]) {
  return saveValue(libraryComponentsStorageKey, components)
}

export function loadColorTokens(): ColorToken[] {
  const saved = readArray(colorTokensStorageKey)
  return (saved ?? defaultTokens).filter(isColorToken)
}

export function saveColorTokens(tokens: ColorToken[]) {
  return saveValue(colorTokensStorageKey, tokens)
}

export function loadWorkspaceSettings(): WorkspaceSettings {
  try {
    const saved: unknown = JSON.parse(window.localStorage.getItem(settingsStorageKey) ?? 'null')
    if (!isRecord(saved)) return defaultSettings
    return {
      workspaceName: typeof saved.workspaceName === 'string' && saved.workspaceName.trim() ? saved.workspaceName : defaultSettings.workspaceName,
      theme: saved.theme === 'light' || saved.theme === 'dark' ? saved.theme : 'system',
      confirmDelete: typeof saved.confirmDelete === 'boolean' ? saved.confirmDelete : defaultSettings.confirmDelete
    }
  } catch {
    return defaultSettings
  }
}

export function saveWorkspaceSettings(settings: WorkspaceSettings) {
  return saveValue(settingsStorageKey, settings)
}

function saveValue(key: string, value: unknown) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value))
    return true
  } catch {
    return false
  }
}