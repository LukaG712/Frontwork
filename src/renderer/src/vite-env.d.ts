/// <reference types="vite/client" />
import type { DevelopmentProject, DevelopmentServerStatus } from '../../shared/developmentServer'

declare global {
  interface Window {
    frontwork: {
      platform: string
      selectDevelopmentProject: () => Promise<DevelopmentProject | null>
      startDevelopmentServer: (command: string) => Promise<{ ok: boolean; message: string }>
      stopDevelopmentServer: () => Promise<{ ok: boolean; message: string }>
      getDevelopmentServerStatus: () => Promise<DevelopmentServerStatus>
      onDevelopmentServerStatus: (listener: (status: DevelopmentServerStatus) => void) => () => void
    }
  }
}