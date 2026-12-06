// @vitest-environment node
import { describe, expect, it } from 'vitest'
import { patchJsxElement } from './tailwindPatcher'

const SAMPLE_TSX = `// Keep this comment intact
export function HeroCard({ count }: { count: number }) {
  return (
    <section className="flex flex-col p-4 bg-white rounded-md">
      <h1 className="text-xl font-bold text-slate-900">Hello World</h1>
      <button className={cn('px-4 py-2 bg-indigo-600 text-white', count > 0 && 'ring-2')}>
        Click me
      </button>
      <p>Items: {count}</p>
      <div />
    </section>
  )
}
`

describe('patchJsxElement', () => {
  it('merges conflicting Tailwind classes on static className and preserves comments/formatting', () => {
    const result = patchJsxElement(SAMPLE_TSX, {
      line: 4,
      column: 4,
      classChanges: ['p-8', 'bg-[#6f5be8]', 'rounded-xl']
    })

    expect(result.ok).toBe(true)
    if (!result.ok) return
    expect(result.code).toContain('// Keep this comment intact')
    expect(result.code).toContain('className="flex flex-col p-8 bg-[#6f5be8] rounded-xl"')
    expect(result.code).not.toContain('p-4')
    expect(result.code).not.toContain('bg-white')
  })

  it('patches cn() string literal base classes and static text content', () => {
    const result = patchJsxElement(SAMPLE_TSX, {
      line: 6,
      column: 6,
      classChanges: ['bg-emerald-600'],
      textContent: 'Get Started'
    })

    expect(result.ok).toBe(true)
    if (!result.ok) return
    expect(result.code).toContain("cn('px-4 py-2 text-white bg-emerald-600', count > 0 && 'ring-2')")
    expect(result.code).toContain('>Get Started</button>')
  })

  it('inserts className on an element that does not have one yet', () => {
    const result = patchJsxElement(SAMPLE_TSX, {
      line: 10,
      column: 6,
      classChanges: ['w-12', 'h-12', 'bg-slate-200']
    })

    expect(result.ok).toBe(true)
    if (!result.ok) return
    expect(result.code).toContain('<div className="w-12 h-12 bg-slate-200" />')
  })

  it('safely refuses to overwrite dynamic JSX text expressions', () => {
    const result = patchJsxElement(SAMPLE_TSX, {
      line: 9,
      column: 6,
      textContent: 'Static override'
    })

    expect(result.ok).toBe(false)
    if (result.ok) return
    expect(result.error).toContain('dynamic JSX expression')
  })
})
