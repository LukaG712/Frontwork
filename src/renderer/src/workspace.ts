import {
  defaultComponents,
  defaultRadiusTokens,
  defaultSettings,
  defaultSpacingTokens,
  defaultTokens,
  isColorToken,
  isLibraryComponent,
  isProject,
  isScaleToken,
  normalizeCanvasDocument,
  normalizeSettings,
  type ColorToken,
  type ComponentType,
  type LibraryComponent,
  type LibraryData,
  type Project,
  type ScaleToken,
  type WorkspaceData,
  type WorkspaceSettings
} from '../../shared/schema'

export type { ColorToken, ComponentType, LibraryComponent, Project, ScaleToken, WorkspaceSettings }
export { defaultSettings }

export const projectStorageKey = 'frontwork.projects.v1'
export const libraryComponentsStorageKey = 'frontwork.library.components.v1'
export const colorTokensStorageKey = 'frontwork.library.tokens.v1'
export const spacingTokensStorageKey = 'frontwork.library.spacing-tokens.v1'
export const radiusTokensStorageKey = 'frontwork.library.radius-tokens.v1'
export const settingsStorageKey = 'frontwork.settings.v1'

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

export function loadSpacingTokens(): ScaleToken[] {
  const saved = readArray(spacingTokensStorageKey)
  return (saved ?? defaultSpacingTokens).filter(isScaleToken)
}

export function saveSpacingTokens(tokens: ScaleToken[]) {
  return saveValue(spacingTokensStorageKey, tokens)
}

export function loadRadiusTokens(): ScaleToken[] {
  const saved = readArray(radiusTokensStorageKey)
  return (saved ?? defaultRadiusTokens).filter(isScaleToken)
}

export function saveRadiusTokens(tokens: ScaleToken[]) {
  return saveValue(radiusTokensStorageKey, tokens)
}

export function loadWorkspaceSettings(): WorkspaceSettings {
  try {
    const saved: unknown = JSON.parse(window.localStorage.getItem(settingsStorageKey) ?? 'null')
    return normalizeSettings(saved)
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

/**
 * Hydrates workspace and library state from main-process filesystem storage when available.
 * If no filesystem workspace exists yet, migrates any existing localStorage data once.
 */
export async function hydrateWorkspaceFromDisk(): Promise<{ workspace: WorkspaceData; libraries: LibraryData } | null> {
  const bridge = window.frontwork?.storage
  if (!bridge) return null

  const exists = await bridge.hasWorkspace()
  if (!exists) {
    const localProjects = loadProjects()
    const localSettings = loadWorkspaceSettings()
    const localComponents = loadLibraryComponents()
    const localTokens = loadColorTokens()
    const localSpacing = loadSpacingTokens()
    const localRadius = loadRadiusTokens()

    const workspace: WorkspaceData = { version: 2, projects: localProjects, settings: localSettings }
    const libraries: LibraryData = {
      version: 2,
      components: localComponents,
      tokens: localTokens,
      spacingTokens: localSpacing,
      radiusTokens: localRadius
    }

    await bridge.saveWorkspace(workspace)
    await bridge.saveLibraries(libraries)

    for (const project of localProjects) {
      try {
        const raw = JSON.parse(window.localStorage.getItem(`frontwork.project.${project.id}.canvas.v1`) ?? 'null') as unknown
        if (raw) {
          await bridge.saveDocument(project.id, normalizeCanvasDocument(raw, project.name))
        }
      } catch {
        // Skip unreadable legacy entries; defaults will be used on open.
      }
    }
    try {
      const scratchRaw = JSON.parse(window.localStorage.getItem('frontwork.canvas.v1') ?? 'null') as unknown
      if (scratchRaw) {
        await bridge.saveDocument('scratch', normalizeCanvasDocument(scratchRaw))
      }
    } catch {
      // Ignore unreadable scratch canvas.
    }

    return { workspace, libraries }
  }

  const [workspace, libraries] = await Promise.all([
    bridge.loadWorkspace(),
    bridge.loadLibraries()
  ])
  saveProjects(workspace.projects)
  saveWorkspaceSettings(workspace.settings)
  saveLibraryComponents(libraries.components)
  saveColorTokens(libraries.tokens)
  if (libraries.spacingTokens) saveSpacingTokens(libraries.spacingTokens)
  if (libraries.radiusTokens) saveRadiusTokens(libraries.radiusTokens)
  return { workspace, libraries }
}

export function syncWorkspaceToDisk(projects: Project[], settings: WorkspaceSettings) {
  const bridge = window.frontwork?.storage
  if (!bridge) return
  void bridge.saveWorkspace({ version: 2, projects, settings }).catch(() => undefined)
}

export function syncLibrariesToDisk(
  components: LibraryComponent[],
  tokens: ColorToken[],
  spacingTokens: ScaleToken[] = [],
  radiusTokens: ScaleToken[] = []
) {
  const bridge = window.frontwork?.storage
  if (!bridge) return
  void bridge.saveLibraries({ version: 2, components, tokens, spacingTokens, radiusTokens }).catch(() => undefined)
}