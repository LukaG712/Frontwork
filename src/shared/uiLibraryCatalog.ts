import type { LibraryComponent } from './schema'

export type LibraryCategory = 'Buttons' | 'Inputs' | 'Cards' | 'Navigation' | 'Feedback' | 'Typography'

export const LIBRARY_CATEGORIES: LibraryCategory[] = [
  'Buttons',
  'Inputs',
  'Cards',
  'Navigation',
  'Feedback',
  'Typography'
]

export const BUILTIN_UI_LIBRARY: LibraryComponent[] = [
  // Buttons
  {
    id: 'ui-btn-primary',
    name: 'Primary Button',
    category: 'Buttons',
    description: 'High-emphasis call to action',
    type: 'button',
    text: 'Get started',
    width: 152,
    height: 44,
    color: '#ffffff',
    background: '#6f5be8',
    borderRadius: 8,
    fontSize: 13,
    fontWeight: '600'
  },
  {
    id: 'ui-btn-secondary',
    name: 'Secondary Button',
    category: 'Buttons',
    description: 'Subtle tinted action button',
    type: 'button',
    text: 'Learn more',
    width: 144,
    height: 44,
    color: '#4e3ec2',
    background: '#f1eeff',
    borderRadius: 8,
    fontSize: 13,
    fontWeight: '600'
  },
  {
    id: 'ui-btn-outline',
    name: 'Outline Button',
    category: 'Buttons',
    description: 'Neutral bordered button',
    type: 'button',
    text: 'Cancel',
    width: 120,
    height: 40,
    color: '#292735',
    background: '#ffffff',
    borderRadius: 8,
    fontSize: 13,
    fontWeight: '500'
  },
  {
    id: 'ui-btn-destructive',
    name: 'Destructive Button',
    category: 'Buttons',
    description: 'Dangerous or irreversible action',
    type: 'button',
    text: 'Delete project',
    width: 152,
    height: 42,
    color: '#ffffff',
    background: '#d64545',
    borderRadius: 8,
    fontSize: 13,
    fontWeight: '600'
  },

  // Inputs
  {
    id: 'ui-input-text',
    name: 'Text Input',
    category: 'Inputs',
    description: 'Single-line form input field',
    type: 'button',
    text: 'name@company.com',
    width: 260,
    height: 42,
    color: '#888794',
    background: '#ffffff',
    borderRadius: 8,
    fontSize: 13,
    fontWeight: '400'
  },
  {
    id: 'ui-input-search',
    name: 'Search Bar',
    category: 'Inputs',
    description: 'Compact search input with icon hint',
    type: 'button',
    text: '⌕  Search components…',
    width: 280,
    height: 40,
    color: '#7d7c89',
    background: '#f5f4f8',
    borderRadius: 10,
    fontSize: 13,
    fontWeight: '400'
  },

  // Cards
  {
    id: 'ui-card-surface',
    name: 'Soft Card',
    category: 'Cards',
    description: 'Tinted feature surface container',
    type: 'rectangle',
    text: '',
    width: 260,
    height: 160,
    color: '#292735',
    background: '#f3f0ff',
    borderRadius: 14
  },
  {
    id: 'ui-card-elevated',
    name: 'Elevated Panel',
    category: 'Cards',
    description: 'Clean white panel for metrics or forms',
    type: 'rectangle',
    text: '',
    width: 300,
    height: 180,
    color: '#292735',
    background: '#ffffff',
    borderRadius: 12
  },
  {
    id: 'ui-card-dark',
    name: 'Dark Feature Card',
    category: 'Cards',
    description: 'High-contrast dark showcase container',
    type: 'rectangle',
    text: '',
    width: 280,
    height: 168,
    color: '#ffffff',
    background: '#1f1e29',
    borderRadius: 16
  },

  // Navigation
  {
    id: 'ui-nav-bar',
    name: 'Top Navbar Surface',
    category: 'Navigation',
    description: 'Full-width header navigation bar',
    type: 'rectangle',
    text: '',
    width: 720,
    height: 60,
    color: '#292735',
    background: '#ffffff',
    borderRadius: 10
  },
  {
    id: 'ui-nav-tab',
    name: 'Active Tab Pill',
    category: 'Navigation',
    description: 'Selected pill tab item',
    type: 'button',
    text: 'Overview',
    width: 112,
    height: 34,
    color: '#5a46d6',
    background: '#efeaff',
    borderRadius: 9999,
    fontSize: 12,
    fontWeight: '600'
  },

  // Feedback
  {
    id: 'ui-badge-brand',
    name: 'Status Pill',
    category: 'Feedback',
    description: 'Compact release or status badge',
    type: 'button',
    text: '●  NEW RELEASE',
    width: 128,
    height: 28,
    color: '#5f4bd8',
    background: '#f2efff',
    borderRadius: 9999,
    fontSize: 11,
    fontWeight: '700'
  },
  {
    id: 'ui-alert-success',
    name: 'Success Banner',
    category: 'Feedback',
    description: 'Positive confirmation callout',
    type: 'button',
    text: '✓  Changes saved and synced locally',
    width: 320,
    height: 44,
    color: '#1b6b49',
    background: '#eafaf2',
    borderRadius: 8,
    fontSize: 12,
    fontWeight: '500'
  },

  // Typography
  {
    id: 'ui-type-hero',
    name: 'Hero Headline',
    category: 'Typography',
    description: 'Display title for landing sections',
    type: 'text',
    text: 'Design visually, ship real code.',
    width: 380,
    height: 56,
    color: '#22212b',
    background: 'transparent',
    fontSize: 32,
    fontWeight: '700'
  },
  {
    id: 'ui-type-section',
    name: 'Section Heading',
    category: 'Typography',
    description: 'Medium section heading',
    type: 'text',
    text: 'Built for modern teams',
    width: 280,
    height: 40,
    color: '#292735',
    background: 'transparent',
    fontSize: 22,
    fontWeight: '700'
  },
  {
    id: 'ui-type-body',
    name: 'Body Paragraph',
    category: 'Typography',
    description: 'Readable supporting description copy',
    type: 'text',
    text: 'Connect your visual canvas directly to your React + Vite + Tailwind repository with reviewable diffs.',
    width: 360,
    height: 64,
    color: '#6b6a75',
    background: 'transparent',
    fontSize: 14,
    fontWeight: '400'
  }
]
