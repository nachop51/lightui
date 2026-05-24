/**
 * Sidebar navigation config. Hand-authored over content frontmatter so we
 * control ordering and can insert dividers / "Getting Started" pages that
 * aren't part of the components collection.
 */

export interface NavItem {
  /** Display label. */
  label: string
  /** URL path, e.g. '/components/button'. */
  href: string
  /** Optional badge text (e.g. "New", "Beta"). */
  badge?: string
}

export interface NavGroup {
  label: string
  items: NavItem[]
}

const componentItem = (slug: string, label?: string): NavItem => ({
  label: label ?? slug.split('-').map((w) => w[0]!.toUpperCase() + w.slice(1)).join(' '),
  href: `/components/${slug}`,
})

export const SIDEBAR: NavGroup[] = [
  {
    label: 'Getting Started',
    items: [
      { label: 'Introduction', href: '/' },
      { label: 'Installation', href: '/docs/installation' },
      { label: 'Provider', href: '/docs/provider' },
      { label: 'Theming', href: '/docs/theming' },
      { label: 'Dark Mode', href: '/docs/dark-mode' },
    ],
  },
  {
    label: 'Layout',
    items: [
      componentItem('card'),
      componentItem('separator'),
      componentItem('skeleton'),
    ],
  },
  {
    label: 'Buttons',
    items: [
      componentItem('button'),
      componentItem('button-group'),
      componentItem('copy-button'),
    ],
  },
  {
    label: 'Forms',
    items: [
      componentItem('input'),
      componentItem('textarea'),
      componentItem('label'),
      componentItem('checkbox'),
      componentItem('radio-group'),
      componentItem('switch'),
      componentItem('select'),
      componentItem('segmented-control'),
    ],
  },
  {
    label: 'Date & Time',
    items: [
      componentItem('calendar'),
      componentItem('date-input'),
      componentItem('date-picker'),
      componentItem('date-range-input'),
      componentItem('date-range-picker'),
      componentItem('time-input'),
      componentItem('time-picker'),
      componentItem('time-range-picker'),
    ],
  },
  {
    label: 'Overlays',
    items: [
      componentItem('dialog'),
      componentItem('alert-dialog', 'Alert Dialog'),
      componentItem('sheet'),
      componentItem('drawer'),
      componentItem('popover'),
      componentItem('tooltip'),
      componentItem('dropdown-menu', 'Dropdown Menu'),
      componentItem('command'),
    ],
  },
  {
    label: 'Navigation',
    items: [
      componentItem('tabs'),
      componentItem('accordion'),
      componentItem('breadcrumb'),
    ],
  },
  {
    label: 'Feedback',
    items: [
      componentItem('alert'),
      componentItem('badge'),
      componentItem('kbd', 'Kbd'),
      componentItem('progress'),
      componentItem('theme-switcher', 'Theme Switcher'),
      componentItem('toast'),
    ],
  },
  {
    label: 'Data',
    items: [
      componentItem('table'),
      componentItem('code-block', 'Code Block'),
    ],
  },
]

/** Flat ordered list of all navigable items (for prev/next links + ⌘K). */
export const FLAT_NAV: NavItem[] = SIDEBAR.flatMap((g) => g.items)

export function findNavIndex(href: string): number {
  return FLAT_NAV.findIndex((i) => i.href === href)
}
