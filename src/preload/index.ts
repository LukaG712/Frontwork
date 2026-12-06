import { contextBridge, ipcRenderer } from 'electron'
import type { DevelopmentProject, DevelopmentServerStatus } from '../shared/developmentServer'
import type { CanvasDocument, LibraryData, RecoverySnapshot, WorkspaceData } from '../shared/schema'

contextBridge.exposeInMainWorld('frontwork', {
  platform: process.platform,
  selectDevelopmentProject: (): Promise<DevelopmentProject | null> => ipcRenderer.invoke('development-server:select-project'),
  startDevelopmentServer: (command: string): Promise<{ ok: boolean; message: string }> => ipcRenderer.invoke('development-server:start', command),
  stopDevelopmentServer: (): Promise<{ ok: boolean; message: string }> => ipcRenderer.invoke('development-server:stop'),
  getDevelopmentServerStatus: (): Promise<DevelopmentServerStatus> => ipcRenderer.invoke('development-server:get-status'),
  onDevelopmentServerStatus: (listener: (status: DevelopmentServerStatus) => void) => {
    const handler = (_event: Electron.IpcRendererEvent, status: DevelopmentServerStatus) => listener(status)
    ipcRenderer.on('development-server:status', handler)
    return () => ipcRenderer.removeListener('development-server:status', handler)
  },
  storage: {
    hasWorkspace: (): Promise<boolean> => ipcRenderer.invoke('storage:has-workspace'),
    loadWorkspace: (): Promise<WorkspaceData> => ipcRenderer.invoke('storage:load-workspace'),
    saveWorkspace: (data: WorkspaceData): Promise<void> => ipcRenderer.invoke('storage:save-workspace', data),
    loadLibraries: (): Promise<LibraryData> => ipcRenderer.invoke('storage:load-libraries'),
    saveLibraries: (data: LibraryData): Promise<void> => ipcRenderer.invoke('storage:save-libraries', data),
    loadDocument: (projectId: string, fallbackTitle?: string): Promise<CanvasDocument> => ipcRenderer.invoke('storage:load-document', projectId, fallbackTitle),
    saveDocument: (projectId: string, document: CanvasDocument): Promise<void> => ipcRenderer.invoke('storage:save-document', projectId, document),
    deleteProject: (projectId: string): Promise<void> => ipcRenderer.invoke('storage:delete-project', projectId),
    saveRecovery: (projectId: string, document: CanvasDocument): Promise<void> => ipcRenderer.invoke('storage:save-recovery', projectId, document),
    loadRecovery: (projectId: string): Promise<RecoverySnapshot | null> => ipcRenderer.invoke('storage:load-recovery', projectId),
    clearRecovery: (projectId: string): Promise<void> => ipcRenderer.invoke('storage:clear-recovery', projectId),
    importImage: (projectId: string): Promise<{ url: string; filename: string; name: string } | null> => ipcRenderer.invoke('storage:import-image', projectId)
  }
})