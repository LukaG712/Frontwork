import { ipcRenderer } from 'electron'
import type { LiveSourceLocation, SelectedLiveElement } from '../shared/liveEditing'

let selectMode = false
let overlay: HTMLDivElement | null = null

function ensureOverlay(): HTMLDivElement {
  if (overlay && document.body.contains(overlay)) return overlay
  overlay = document.createElement('div')
  overlay.setAttribute('data-frontwork-overlay', 'true')
  Object.assign(overlay.style, {
    position: 'fixed',
    pointerEvents: 'none',
    zIndex: '2147483647',
    border: '2px solid #6f5be8',
    backgroundColor: 'rgba(111, 91, 232, 0.12)',
    borderRadius: '3px',
    display: 'none',
    boxSizing: 'border-box'
  })
  document.body.appendChild(overlay)
  return overlay
}

function parseOid(raw: string | null): LiveSourceLocation | undefined {
  if (!raw) return undefined
  const match = raw.match(/^(.*):(\d+):(\d+)$/)
  if (!match) return undefined
  return { filePath: match[1], line: Number(match[2]), column: Number(match[3]) }
}

function resolveReactFiberSource(element: HTMLElement): LiveSourceLocation | undefined {
  const fiberKey = Object.keys(element).find((key) => key.startsWith('__reactFiber$'))
  if (!fiberKey) return undefined
  let fiber = (element as unknown as Record<string, unknown>)[fiberKey] as Record<string, unknown> | null | undefined
  let depth = 0
  while (fiber && depth < 12) {
    const debugSource = fiber._debugSource as { fileName?: string; lineNumber?: number; columnNumber?: number } | undefined
    if (debugSource?.fileName && typeof debugSource.lineNumber === 'number') {
      return {
        filePath: debugSource.fileName,
        line: debugSource.lineNumber,
        column: debugSource.columnNumber ?? 0
      }
    }
    fiber = fiber.return as Record<string, unknown> | null | undefined
    depth += 1
  }
  return undefined
}

function inspectElement(element: HTMLElement): SelectedLiveElement {
  const styles = window.getComputedStyle(element)
  const oidHost = element.closest('[data-fw-oid]') as HTMLElement | null
  const source = parseOid(oidHost?.getAttribute('data-fw-oid') ?? null) ?? resolveReactFiberSource(element)
  const directText = Array.from(element.childNodes)
    .filter((node) => node.nodeType === Node.TEXT_NODE)
    .map((node) => node.textContent ?? '')
    .join('')
    .trim()

  return {
    tagName: element.tagName.toLowerCase(),
    className: typeof element.className === 'string' ? element.className : '',
    textContent: directText,
    computedStyles: {
      color: styles.color,
      backgroundColor: styles.backgroundColor,
      fontSize: styles.fontSize,
      padding: styles.padding,
      borderRadius: styles.borderRadius
    },
    source
  }
}

ipcRenderer.on('frontwork:set-select-mode', (_event, enabled: boolean) => {
  selectMode = Boolean(enabled)
  if (!selectMode && overlay) overlay.style.display = 'none'
})

window.addEventListener('mousemove', (event) => {
  if (!selectMode) return
  const target = event.target as HTMLElement | null
  if (!target || target === overlay) return
  const rect = target.getBoundingClientRect()
  const box = ensureOverlay()
  box.style.display = 'block'
  box.style.left = `${rect.left}px`
  box.style.top = `${rect.top}px`
  box.style.width = `${rect.width}px`
  box.style.height = `${rect.height}px`
}, true)

window.addEventListener('click', (event) => {
  if (!selectMode) return
  const target = event.target as HTMLElement | null
  if (!target || target === overlay) return
  event.preventDefault()
  event.stopPropagation()
  ipcRenderer.sendToHost('frontwork:element-selected', inspectElement(target))
}, true)
