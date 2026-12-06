import { contextBridge, ipcRenderer } from 'electron'
import type { DevelopmentProject, DevelopmentServerStatus } from '../shared/developmentServer'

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
  }
})