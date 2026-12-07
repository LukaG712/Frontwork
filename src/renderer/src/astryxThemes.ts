import type { DefinedTheme } from '@astryxdesign/core/theme'
import { butterTheme } from '@astryxdesign/theme-butter/built'
import { chocolateTheme } from '@astryxdesign/theme-chocolate/built'
import { gothicTheme } from '@astryxdesign/theme-gothic/built'
import { matchaTheme } from '@astryxdesign/theme-matcha/built'
import { neutralTheme } from '@astryxdesign/theme-neutral/built'
import { stoneTheme } from '@astryxdesign/theme-stone/built'
import { y2kTheme } from '@astryxdesign/theme-y2k/built'
import type { AstryxThemeId } from '../../shared/schema'

const THEME_MAP: Record<AstryxThemeId, DefinedTheme> = {
  neutral: neutralTheme,
  matcha: matchaTheme,
  butter: butterTheme,
  chocolate: chocolateTheme,
  stone: stoneTheme,
  gothic: gothicTheme,
  y2k: y2kTheme
}

export function getAstryxTheme(id: AstryxThemeId = 'neutral'): DefinedTheme {
  return THEME_MAP[id] ?? neutralTheme
}
