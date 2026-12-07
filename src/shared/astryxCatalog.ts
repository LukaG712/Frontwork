import type { AstryxThemeId, LibraryComponent } from './schema'

export type AstryxThemeMeta = {
  id: AstryxThemeId
  name: string
  packageName: string
  exportName: string
  description: string
  defaultMode: 'light' | 'dark'
  tokens: {
    accent: string
    surface: string
    canvas: string
    text: string
    muted: string
    border: string
  }
}

export const ASTRYX_THEMES: AstryxThemeMeta[] = [
  {
    id: 'neutral',
    name: 'Neutral',
    packageName: '@astryxdesign/theme-neutral',
    exportName: 'neutralTheme',
    description: 'Clean, muted studio defaults with crisp ink contrast.',
    defaultMode: 'light',
    tokens: { accent: '#18181b', surface: '#ffffff', canvas: '#f4f4f5', text: '#18181b', muted: '#71717a', border: '#e4e4e7' }
  },
  {
    id: 'matcha',
    name: 'Matcha',
    packageName: '@astryxdesign/theme-matcha',
    exportName: 'matchaTheme',
    description: 'Calm botanical greens on warm porcelain surfaces.',
    defaultMode: 'light',
    tokens: { accent: '#4a7c59', surface: '#fcfdf9', canvas: '#f1f5ec', text: '#1e2b22', muted: '#607265', border: '#d9e4d3' }
  },
  {
    id: 'butter',
    name: 'Butter',
    packageName: '@astryxdesign/theme-butter',
    exportName: 'butterTheme',
    description: 'Warm sunlit cream surfaces with amber-gold accents.',
    defaultMode: 'light',
    tokens: { accent: '#c98a14', surface: '#fffdf7', canvas: '#fbf5e4', text: '#2c2416', muted: '#7a6d56', border: '#eadec2' }
  },
  {
    id: 'chocolate',
    name: 'Chocolate',
    packageName: '@astryxdesign/theme-chocolate',
    exportName: 'chocolateTheme',
    description: 'Rich espresso surfaces and warm caramel highlights.',
    defaultMode: 'dark',
    tokens: { accent: '#c07a4b', surface: '#261d19', canvas: '#1b1411', text: '#f6ede6', muted: '#b29b8e', border: '#3d2f28' }
  },
  {
    id: 'stone',
    name: 'Stone',
    packageName: '@astryxdesign/theme-stone',
    exportName: 'stoneTheme',
    description: 'Architectural warm grays with understated contrast.',
    defaultMode: 'light',
    tokens: { accent: '#57534e', surface: '#fafaf9', canvas: '#f5f5f4', text: '#1c1917', muted: '#78716c', border: '#e7e5e4' }
  },
  {
    id: 'gothic',
    name: 'Gothic',
    packageName: '@astryxdesign/theme-gothic',
    exportName: 'gothicTheme',
    description: 'High-contrast obsidian dark mode with crimson-violet edge.',
    defaultMode: 'dark',
    tokens: { accent: '#9f4cf0', surface: '#18161f', canvas: '#0f0e14', text: '#f3f1fa', muted: '#9994ad', border: '#2f2b3d' }
  },
  {
    id: 'y2k',
    name: 'Y2K',
    packageName: '@astryxdesign/theme-y2k',
    exportName: 'y2kTheme',
    description: 'Playful cyber-chrome silver with electric cobalt accents.',
    defaultMode: 'light',
    tokens: { accent: '#2563eb', surface: '#f8fbff', canvas: '#e8f0fe', text: '#0f172a', muted: '#526480', border: '#bfd4f8' }
  }
]

export type AstryxCategory = 'Actions' | 'Inputs' | 'Data Display' | 'Feedback' | 'Navigation' | 'Layout'

export type AstryxCatalogItem = LibraryComponent & {
  category: AstryxCategory
  astryxComponent: string
  astryxVariant?: string
  description: string
}

export const ASTRYX_CATEGORIES: AstryxCategory[] = [
  'Actions',
  'Inputs',
  'Data Display',
  'Feedback',
  'Navigation',
  'Layout'
]

export const ASTRYX_COMPONENT_KIT: AstryxCatalogItem[] = [
  {
    id: 'astryx-button-primary',
    name: 'Astryx Primary Button',
    category: 'Actions',
    astryxComponent: 'Button',
    astryxVariant: 'primary',
    description: '@astryxdesign/core/Button (primary)',
    type: 'button',
    text: 'Continue',
    width: 148,
    height: 36,
    color: '#ffffff',
    background: '#18181b',
    fontSize: 13,
    fontWeight: '600',
    borderRadius: 8
  },
  {
    id: 'astryx-button-secondary',
    name: 'Astryx Secondary Button',
    category: 'Actions',
    astryxComponent: 'Button',
    astryxVariant: 'secondary',
    description: '@astryxdesign/core/Button (secondary)',
    type: 'button',
    text: 'Cancel',
    width: 120,
    height: 36,
    color: '#18181b',
    background: '#f4f4f5',
    fontSize: 13,
    fontWeight: '600',
    borderRadius: 8
  },
  {
    id: 'astryx-button-group',
    name: 'Astryx Action Bar',
    category: 'Actions',
    astryxComponent: 'ButtonGroup',
    description: '@astryxdesign/core/ButtonGroup',
    type: 'button',
    text: 'Save · Publish',
    width: 184,
    height: 36,
    color: '#18181b',
    background: '#ececf0',
    fontSize: 12,
    fontWeight: '600',
    borderRadius: 8
  },
  {
    id: 'astryx-text-input',
    name: 'Astryx TextInput',
    category: 'Inputs',
    astryxComponent: 'TextInput',
    description: '@astryxdesign/core/TextInput',
    type: 'button',
    text: 'name@company.com',
    width: 280,
    height: 38,
    color: '#71717a',
    background: '#ffffff',
    fontSize: 13,
    fontWeight: '400',
    borderRadius: 8
  },
  {
    id: 'astryx-search-input',
    name: 'Astryx SearchInput',
    category: 'Inputs',
    astryxComponent: 'SearchInput',
    description: '@astryxdesign/core/SearchInput',
    type: 'button',
    text: '⌕ Search workspace…',
    width: 260,
    height: 36,
    color: '#71717a',
    background: '#f4f4f5',
    fontSize: 12,
    fontWeight: '400',
    borderRadius: 999
  },
  {
    id: 'astryx-switch',
    name: 'Astryx Switch',
    category: 'Inputs',
    astryxComponent: 'Switch',
    description: '@astryxdesign/core/Switch',
    type: 'button',
    text: '● Notifications On',
    width: 180,
    height: 32,
    color: '#18181b',
    background: '#e4e4e7',
    fontSize: 12,
    fontWeight: '500',
    borderRadius: 999
  },
  {
    id: 'astryx-badge',
    name: 'Astryx Badge',
    category: 'Data Display',
    astryxComponent: 'Badge',
    astryxVariant: 'neutral',
    description: '@astryxdesign/core/Badge',
    type: 'button',
    text: 'Active · v0.7',
    width: 108,
    height: 26,
    color: '#3f3f46',
    background: '#f4f4f5',
    fontSize: 11,
    fontWeight: '600',
    borderRadius: 999
  },
  {
    id: 'astryx-avatar',
    name: 'Astryx Avatar',
    category: 'Data Display',
    astryxComponent: 'Avatar',
    description: '@astryxdesign/core/Avatar',
    type: 'button',
    text: 'LG',
    width: 44,
    height: 44,
    color: '#ffffff',
    background: '#6f5be8',
    fontSize: 14,
    fontWeight: '700',
    borderRadius: 999
  },
  {
    id: 'astryx-card',
    name: 'Astryx Card',
    category: 'Layout',
    astryxComponent: 'Card',
    description: '@astryxdesign/core/Card',
    type: 'rectangle',
    text: '',
    width: 320,
    height: 200,
    color: '#18181b',
    background: '#ffffff',
    borderRadius: 12
  },
  {
    id: 'astryx-clickable-card',
    name: 'Astryx ClickableCard',
    category: 'Layout',
    astryxComponent: 'ClickableCard',
    description: '@astryxdesign/core/ClickableCard',
    type: 'button',
    text: 'Interactive Feature Card →',
    width: 300,
    height: 112,
    color: '#18181b',
    background: '#fafafa',
    fontSize: 14,
    fontWeight: '600',
    borderRadius: 12
  },
  {
    id: 'astryx-banner',
    name: 'Astryx Banner',
    category: 'Feedback',
    astryxComponent: 'Banner',
    description: '@astryxdesign/core/Banner',
    type: 'button',
    text: 'ℹ System update available — review release notes',
    width: 460,
    height: 44,
    color: '#1e3a8a',
    background: '#eff6ff',
    fontSize: 12,
    fontWeight: '500',
    borderRadius: 10
  },
  {
    id: 'astryx-alert-dialog',
    name: 'Astryx AlertDialog',
    category: 'Feedback',
    astryxComponent: 'AlertDialog',
    description: '@astryxdesign/core/AlertDialog',
    type: 'rectangle',
    text: '',
    width: 380,
    height: 210,
    color: '#18181b',
    background: '#ffffff',
    borderRadius: 14
  },
  {
    id: 'astryx-tabs',
    name: 'Astryx Tabs',
    category: 'Navigation',
    astryxComponent: 'Tabs',
    description: '@astryxdesign/core/Tabs',
    type: 'button',
    text: 'Overview   ·   Activity   ·   Settings',
    width: 320,
    height: 36,
    color: '#27272a',
    background: '#f4f4f5',
    fontSize: 12,
    fontWeight: '600',
    borderRadius: 8
  },
  {
    id: 'astryx-breadcrumbs',
    name: 'Astryx Breadcrumbs',
    category: 'Navigation',
    astryxComponent: 'Breadcrumbs',
    description: '@astryxdesign/core/Breadcrumbs',
    type: 'text',
    text: 'Workspace / Projects / Design System',
    width: 280,
    height: 28,
    color: '#71717a',
    background: 'transparent',
    fontSize: 12,
    fontWeight: '500'
  },
  {
    id: 'astryx-top-nav',
    name: 'Astryx TopNav',
    category: 'Navigation',
    astryxComponent: 'TopNav',
    description: '@astryxdesign/core/TopNav',
    type: 'rectangle',
    text: '',
    width: 680,
    height: 56,
    color: '#18181b',
    background: '#ffffff',
    borderRadius: 10
  },
  {
    id: 'astryx-heading',
    name: 'Astryx Heading',
    category: 'Data Display',
    astryxComponent: 'Text',
    description: '@astryxdesign/core/Text (heading)',
    type: 'text',
    text: 'Built with Astryx Design System',
    width: 420,
    height: 44,
    color: '#18181b',
    background: 'transparent',
    fontSize: 28,
    fontWeight: '700'
  }
]
