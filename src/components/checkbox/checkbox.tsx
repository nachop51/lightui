import * as React from 'react'
import * as CheckboxPrimitive from '@radix-ui/react-checkbox'
import { cn } from '../../utils/cn.ts'
import type { SlotsToClasses } from '../../utils/types.ts'
import { checkbox, type CheckboxVariantProps } from './checkbox.variants.ts'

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

const MinusIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="3"
    strokeLinecap="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M5 12h14" />
  </svg>
)

type CheckboxSlotName = 'root' | 'indicator' | 'label'

export interface CheckboxProps
  extends Omit<
      React.ComponentPropsWithoutRef<typeof CheckboxPrimitive.Root>,
      'children'
    >,
    CheckboxVariantProps {
  children?: React.ReactNode
  isDisabled?: boolean
  classNames?: SlotsToClasses<CheckboxSlotName>
}

export const Checkbox = React.forwardRef<
  React.ElementRef<typeof CheckboxPrimitive.Root>,
  CheckboxProps
>(
  (
    { size, children, className, classNames, isDisabled, disabled, id, ...props },
    ref,
  ) => {
    const styles = checkbox({ size })
    const generatedId = React.useId()
    const inputId = id ?? generatedId
    const indicator = (
      <CheckboxPrimitive.Root
        ref={ref}
        id={inputId}
        disabled={isDisabled ?? disabled}
        className={cn(styles.indicator(), classNames?.indicator)}
        {...props}
      >
        <CheckboxPrimitive.Indicator forceMount>
          {props.checked === 'indeterminate' ? (
            <MinusIcon className="size-3" />
          ) : (
            <CheckIcon className="size-3" />
          )}
        </CheckboxPrimitive.Indicator>
      </CheckboxPrimitive.Root>
    )

    if (!children) return indicator

    return (
      <label htmlFor={inputId} className={cn(styles.root(), classNames?.root, className)}>
        {indicator}
        <span className={cn(styles.label(), classNames?.label)}>{children}</span>
      </label>
    )
  },
)
Checkbox.displayName = 'Checkbox'
