import type * as React from 'react'
import type { As } from './forward-ref.ts'

/**
 * The base prop type for HTML-element-backed components. Combines the
 * intrinsic element's props with an optional `as` prop for polymorphism.
 *
 *   interface ButtonProps extends HTMLLightUIProps<'button'>, ButtonVariantProps {}
 */
export type HTMLLightUIProps<Element extends keyof React.JSX.IntrinsicElements> =
  Omit<React.ComponentPropsWithoutRef<Element>, 'color'> & {
    as?: As
  }

/**
 * Slot-override map. Multi-part components accept a `classNames` prop where
 * keys correspond 1:1 to tailwind-variants slot names; each value is a class
 * string merged into that slot's resolved classes.
 *
 *   classNames?: SlotsToClasses<'base' | 'header' | 'body'>
 */
export type SlotsToClasses<Slots extends string> = Partial<Record<Slots, string>>
