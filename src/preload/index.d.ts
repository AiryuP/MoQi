import { ElectronAPI } from '@electron-toolkit/preload'

declare global {
  interface WindowControlsAPI {
    minimize: () => Promise<void>
    toggleMaximize: () => Promise<boolean>
    close: () => Promise<void>
    isMaximized: () => Promise<boolean>
  }

  interface AppAPI {
    windowControls: WindowControlsAPI
  }

  interface Window {
    electron: ElectronAPI
    api: AppAPI
  }
}
