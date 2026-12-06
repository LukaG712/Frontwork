import { describe, expect, it } from 'vitest'
import { parseAssistantProposal } from './assistantProposals'

describe('parseAssistantProposal', () => {
  it('accepts valid visual patch proposals', () => {
    const parsed = parseAssistantProposal({
      rationale: 'Increase contrast on CTA button',
      patches: [
        { filePath: 'src/App.tsx', line: 12, column: 6, classChanges: ['bg-[#6f5be8]', 'text-white'], textContent: 'Start now' }
      ]
    })
    expect(parsed.ok).toBe(true)
    if (!parsed.ok) return
    expect(parsed.proposal.patches).toHaveLength(1)
    expect(parsed.proposal.rationale).toBe('Increase contrast on CTA button')
  })

  it('rejects path traversal and unsafe class tokens', () => {
    expect(parseAssistantProposal({
      patches: [{ filePath: '../secret.tsx', line: 1, column: 0, classChanges: ['p-4'] }]
    }).ok).toBe(false)

    expect(parseAssistantProposal({
      patches: [{ filePath: 'src/App.tsx', line: 1, column: 0, classChanges: ['p-4" onclick="alert(1)'] }]
    }).ok).toBe(false)
  })
})
