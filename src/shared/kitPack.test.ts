import { describe, expect, it } from 'vitest'
import { buildKitPackFromLibrary, normalizeKitPack } from './kitPack'

describe('kitPack', () => {
  it('normalizes a valid .frontwork-kit.json pack', () => {
    const pack = normalizeKitPack({
      format: 'frontwork-kit-v1',
      id: 'obsidian-saas',
      name: 'Obsidian SaaS',
      description: 'Dark pro SaaS kit',
      version: '1.0.0',
      category: 'SaaS',
      components: [
        { name: 'Primary CTA', type: 'button', text: 'Deploy', width: 160, height: 42, color: '#fff', background: '#3b82f6' }
      ],
      tokens: [
        { name: 'Accent Blue', value: '#3b82f6' }
      ]
    })
    expect(pack.id).toBe('obsidian-saas')
    expect(pack.components).toHaveLength(1)
    expect(pack.components[0].type).toBe('button')
    expect(pack.tokens).toHaveLength(1)
  })

  it('rejects empty or invalid packs', () => {
    expect(() => normalizeKitPack(null)).toThrow(/JSON object/)
    expect(() => normalizeKitPack({ name: 'Empty', components: [], tokens: [] })).toThrow(/at least one/)
  })

  it('round-trips a local library into a portable kit pack', () => {
    const exported = buildKitPackFromLibrary(
      'My Custom Kit',
      [{ id: 'c1', name: 'Card', type: 'rectangle', text: '', width: 300, height: 180, color: '#fff', background: '#16161a' }],
      [{ id: 't1', name: 'Ink', value: '#111114' }]
    )
    const parsed = normalizeKitPack(JSON.parse(JSON.stringify(exported)))
    expect(parsed.name).toBe('My Custom Kit')
    expect(parsed.components[0].name).toBe('Card')
    expect(parsed.tokens[0].value).toBe('#111114')
  })
})
