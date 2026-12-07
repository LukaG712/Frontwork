import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { fireEvent, render, screen } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { normalizeKitPack } from '../../../shared/kitPack'
import {
  resolveStudioComponent,
  STUDIO_ALL_COMPONENTS,
  STUDIO_BASE_COMPONENTS,
  STUDIO_BLOCK_COMPONENTS,
  STUDIO_CHART_COMPONENTS
} from '../../../shared/studioCatalog'
import { StudioElementRenderer } from './StudioElementRenderer'

describe('StudioElementRenderer (BoardUI-faithful Studio Kit)', () => {
  it('renders all 88 Studio components (50 Base + 19 Blocks + 19 Charts) in canvas and preview modes', () => {
    expect(STUDIO_BASE_COMPONENTS).toHaveLength(50)
    expect(STUDIO_BLOCK_COMPONENTS).toHaveLength(19)
    expect(STUDIO_CHART_COMPONENTS).toHaveLength(19)
    expect(STUDIO_ALL_COMPONENTS).toHaveLength(88)

    for (const kind of STUDIO_ALL_COMPONENTS) {
      const item = {
        name: `Test ${kind}`,
        text: 'Sample Label',
        width: 320,
        height: 160,
        studioComponent: kind
      }

      const canvasRender = render(<StudioElementRenderer item={item} />)
      expect(canvasRender.container.firstElementChild?.classList.contains('sk-root')).toBe(true)
      expect(canvasRender.container.innerHTML.length).toBeGreaterThan(40)
      canvasRender.unmount()

      const previewRender = render(<StudioElementRenderer item={item} preview />)
      expect(previewRender.container.firstElementChild?.classList.contains('sk-preview-scaler')).toBe(true)
      previewRender.unmount()
    }
  })

  it('wires all 88 Base, Block, and Chart components in frontwork-studio.frontwork-kit.json', () => {
    const raw = JSON.parse(
      readFileSync(join(process.cwd(), 'kits', 'frontwork-studio.frontwork-kit.json'), 'utf-8')
    )
    const pack = normalizeKitPack(raw)
    const nonFoundations = pack.components.filter((c) => c.category !== 'Frontwork Studio · Foundations')
    expect(nonFoundations).toHaveLength(88)

    const seenKinds = new Set<string>()
    for (const comp of nonFoundations) {
      expect(comp.studioComponent).toBeTruthy()
      const resolved = resolveStudioComponent(comp)
      expect(resolved).toBe(comp.studioComponent)
      seenKinds.add(resolved!)
    }
    expect(seenKinds.size).toBe(88)
  })

  it('resolves legacy Studio component names across Base, Blocks, and Charts', () => {
    expect(resolveStudioComponent({ name: 'Studio · Command Palette' })).toBe('command-palette')
    expect(resolveStudioComponent({ name: 'Studio · Primary Button copy' })).toBe('button')
    expect(resolveStudioComponent({ name: 'Studio · KPI Metric Strip' })).toBe('kpi-strip')
    expect(resolveStudioComponent({ name: 'Studio · Cash-Flow Sankey' })).toBe('cashflow-sankey')
    expect(resolveStudioComponent({ name: 'Custom User Card' })).toBeUndefined()
  })

  it('supports interactive controls in prototype mode', () => {
    const onClick = vi.fn()
    render(
      <StudioElementRenderer
        item={{ name: 'Studio · Primary Button', text: 'Ship it', width: 168, height: 38, studioComponent: 'button' }}
        interactive
        onClick={onClick}
      />
    )
    fireEvent.click(screen.getByRole('button', { name: 'Ship it' }))
    expect(onClick).toHaveBeenCalledTimes(1)

    const { unmount } = render(
      <StudioElementRenderer
        item={{ name: 'Studio · Stepper Number Input', width: 200, height: 64, studioComponent: 'number-field' }}
        interactive
      />
    )
    expect(screen.getByText('5')).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: 'Increase' }))
    expect(screen.getByText('6')).toBeTruthy()
    unmount()
  })
})
