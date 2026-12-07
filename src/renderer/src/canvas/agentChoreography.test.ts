import { describe, expect, it } from 'vitest'
import type { CanvasElement, CanvasFrame } from '../../../shared/schema'
import { AGENT_PERSONAS, buildCanvasChoreography, buildCritiqueChoreography, pickAgentForElement } from './agentChoreography'

const sampleFrame: CanvasFrame = {
  id: 'frame-1',
  name: 'Pricing',
  x: 100,
  y: 120,
  width: 760,
  height: 540,
  background: '#ffffff'
}

const sampleElements: CanvasElement[] = [
  { id: 'el-1', frameId: 'frame-1', type: 'rectangle', name: 'Card', x: 40, y: 80, width: 280, height: 320, text: '', color: '#1a1924', background: '#f5f3ff' },
  { id: 'el-2', frameId: 'frame-1', type: 'text', name: 'Heading', x: 60, y: 100, width: 220, height: 40, text: 'Pro Plan', color: '#1a1924', background: 'transparent' },
  { id: 'el-3', frameId: 'frame-1', type: 'button', name: 'Upgrade CTA', x: 60, y: 320, width: 160, height: 44, text: 'Get Pro', color: '#ffffff', background: '#6f5be8' }
]

describe('agentChoreography', () => {
  it('assigns specialist personas by element type', () => {
    expect(pickAgentForElement({ type: 'rectangle' })).toBe('layout')
    expect(pickAgentForElement({ type: 'image' })).toBe('layout')
    expect(pickAgentForElement({ type: 'text' })).toBe('typography')
    expect(pickAgentForElement({ type: 'button' })).toBe('interaction')
    expect(Object.keys(AGENT_PERSONAS)).toHaveLength(4)
  })

  it('builds a monotonically timed canvas choreography with frame, elements, and polish pass', () => {
    const steps = buildCanvasChoreography(sampleFrame, sampleElements)
    expect(steps).toHaveLength(sampleElements.length + 2)
    expect(steps[0].agentId).toBe('layout')
    expect(steps[0].delayMs).toBe(0)
    expect(steps[1].revealElementId).toBe('el-1')
    expect(steps[2].agentId).toBe('typography')
    expect(steps[3].agentId).toBe('interaction')
    expect(steps[steps.length - 1].agentId).toBe('polish')

    for (let i = 1; i < steps.length; i += 1) {
      expect(steps[i].delayMs).toBeGreaterThan(steps[i - 1].delayMs)
    }
  })

  it('builds critique choreography targeting patched elements', () => {
    const steps = buildCritiqueChoreography(sampleFrame, [sampleElements[1], sampleElements[2]])
    expect(steps).toHaveLength(2)
    expect(steps[0].actionLabel).toContain('Heading')
    expect(steps[1].actionLabel).toContain('Upgrade CTA')
  })
})
