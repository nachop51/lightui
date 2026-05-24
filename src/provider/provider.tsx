import * as React from 'react'
import * as TooltipPrimitive from '@radix-ui/react-tooltip'
import {
  ThemeContext,
  ThemeStateProvider,
  type Theme,
} from './theme.tsx'
import {
  DefaultsContext,
  mergeDefaults,
  type LightUIDefaults,
} from './defaults.tsx'

export interface LightUIProviderProps {
  children: React.ReactNode

  /** Theme to apply on mount when nothing is in localStorage. Default 'system'. */
  defaultTheme?: Theme
  /** localStorage key for the persisted theme. Default 'theme'. */
  themeStorageKey?: string

  /** App-wide component defaults. User props always win. */
  defaults?: LightUIDefaults

  /** Skip the built-in Radix TooltipProvider. */
  disableTooltipProvider?: boolean
  /** Hover delay before tooltips open. Default 200ms. */
  tooltipDelayDuration?: number
  /** Hover-to-hover grace period across tooltips. Default 500ms. */
  tooltipSkipDelayDuration?: number
}

/**
 * Single LightUI root provider. Wraps theme state, component defaults, and
 * Radix TooltipProvider.
 *
 * Nesting is supported and intentional: a `<LightUIProvider defaults={…}>`
 * mounted inside another LightUIProvider skips the theme + tooltip setup
 * and only overrides defaults for its subtree. Defaults shallow-merge with
 * the parent per component key.
 *
 *   <LightUIProvider defaultTheme="system" defaults={{ Button: { ripple: true } }}>
 *     <App />
 *     <LightUIProvider defaults={{ Button: { ripple: false } }}>
 *       <SubtreeThatPrefersNoRipple />
 *     </LightUIProvider>
 *   </LightUIProvider>
 */
export function LightUIProvider({
  children,
  defaultTheme,
  themeStorageKey,
  defaults,
  disableTooltipProvider,
  tooltipDelayDuration = 200,
  tooltipSkipDelayDuration = 500,
}: LightUIProviderProps) {
  const isNested = React.useContext(ThemeContext) !== null
  const parentDefaults = React.useContext(DefaultsContext)

  const mergedDefaults = React.useMemo(
    () => mergeDefaults(parentDefaults, defaults),
    [parentDefaults, defaults],
  )

  const defaultsSubtree = (
    <DefaultsContext.Provider value={mergedDefaults}>
      {children}
    </DefaultsContext.Provider>
  )

  if (isNested) return defaultsSubtree

  const themedSubtree = disableTooltipProvider ? (
    defaultsSubtree
  ) : (
    <TooltipPrimitive.Provider
      delayDuration={tooltipDelayDuration}
      skipDelayDuration={tooltipSkipDelayDuration}
    >
      {defaultsSubtree}
    </TooltipPrimitive.Provider>
  )

  return (
    <ThemeStateProvider
      defaultTheme={defaultTheme}
      storageKey={themeStorageKey}
    >
      {themedSubtree}
    </ThemeStateProvider>
  )
}
