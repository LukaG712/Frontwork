import type { CanvasElement, CanvasFrame } from '../../../shared/schema'

export type AgentPersonaId = 'layout' | 'typography' | 'interaction' | 'polish'

export type AgentPersona = {
  id: AgentPersonaId
  name: string
  color: string
  role: string
}

export const AGENT_PERSONAS: Record<AgentPersonaId, AgentPersona> = {
  layout: { id: 'layout', name: 'Layout', color: '#6f5be8', role: 'Structure & cards' },
  typography: { id: 'typography', name: 'Typography', color: '#10b981', role: 'Copy & hierarchy' },
  interaction: { id: 'interaction', name: 'Interaction', color: '#f59e0b', role: 'Buttons & CTAs' },
  polish: { id: 'polish', name: 'Polish', color: '#ec4899', role: 'Alignment & finish' }
}

export type CursorTargetRect = {
  x: number
  y: number
  width: number
  height: number
}

export type ActiveAgentCursor = {
  persona: AgentPersona
  x: number
  y: number
  actionLabel: string
  targetRect?: CursorTargetRect
}

export type ChoreographyStep = {
  delayMs: number
  agentId: AgentPersonaId
  x: number
  y: number
  actionLabel: string
  revealElementId?: string
  targetRect?: CursorTargetRect
}

export function pickAgentForElement(element: Pick<CanvasElement, 'type'>): AgentPersonaId {
  if (element.type === 'text') return 'typography'
  if (element.type === 'button') return 'interaction'
  return 'layout'
}

export function buildCanvasChoreography(frame: CanvasFrame, elements: CanvasElement[]): ChoreographyStep[] {
  const steps: ChoreographyStep[] = []
  const stepInterval = elements.length > 8 ? 140 : 200

  steps.push({
    delayMs: 0,
    agentId: 'layout',
    x: frame.x + Math.min(80, frame.width * 0.2),
    y: frame.y + 40,
    actionLabel: `Framing ${frame.name}`,
    targetRect: { x: frame.x, y: frame.y, width: frame.width, height: frame.height }
  })

  elements.forEach((element, index) => {
    const agentId = pickAgentForElement(element)
    const absX = frame.x + element.x
    const absY = frame.y + element.y
    const verb = element.type === 'text' ? 'Writing' : element.type === 'button' ? 'Wiring' : 'Placing'
    steps.push({
      delayMs: 160 + index * stepInterval,
      agentId,
      x: absX + Math.min(element.width * 0.5, 120),
      y: absY + Math.min(element.height * 0.5, 48),
      actionLabel: `${verb} ${element.name}`,
      revealElementId: element.id,
      targetRect: { x: absX, y: absY, width: element.width, height: element.height }
    })
  })

  const finalDelay = 160 + elements.length * stepInterval + 180
  steps.push({
    delayMs: finalDelay,
    agentId: 'polish',
    x: frame.x + frame.width * 0.5,
    y: frame.y + Math.min(frame.height * 0.45, 220),
    actionLabel: 'Polishing spacing & balance',
    targetRect: { x: frame.x, y: frame.y, width: frame.width, height: frame.height }
  })

  return steps
}

export function buildCritiqueChoreography(frame: CanvasFrame, elements: CanvasElement[]): ChoreographyStep[] {
  if (elements.length === 0) {
    return [{
      delayMs: 0,
      agentId: 'polish',
      x: frame.x + frame.width * 0.5,
      y: frame.y + frame.height * 0.4,
      actionLabel: `Polishing ${frame.name}`,
      targetRect: { x: frame.x, y: frame.y, width: frame.width, height: frame.height }
    }]
  }

  return elements.map((element, index) => {
    const absX = frame.x + element.x
    const absY = frame.y + element.y
    const agentId: AgentPersonaId = index % 2 === 0 ? 'polish' : pickAgentForElement(element)
    return {
      delayMs: index * 220,
      agentId,
      x: absX + element.width * 0.5,
      y: absY + element.height * 0.5,
      actionLabel: `Refining ${element.name}`,
      targetRect: { x: absX, y: absY, width: element.width, height: element.height }
    }
  })
}
