import { useMemo, useState } from 'react'
import { exportW3cDesignTokens } from '../../../shared/designTokensCodec'
import {
  exportFrameToAstryxReact,
  exportFrameToHtmlCss,
  exportFrameToNextJs,
  exportFrameToReactTailwind,
  generateTokensCss
} from '../../../shared/exportReactTailwind'
import type { AstryxThemeId, CanvasDocument, CanvasElement, CanvasFrame, ColorToken, ScaleToken } from '../../../shared/schema'

type ExportTab = 'react-tailwind' | 'astryx-react' | 'nextjs' | 'html-css' | 'tokens-css' | 'w3c-tokens' | 'frontwork-json'

type ExportModalProps = {
  document: CanvasDocument
  frame: CanvasFrame
  elements: CanvasElement[]
  colorTokens?: ColorToken[]
  spacingTokens?: ScaleToken[]
  radiusTokens?: ScaleToken[]
  astryxTheme?: AstryxThemeId
  defaultFormat?: ExportTab
  onClose: () => void
}

export function ExportModal({
  document: canvasDocument,
  frame,
  elements,
  colorTokens = [],
  spacingTokens = [],
  radiusTokens = [],
  astryxTheme = 'neutral',
  defaultFormat = 'react-tailwind',
  onClose
}: ExportModalProps) {
  const [tab, setTab] = useState<ExportTab>(defaultFormat)
  const [copied, setCopied] = useState(false)

  const code = useMemo(() => {
    if (tab === 'react-tailwind') {
      return exportFrameToReactTailwind(frame, elements, { colorTokens, radiusTokens })
    }
    if (tab === 'astryx-react') {
      return exportFrameToAstryxReact(frame, elements, { colorTokens, radiusTokens, astryxTheme })
    }
    if (tab === 'nextjs') {
      return exportFrameToNextJs(frame, elements, { colorTokens, radiusTokens })
    }
    if (tab === 'html-css') {
      return exportFrameToHtmlCss(frame, elements, { colorTokens, radiusTokens })
    }
    if (tab === 'tokens-css') {
      return generateTokensCss(colorTokens, spacingTokens, radiusTokens)
    }
    if (tab === 'w3c-tokens') {
      return exportW3cDesignTokens(colorTokens, spacingTokens, radiusTokens)
    }
    return JSON.stringify(canvasDocument, null, 2)
  }, [tab, frame, elements, colorTokens, spacingTokens, radiusTokens, astryxTheme, canvasDocument])

  const safeBase = frame.name.replace(/[^a-zA-Z0-9]+/g, '') || 'Frame'
  const filename = tab === 'react-tailwind' || tab === 'astryx-react' || tab === 'nextjs'
    ? `${safeBase}.tsx`
    : tab === 'html-css'
      ? `${safeBase.toLowerCase()}.html`
      : tab === 'tokens-css'
        ? 'tokens.css'
        : tab === 'w3c-tokens'
          ? 'design.tokens.json'
          : `${canvasDocument.title.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'design'}.frontwork.json`

  async function copyCode() {
    try {
      await navigator.clipboard.writeText(code)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      // Clipboard may be unavailable in restricted environments.
    }
  }

  function downloadFile() {
    const blob = new Blob([code], { type: 'text/plain;charset=utf-8' })
    const url = URL.createObjectURL(blob)
    const link = window.document.createElement('a')
    link.href = url
    link.download = filename
    link.click()
    URL.revokeObjectURL(url)
  }

  return (
    <div className="modal-backdrop" role="dialog" aria-modal="true" aria-label="Export design">
      <div className="export-modal">
        <header className="export-modal-header">
          <div>
            <h2>Export “{frame.name}”</h2>
            <p>Generate React + Tailwind, Astryx React (@astryxdesign/core), Next.js, HTML/CSS, W3C tokens, or Frontwork JSON.</p>
          </div>
          <button className="layer-mini-button" aria-label="Close export dialog" onClick={onClose}>×</button>
        </header>

        <div className="export-modal-tabs" role="tablist" aria-label="Export format">
          <button role="tab" aria-selected={tab === 'react-tailwind'} onClick={() => setTab('react-tailwind')}>React + Tailwind</button>
          <button role="tab" aria-selected={tab === 'astryx-react'} onClick={() => setTab('astryx-react')}>Astryx React</button>
          <button role="tab" aria-selected={tab === 'nextjs'} onClick={() => setTab('nextjs')}>Next.js</button>
          <button role="tab" aria-selected={tab === 'html-css'} onClick={() => setTab('html-css')}>HTML + CSS</button>
          <button role="tab" aria-selected={tab === 'tokens-css'} onClick={() => setTab('tokens-css')}>CSS Tokens</button>
          <button role="tab" aria-selected={tab === 'w3c-tokens'} onClick={() => setTab('w3c-tokens')}>W3C Tokens</button>
          <button role="tab" aria-selected={tab === 'frontwork-json'} onClick={() => setTab('frontwork-json')}>Frontwork JSON</button>
        </div>

        <pre className="export-code-preview"><code>{code}</code></pre>

        <footer className="export-modal-footer">
          <span className="export-filename">{filename}</span>
          <div className="export-modal-actions">
            <button className="secondary-button" onClick={() => void copyCode()}>{copied ? 'Copied!' : 'Copy code'}</button>
            <button className="primary-button" onClick={downloadFile}>Download {filename}</button>
          </div>
        </footer>
      </div>
    </div>
  )
}
