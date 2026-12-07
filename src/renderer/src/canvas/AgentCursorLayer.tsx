import type { ActiveAgentCursor } from './agentChoreography'

type AgentCursorLayerProps = {
  cursors: ActiveAgentCursor[]
}

export function AgentCursorLayer({ cursors }: AgentCursorLayerProps) {
  if (cursors.length === 0) return null

  return (
    <div className="agent-cursor-layer" aria-live="polite" aria-label="AI design agents working on canvas">
      {cursors.map((cursor) => (
        <div key={cursor.persona.id} className="agent-cursor-group">
          {cursor.targetRect && (
            <div
              className="agent-target-box"
              style={{
                left: cursor.targetRect.x,
                top: cursor.targetRect.y,
                width: cursor.targetRect.width,
                height: cursor.targetRect.height,
                borderColor: cursor.persona.color,
                boxShadow: `0 0 0 1px ${cursor.persona.color}33, 0 0 18px ${cursor.persona.color}28`
              }}
            />
          )}
          <div
            className="agent-cursor"
            style={{
              transform: `translate3d(${Math.round(cursor.x)}px, ${Math.round(cursor.y)}px, 0)`
            }}
          >
            <svg
              className="agent-cursor-arrow"
              width="20"
              height="20"
              viewBox="0 0 20 20"
              fill="none"
              aria-hidden="true"
            >
              <path
                d="M3.2 2.4L16.4 9.2L10.4 11.1L8.4 17.1L3.2 2.4Z"
                fill={cursor.persona.color}
                stroke="#ffffff"
                strokeWidth="1.5"
                strokeLinejoin="round"
              />
            </svg>
            <div className="agent-cursor-badge" style={{ backgroundColor: cursor.persona.color }}>
              <strong>{cursor.persona.name}</strong>
              <span>{cursor.actionLabel}</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  )
}
