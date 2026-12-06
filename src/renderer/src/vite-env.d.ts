/// <reference types="vite/client" />
import type { DevelopmentProject, DevelopmentServerStatus } from '../../shared/developmentServer'
import type { CanvasDocument, LibraryData, RecoverySnapshot, WorkspaceData } from '../../shared/schema'

export type FrontworkStorageBridge = {
  hasWorkspace: () => Promise<boolean>
  loadWorkspace: () => Promise<WorkspaceData>
  saveWorkspace: (data: WorkspaceData) => Promise<void>
  loadLibraries: () => Promise<LibraryData>
  saveLibraries: (data: LibraryData) => Promise<void>
  loadDocument: (projectId: string, fallbackTitle?: string) => Promise<CanvasDocument>
  saveDocument: (projectId: string, document: CanvasDocument) => Promise<void>
  deleteProject: (projectId: string) => Promise<void>
  saveRecovery: (projectId: string, document: CanvasDocument) => Promise<void>
  loadRecovery: (projectId: string) => Promise<RecoverySnapshot | null>
  clearRecovery: (projectId: string) => Promise<void>
  importImage: (projectId: string) => Promise<{ url: string; filename: string; name: string } | null>
}

declare global {
  interface Window {
    frontwork: {
      platform: string
      selectDevelopmentProject: () => Promise<DevelopmentProject | null>
      startDevelopmentServer: (command: string) => Promise<{ ok: boolean; message: string }>
      stopDevelopmentServer: () => Promise<{ ok: boolean; message: string }>
      getDevelopmentServerStatus: () => Promise<DevelopmentServerStatus>
      onDevelopmentServerStatus: (listener: (status: DevelopmentServerStatus) => void) => () => void
      storage?: FrontworkStorageBridge
    }
  }
}