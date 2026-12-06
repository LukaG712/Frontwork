import type { CanvasElement, CanvasFrame, ColorToken, ImageFit, LibraryComponent } from '../../../shared/schema'

type InspectorPanelProps = {
  selectedElement?: CanvasElement
  selectedFrame?: CanvasFrame
  frameCount: number
  colorTokens?: ColorToken[]
  onUpdateElement: (id: string, changes: Partial<CanvasElement>) => void
  onUpdateFrame: (id: string, changes: Partial<CanvasFrame>) => void
  onDeleteSelection: () => void
  onDuplicateSelection: () => void
  onSaveComponent?: (component: Omit<LibraryComponent, 'id'>) => void
}

function updateDimension(value: string, update: (value: number) => void, allowZero = false) {
  const dimension = Number(value)
  if (Number.isFinite(dimension) && (allowZero ? dimension >= 0 : dimension > 0)) {
    update(Math.round(dimension))
  }
}

function getElementIcon(type: CanvasElement['type']) {
  if (type === 'text') return 'T'
  if (type === 'button') return '▰'
  if (type === 'image') return '◪'
  return '□'
}

export function InspectorPanel({
  selectedElement,
  selectedFrame,
  frameCount,
  colorTokens,
  onUpdateElement,
  onUpdateFrame,
  onDeleteSelection,
  onDuplicateSelection,
  onSaveComponent
}: InspectorPanelProps) {
  return (
    <aside className="canvas-panel canvas-inspector-panel" aria-label="Properties">
      <div className="canvas-panel-heading"><span>Properties</span></div>
      {selectedElement ? (
        <div className="canvas-inspector-fields">
          <div className="canvas-selection-label">
            <span className="canvas-property-icon">{getElementIcon(selectedElement.type)}</span>
            {selectedElement.name}
          </div>

          <label className="canvas-field canvas-field-stack">
            <span>Layer name</span>
            <input
              aria-label="Layer name"
              value={selectedElement.name}
              onChange={(event) => onUpdateElement(selectedElement.id, { name: event.target.value })}
            />
          </label>

          {selectedElement.type !== 'rectangle' && selectedElement.type !== 'image' && (
            <label className="canvas-field canvas-field-stack">
              <span>Text</span>
              <textarea
                value={selectedElement.text}
                onChange={(event) => onUpdateElement(selectedElement.id, { text: event.target.value })}
                rows={3}
              />
            </label>
          )}

          {selectedElement.type === 'image' && (
            <label className="canvas-field">
              <span>Image fit</span>
              <select
                aria-label="Image fit"
                value={selectedElement.imageFit ?? 'cover'}
                onChange={(event) => onUpdateElement(selectedElement.id, { imageFit: event.target.value as ImageFit })}
              >
                <option value="cover">Cover</option>
                <option value="contain">Contain</option>
              </select>
            </label>
          )}

          {colorTokens && colorTokens.length > 0 && selectedElement.type !== 'image' && (
            <label className="canvas-field">
              <span>{selectedElement.type === 'text' ? 'Apply color token to text' : 'Apply color token to fill'}</span>
              <select
                aria-label={selectedElement.type === 'text' ? 'Apply color token to text' : 'Apply color token to fill'}
                value=""
                onChange={(event) => {
                  const token = colorTokens.find((item) => item.id === event.target.value)
                  if (token) {
                    onUpdateElement(
                      selectedElement.id,
                      selectedElement.type === 'text' ? { color: token.value } : { background: token.value }
                    )
                  }
                }}
              >
                <option value="">Choose a token</option>
                {colorTokens.map((token) => <option value={token.id} key={token.id}>{token.name}</option>)}
              </select>
            </label>
          )}

          <div className="canvas-field-grid">
            <label className="canvas-field">
              <span>X</span>
              <input
                type="number"
                min="0"
                value={selectedElement.x}
                onChange={(event) => updateDimension(event.target.value, (x) => onUpdateElement(selectedElement.id, { x }), true)}
              />
            </label>
            <label className="canvas-field">
              <span>Y</span>
              <input
                type="number"
                min="0"
                value={selectedElement.y}
                onChange={(event) => updateDimension(event.target.value, (y) => onUpdateElement(selectedElement.id, { y }), true)}
              />
            </label>
          </div>

          <div className="canvas-field-grid">
            <label className="canvas-field">
              <span>Width</span>
              <input
                type="number"
                min="1"
                value={selectedElement.width}
                onChange={(event) => updateDimension(event.target.value, (width) => onUpdateElement(selectedElement.id, { width }))}
              />
            </label>
            <label className="canvas-field">
              <span>Height</span>
              <input
                type="number"
                min="1"
                value={selectedElement.height}
                onChange={(event) => updateDimension(event.target.value, (height) => onUpdateElement(selectedElement.id, { height }))}
              />
            </label>
          </div>

          <label className="canvas-field">
            <span>Opacity ({Math.round((selectedElement.opacity ?? 1) * 100)}%)</span>
            <input
              aria-label="Opacity"
              type="range"
              min="0"
              max="100"
              value={Math.round((selectedElement.opacity ?? 1) * 100)}
              onChange={(event) => onUpdateElement(selectedElement.id, { opacity: Number(event.target.value) / 100 })}
            />
          </label>

          {selectedElement.type !== 'image' && (
            <label className="canvas-field canvas-color-field">
              <span>Text color</span>
              <input
                type="color"
                value={selectedElement.color}
                onChange={(event) => onUpdateElement(selectedElement.id, { color: event.target.value })}
              />
            </label>
          )}

          {selectedElement.type !== 'text' && (
            <label className="canvas-field canvas-color-field">
              <span>Fill</span>
              <input
                type="color"
                value={selectedElement.background === 'transparent' ? '#ffffff' : selectedElement.background}
                onChange={(event) => onUpdateElement(selectedElement.id, { background: event.target.value })}
              />
            </label>
          )}

          <button className="canvas-save-component" onClick={onDuplicateSelection}>Duplicate layer</button>

          {onSaveComponent && (
            <button
              className="canvas-save-component"
              onClick={() => onSaveComponent({
                name: selectedElement.name,
                type: selectedElement.type,
                text: selectedElement.text,
                width: selectedElement.width,
                height: selectedElement.height,
                color: selectedElement.color,
                background: selectedElement.background,
                imageUrl: selectedElement.imageUrl,
                imageFit: selectedElement.imageFit
              })}
            >
              Save as library component
            </button>
          )}

          <button className="canvas-delete-button" onClick={onDeleteSelection}>
            Delete layer <span aria-hidden="true">⌫</span>
          </button>
        </div>
      ) : selectedFrame ? (
        <div className="canvas-inspector-fields">
          <div className="canvas-selection-label">
            <span className="canvas-property-icon">▱</span>Frame
          </div>
          <label className="canvas-field canvas-field-stack">
            <span>Name</span>
            <input
              value={selectedFrame.name}
              onChange={(event) => onUpdateFrame(selectedFrame.id, { name: event.target.value })}
            />
          </label>
          <div className="canvas-field-grid">
            <label className="canvas-field">
              <span>Width</span>
              <input
                type="number"
                min="1"
                value={selectedFrame.width}
                onChange={(event) => updateDimension(event.target.value, (width) => onUpdateFrame(selectedFrame.id, { width }))}
              />
            </label>
            <label className="canvas-field">
              <span>Height</span>
              <input
                type="number"
                min="1"
                value={selectedFrame.height}
                onChange={(event) => updateDimension(event.target.value, (height) => onUpdateFrame(selectedFrame.id, { height }))}
              />
            </label>
          </div>
          <label className="canvas-field canvas-color-field">
            <span>Background</span>
            <input
              type="color"
              value={selectedFrame.background}
              onChange={(event) => onUpdateFrame(selectedFrame.id, { background: event.target.value })}
            />
          </label>
          {colorTokens && colorTokens.length > 0 && (
            <label className="canvas-field">
              <span>Apply color token to frame</span>
              <select
                aria-label="Apply color token to frame"
                value=""
                onChange={(event) => {
                  const token = colorTokens.find((item) => item.id === event.target.value)
                  if (token) onUpdateFrame(selectedFrame.id, { background: token.value })
                }}
              >
                <option value="">Choose a token</option>
                {colorTokens.map((token) => <option value={token.id} key={token.id}>{token.name}</option>)}
              </select>
            </label>
          )}
          <button className="canvas-delete-button" onClick={onDeleteSelection} disabled={frameCount <= 1}>
            Delete frame <span aria-hidden="true">⌫</span>
          </button>
        </div>
      ) : (
        <p className="canvas-inspector-empty">Select a frame or layer to edit its properties.</p>
      )}
    </aside>
  )
}
