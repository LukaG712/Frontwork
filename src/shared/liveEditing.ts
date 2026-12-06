export type LiveSourceLocation = {
  filePath: string
  line: number
  column: number
}

export type SelectedLiveElement = {
  tagName: string
  className: string
  textContent: string
  isDynamicText?: boolean
  computedStyles: {
    color: string
    backgroundColor: string
    fontSize: string
    padding: string
    borderRadius: string
  }
  source?: LiveSourceLocation
}

export type VisualPatchRequest = {
  filePath: string
  line: number
  column: number
  classChanges?: string[]
  textContent?: string
}

export type StagedFileDiff = {
  relativePath: string
  filePath: string
  originalHash: string
  unifiedDiff: string
  summary: string
}

export type ChangeSetSummary = {
  diffs: StagedFileDiff[]
  canRevert: boolean
  externalChanges: string[]
}

export type ApplyResult = {
  ok: boolean
  message: string
  appliedFiles?: string[]
  conflictFiles?: string[]
}

export type DevServerLogEntry = {
  timestamp: number
  stream: 'stdout' | 'stderr'
  line: string
}
