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
