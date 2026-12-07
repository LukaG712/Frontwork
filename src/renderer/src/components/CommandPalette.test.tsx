import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { CommandPalette, type CommandItem } from './CommandPalette'

afterEach(() => {
  cleanup()
})

describe('CommandPalette', () => {
  it('filters commands and executes the selected item via keyboard', async () => {
    const user = userEvent.setup()
    const runAi = vi.fn()
    const runSettings = vi.fn()
    const onClose = vi.fn()
    const commands: CommandItem[] = [
      { id: 'ai', label: 'Ask AI to generate canvas', group: 'AI', shortcut: 'Ctrl+J', onRun: runAi },
      { id: 'settings', label: 'Open Settings', group: 'Navigate', onRun: runSettings }
    ]

    render(<CommandPalette open commands={commands} onClose={onClose} />)

    const input = screen.getByLabelText('Search commands')
    await user.type(input, 'generate')
    expect(screen.queryByText('Open Settings')).toBeNull()
    expect(screen.getByText('Ask AI to generate canvas')).toBeTruthy()

    await user.keyboard('{Enter}')
    expect(onClose).toHaveBeenCalledOnce()
    expect(runAi).toHaveBeenCalledOnce()
  })

  it('closes on Escape', async () => {
    const user = userEvent.setup()
    const onClose = vi.fn()
    render(<CommandPalette open commands={[]} onClose={onClose} />)
    await user.keyboard('{Escape}')
    expect(onClose).toHaveBeenCalledOnce()
  })
})
