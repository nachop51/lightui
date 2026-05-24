import * as React from 'react'
import * as CheckboxPrimitive from '@radix-ui/react-checkbox'
import { cn } from '../../utils/cn.ts'
import type { SlotsToClasses } from '../../utils/types.ts'
import { badge, chip, type BadgeVariantProps } from './badge.variants.ts'

export interface BadgeProps
  extends React.HTMLAttributes<HTMLSpanElement>,
    BadgeVariantProps {}

export const Badge = React.forwardRef<HTMLSpanElement, BadgeProps>(
  ({ className, variant, ...props }, ref) => (
    <span
      ref={ref}
      className={cn(badge({ variant }), className)}
      {...props}
    />
  ),
)
Badge.displayName = 'Badge'

const CheckIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="3"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M20 6 9 17l-5-5" />
  </svg>
)

type ChipSlotName = 'root' | 'indicator' | 'label'

export interface ChipProps
  extends Omit<
    React.ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root>,
    'children'
  > {
  children?: React.ReactNode
  isDisabled?: boolean
  classNames?: SlotsToClasses<ChipSlotName>
}

/**
 * Interactive check-chip (STYLE-GUIDE §6.11) — accessible as a checkbox under the hood.
 */
export const Chip = React.forwardRef<
  React.ElementRef<typeof CheckboxPrimitive.Root>,
  ChipProps
>(
  (
    { children, className, classNames, isDisabled, disabled, ...props },
    ref,
  ) => {
    const styles = chip()
    return (
      <CheckboxPrimitive.Root
        ref={ref}
        disabled={isDisabled ?? disabled}
        className={cn(styles.root(), classNames?.root, className)}
        {...props}
      >
        <span className={cn(styles.indicator(), classNames?.indicator)}>
          <CheckboxPrimitive.Indicator forceMount>
            <CheckIcon className="size-2.5" />
          </CheckboxPrimitive.Indicator>
        </span>
        {children && (
          <span className={cn(styles.label(), classNames?.label)}>
            {children}
          </span>
        )}
      </CheckboxPrimitive.Root>
    )
  },
)
Chip.displayName = 'Chip'
