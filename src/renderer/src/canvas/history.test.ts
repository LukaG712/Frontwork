import { describe, expect, it } from 'vitest'
import { canRedo, canUndo, createHistory, pushHistory, redoHistory, replacePresent, undoHistory } from './history'

describe('canvas history stack', () => {
  it('supports push, undo, redo, and clears future on new edits', () => {
    let state = createHistory('v1')
    expect(canUndo(state)).toBe(false)
    expect(canRedo(state)).toBe(false)

    state = pushHistory(state, 'v2')
    state = pushHistory(state, 'v3')
    expect(state.present).toBe('v3')
    expect(canUndo(state)).toBe(true)

    state = undoHistory(state)
    expect(state.present).toBe('v2')
    expect(canRedo(state)).toBe(true)

    state = redoHistory(state)
    expect(state.present).toBe('v3')

    state = undoHistory(state)
    state = pushHistory(state, 'v2-branch')
    expect(state.present).toBe('v2-branch')
    expect(canRedo(state)).toBe(false)
  })

  it('replaces present without adding undo steps and enforces history limit', () => {
    let state = createHistory(0)
    state = pushHistory(state, 1, 3)
    state = replacePresent(state, 2)
    expect(state.past).toEqual([0])
    expect(state.present).toBe(2)

    state = pushHistory(state, 3, 3)
    state = pushHistory(state, 4, 3)
    state = pushHistory(state, 5, 3)
    expect(state.past).toEqual([2, 3, 4])
    expect(state.present).toBe(5)
  })
})
