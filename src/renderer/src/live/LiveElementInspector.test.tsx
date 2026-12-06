import { cleanup, render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, describe, expect, it, vi } from 'vitest'
import { LiveElementInspector } from './LiveElementInspector'

afterEach(() => {
  cleanup()
})

describe('LiveElementInspector', () => {
  it('stages Tailwind class and text edits for a selected live element', async () => {
    const user = userEvent.setup()
    const onStagePatch = vi.fn()
    const onClearSelection = vi.fn()

    render(
      <LiveElementInspector
        element={{
          tagName: 'button',
          className: 'px-4 py-2 bg-indigo-600 text-white',
          textContent: 'Click me',
          computedStyles: {
            color: 'rgb(255, 255, 255)',
            backgroundColor: 'rgb(79, 70, 229)',
            fontSize: '14px',
            padding: '8px 16px',
            borderRadius: '6px'
          },
          source: { filePath: 'src/App.tsx', line: 14, column: 6 }
        }}
        staging={false}
        onStagePatch={onStagePatch}
        onClearSelection={onClearSelection}
      />
    )

    const textInput = screen.getByLabelText('Live element text')
    await user.clear(textInput)
    await user.type(textInput, 'Launch now')
    await user.selectOptions(screen.getByLabelText('Live element padding'), 'p-6')
    await user.selectOptions(screen.getByLabelText('Live element radius'), 'rounded-xl')
    await user.type(screen.getByLabelText('Extra Tailwind classes'), 'shadow-md')

    await user.click(screen.getByRole('button', { name: 'Stage code edit' }))

    expect(onStagePatch).toHaveBeenCalledWith({
      filePath: 'src/App.tsx',
      line: 14,
      column: 6,
      classChanges: ['p-6', 'rounded-xl', 'shadow-md'],
      textContent: 'Launch now'
    })
  })
})
