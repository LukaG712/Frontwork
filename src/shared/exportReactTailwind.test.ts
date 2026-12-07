import { describe, expect, it } from 'vitest'
import { exportFrameToHtmlCss, exportFrameToNextJs, exportFrameToReactTailwind, generateTokensCss } from './exportReactTailwind'
import type { CanvasElement, CanvasFrame } from './schema'

describe('React + Tailwind exporter', () => {
  it('exports a flex auto-layout frame with bound tokens and prototype navigation', () => {
    const frame: CanvasFrame = {
      id: 'frame-hero',
      name: 'Landing Hero',
      x: 0,
      y: 0,
      width: 1280,
      height: 800,
      background: '#ffffff',
      backgroundTokenId: 'tok-bg',
      layoutMode: 'flex-col',
      gap: 16,
      padding: 24,
      alignItems: 'center',
      justifyContent: 'center'
    }

    const elements: CanvasElement[] = [
      {
        id: 'el-1',
        frameId: 'frame-hero',
        type: 'text',
        name: 'Headline',
        x: 0,
        y: 0,
        width: 400,
        height: 48,
        text: 'Design & Code',
        color: '#000000',
        colorTokenId: 'tok-ink',
        background: 'transparent',
        fontSize: 32,
        fontWeight: '700',
        textAlign: 'center'
      },
      {
        id: 'el-2',
        frameId: 'frame-hero',
        type: 'button',
        name: 'CTA',
        x: 0,
        y: 0,
        width: 160,
        height: 44,
        text: 'Launch',
        color: '#ffffff',
        background: '#6f5be8',
        borderRadius: 12,
        shadow: 'md',
        linkFrameId: 'frame-dashboard'
      }
    ]

    const code = exportFrameToReactTailwind(frame, elements, {
      colorTokens: [
        { id: 'tok-bg', name: 'Surface', value: '#f8f7ff' },
        { id: 'tok-ink', name: 'Ink', value: '#1a1924' }
      ]
    })

    expect(code).toContain('export function LandingHero({ onNavigate }: LandingHeroProps)')
    expect(code).toContain('flex flex-col items-center justify-center gap-4 p-6 w-[1280px] min-h-[800px] bg-[#f8f7ff]')
    expect(code).toContain('text-[#1a1924] text-[32px] font-bold text-center')
    expect(code).toContain('Design &amp; Code')
    expect(code).toContain('rounded-xl')
    expect(code).toContain('shadow-md')
    expect(code).toContain("onClick={() => onNavigate?.('frame-dashboard')}")
  })

  it('generates Tailwind v4 @theme CSS tokens', () => {
    const css = generateTokensCss(
      [{ id: '1', name: 'Brand Violet', value: '#6f5be8' }],
      [{ id: '2', name: 'Space MD', value: 16 }],
      [{ id: '3', name: 'Radius LG', value: 16 }]
    )
    expect(css).toContain('--color-brand-violet: #6f5be8;')
    expect(css).toContain('--spacing-space-md: 16px;')
    expect(css).toContain('--radius-radius-lg: 16px;')
  })

  it('exports Next.js client components and standalone HTML + CSS documents', () => {
    const frame: CanvasFrame = {
      id: 'f1',
      name: 'Pricing',
      x: 0,
      y: 0,
      width: 960,
      height: 600,
      background: '#ffffff'
    }
    const elements: CanvasElement[] = [
      {
        id: 'b1',
        frameId: 'f1',
        type: 'button',
        name: 'Buy',
        x: 40,
        y: 40,
        width: 140,
        height: 44,
        text: 'Upgrade',
        color: '#ffffff',
        background: '#6f5be8',
        linkFrameId: 'f2'
      }
    ]

    const nextCode = exportFrameToNextJs(frame, elements)
    expect(nextCode.startsWith("'use client'")).toBe(true)
    expect(nextCode).toContain('export function Pricing')

    const htmlCode = exportFrameToHtmlCss(frame, elements)
    expect(htmlCode).toContain('<!doctype html>')
    expect(htmlCode).toContain('<title>Pricing</title>')
    expect(htmlCode).toContain('>Upgrade</button>')
  })
})

describe('exportFrameToAstryxReact', () => {
  it('exports Astryx Theme provider and @astryxdesign/core component imports', async () => {
    const { exportFrameToAstryxReact } = await import('./exportReactTailwind')
    const code = exportFrameToAstryxReact(
      { id: 'f1', name: 'Settings Screen', x: 0, y: 0, width: 800, height: 600, background: '#ffffff', layoutMode: 'flex-col', gap: 16, padding: 24 },
      [
        { id: 'e1', frameId: 'f1', type: 'button', name: 'Save', x: 0, y: 0, width: 140, height: 36, text: 'Save changes', color: '#ffffff', background: '#18181b', astryxComponent: 'Button', astryxVariant: 'primary' },
        { id: 'e2', frameId: 'f1', type: 'button', name: 'Status', x: 0, y: 0, width: 100, height: 26, text: 'Active', color: '#18181b', background: '#f4f4f5', astryxComponent: 'Badge', astryxVariant: 'neutral' }
      ],
      { astryxTheme: 'matcha' }
    )
    expect(code).toContain("import { Theme } from '@astryxdesign/core/theme'")
    expect(code).toContain("import { matchaTheme } from '@astryxdesign/theme-matcha/built'")
    expect(code).toContain("import { Button } from '@astryxdesign/core/Button'")
    expect(code).toContain("import { Badge } from '@astryxdesign/core/Badge'")
    expect(code).toContain('<Theme theme={matchaTheme}>')
    expect(code).toContain('<Button label="Save changes" variant="primary" />')
  })
})

describe('exportFrameToSvg', () => {
  it('exports a valid SVG vector representation of a canvas frame', async () => {
    const { exportFrameToSvg } = await import('./exportReactTailwind')
    const svg = exportFrameToSvg(
      { id: 'f1', name: 'Card', x: 0, y: 0, width: 400, height: 240, background: '#111114' },
      [
        { id: 'e1', frameId: 'f1', type: 'rectangle', name: 'Panel', x: 20, y: 20, width: 360, height: 200, text: '', color: '#ffffff', background: '#16161a', borderRadius: 12, borderWidth: 1, borderColor: '#27272a' },
        { id: 'e2', frameId: 'f1', type: 'button', name: 'CTA', x: 40, y: 140, width: 140, height: 40, text: 'Launch', color: '#ffffff', background: '#3b82f6', borderRadius: 8 }
      ]
    )
    expect(svg).toContain('<svg xmlns="http://www.w3.org/2000/svg" width="400" height="240"')
    expect(svg).toContain('fill="#111114"')
    expect(svg).toContain('stroke="#27272a" stroke-width="1"')
    expect(svg).toContain('>Launch</text>')
  })
})
