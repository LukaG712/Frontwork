import { useEffect, useRef, useState, type FormEvent } from 'react'

type AiPromptBarProps = {
  open: boolean
  busy: boolean
  error?: string
  providerLabel: string
  onSubmit: (prompt: string) => void
  onClose: () => void
  onOpenSettings?: () => void
}

const STARTER_PROMPTS = [
  'Modern SaaS hero section with CTA',
  '3-tier pricing card layout',
  'Clean sign-in modal card',
  'Analytics KPI summary header'
]

export function AiPromptBar({
  open,
  busy,
  error,
  providerLabel,
  onSubmit,
  onClose,
  onOpenSettings
}: AiPromptBarProps) {
  const [prompt, setPrompt] = useState('')
  const inputRef = useRef<HTMLInputElement | null>(null)

  useEffect(() => {
    if (open) window.setTimeout(() => inputRef.current?.focus(), 0)
  }, [open])

  if (!open) return null

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const trimmed = prompt.trim()
    if (!trimmed || busy) return
    onSubmit(trimmed)
  }

  return (
    <section className="ai-prompt-bar" aria-label="AI canvas generator">
      <div className="ai-prompt-header">
        <span className="ai-prompt-badge">✦ Ask AI · {providerLabel}</span>
        <button type="button" className="ai-prompt-close" aria-label="Close AI prompt" onClick={onClose}>×</button>
      </div>

      <form className="ai-prompt-form" onSubmit={handleSubmit}>
        <input
          ref={inputRef}
          aria-label="AI canvas prompt"
          placeholder="Describe a UI section or screen to generate onto the canvas…"
          value={prompt}
          disabled={busy}
          onChange={(event) => setPrompt(event.target.value)}
          onKeyDown={(event) => {
            if (event.key === 'Escape') {
              event.preventDefault()
              onClose()
            }
          }}
        />
        <button type="submit" className="ai-prompt-submit" disabled={busy || !prompt.trim()}>
          {busy ? 'Agents building…' : 'Generate'}
        </button>
      </form>

      <div className="ai-starter-chips">
        {STARTER_PROMPTS.map((chip) => (
          <button
            key={chip}
            type="button"
            className="ai-starter-chip"
            disabled={busy}
            onClick={() => {
              setPrompt(chip)
              onSubmit(chip)
            }}
          >
            {chip}
          </button>
        ))}
      </div>

      {error && (
        <div className="ai-prompt-error" role="alert">
          <span>{error}</span>
          {onOpenSettings && (
            <button type="button" className="icon-text-button" onClick={onOpenSettings}>
              Open AI Settings
            </button>
          )}
        </div>
      )}
    </section>
  )
}
