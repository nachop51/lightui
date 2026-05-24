import * as React from 'react'
import { cn } from '../../utils/cn.ts'
import { useTheme, type Theme } from '../../provider/theme.tsx'
import { useComponentDefaults } from '../../provider/defaults.tsx'
import type { SlotsToClasses } from '../../utils/types.ts'
import { Button, type ButtonProps } from '../button/button.tsx'
import {
  DropdownMenu,
  DropdownMenuTrigger,
  DropdownMenuContent,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
} from '../dropdown-menu/dropdown-menu.tsx'
import {
  themeSwitcher,
  type ThemeSwitcherVariantProps,
  type ThemeSwitcherSlot,
} from './theme-switcher.variants.ts'

const SunIcon = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
  </svg>
)
const MoonIcon = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79Z" />
  </svg>
)
const MonitorIcon = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect x="3" y="4" width="18" height="12" rx="0" />
    <path d="M8 20h8M12 16v4" />
  </svg>
)

export interface ThemeSwitcherProps
  extends Omit<ButtonProps, 'children' | 'onChange' | 'size'>,
    ThemeSwitcherVariantProps {
  classNames?: SlotsToClasses<ThemeSwitcherSlot>
  /** Side the menu opens on. Default 'bottom'. */
  side?: 'top' | 'right' | 'bottom' | 'left'
  /** Alignment relative to the trigger. Default 'end'. */
  align?: 'start' | 'center' | 'end'
  /** Accessible label for the trigger button. Default 'Change theme'. */
  triggerLabel?: string
  /** Override the three option labels. */
  labels?: { light?: string; dark?: string; system?: string }
}

/**
 * One-click theme picker. Reflects the resolved theme on the trigger
 * (sun / moon) and offers Light / Dark / System in a small dropdown.
 * Reads & writes through `useTheme()`, so the system-theme watcher in
 * `<LightUIProvider>` keeps the trigger icon in sync with the OS.
 */
export const ThemeSwitcher = React.forwardRef<HTMLButtonElement, ThemeSwitcherProps>(
  (rawProps, ref) => {
    const defaults = useComponentDefaults('ThemeSwitcher')
    const merged = { ...defaults, ...rawProps } as ThemeSwitcherProps
    const {
      classNames,
      size,
      side = 'bottom',
      align = 'end',
      triggerLabel = 'Change theme',
      labels,
      className,
      variant = 'ghost',
      ...buttonRest
    } = merged
    const styles = themeSwitcher({ size })

    const { theme, setTheme, resolvedTheme } = useTheme()

    // Render a neutral placeholder during SSR / first paint to avoid hydration
    // mismatch — resolvedTheme depends on matchMedia + localStorage which the
    // server can't know.
    const [mounted, setMounted] = React.useState(false)
    React.useEffect(() => setMounted(true), [])

    const triggerIcon = mounted ? (resolvedTheme === 'dark' ? MoonIcon : SunIcon) : (
      <span aria-hidden className="block size-4" />
    )

    return (
      <DropdownMenu>
        <DropdownMenuTrigger asChild>
          <Button
            ref={ref}
            variant={variant}
            size="icon"
            aria-label={triggerLabel}
            suppressHydrationWarning
            className={cn(styles.trigger(), classNames?.trigger, className)}
            {...buttonRest}
          >
            {triggerIcon}
          </Button>
        </DropdownMenuTrigger>
        <DropdownMenuContent
          side={side}
          align={align}
          className={cn(styles.content(), classNames?.content)}
        >
          <DropdownMenuRadioGroup
            value={theme}
            onValueChange={(v) => setTheme(v as Theme)}
          >
            <DropdownMenuRadioItem
              value="light"
              className={cn(styles.item(), classNames?.item)}
            >
              {SunIcon}
              {labels?.light ?? 'Light'}
            </DropdownMenuRadioItem>
            <DropdownMenuRadioItem
              value="dark"
              className={cn(styles.item(), classNames?.item)}
            >
              {MoonIcon}
              {labels?.dark ?? 'Dark'}
            </DropdownMenuRadioItem>
            <DropdownMenuRadioItem
              value="system"
              className={cn(styles.item(), classNames?.item)}
            >
              {MonitorIcon}
              {labels?.system ?? 'System'}
            </DropdownMenuRadioItem>
          </DropdownMenuRadioGroup>
        </DropdownMenuContent>
      </DropdownMenu>
    )
  },
)
ThemeSwitcher.displayName = 'ThemeSwitcher'
