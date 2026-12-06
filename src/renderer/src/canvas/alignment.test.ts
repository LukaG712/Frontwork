import { describe, expect, it } from 'vitest'
import type { CanvasElement } from '../../../shared/schema'
import { alignElements, distributeElements } from './alignment'

function makeEl(id: string, x: number, y: number, width = 100, height = 40): CanvasElement {
  return {
    id,
    frameId: 'f1',
    type: 'rectangle',
    name: id,
    x,
    y,
    width,
    height,
    text: '',
    color: '#000000',
    background: '#ffffff'
  }
}

describe('multi-select alignment & distribution', () => {
  it('aligns selected elements to left, center, and right bounds', () => {
    const items = [makeEl('a', 20, 10, 100), makeEl('b', 140, 80, 60)]
    const ids = new Set(['a', 'b'])

    const left = alignElements(items, ids, 'left')
    expect(left.map((e) => e.x)).toEqual([20, 20])

    const right = alignElements(items, ids, 'right')
    expect(right.map((e) => e.x + e.width)).toEqual([200, 200])

    const centered = alignElements(items, ids, 'center')
    expect(centered.map((e) => e.x + e.width / 2)).toEqual([110, 110])
  })

  it('distributes three or more elements evenly along horizontal and vertical axes', () => {
    const items = [makeEl('a', 0, 0, 50, 20), makeEl('b', 60, 15, 50, 20), makeEl('c', 250, 100, 50, 20)]
    const ids = new Set(['a', 'b', 'c'])

    const horiz = distributeElements(items, ids, 'horizontal')
    // Total span 0..300, total widths 150, gap = 75 => x = 0, 125, 250
    expect(horiz.map((e) => e.x)).toEqual([0, 125, 250])

    const vert = distributeElements(items, ids, 'vertical')
    // Total span 0..120, total heights 60, gap = 30 => y = 0, 50, 100
    expect(vert.map((e) => e.y)).toEqual([0, 50, 100])
  })
})
