import * as React from 'react'
import * as SwitchPrimitive from '@radix-ui/react-switch'
import { cn } from '../../utils/cn.ts'
import type { SlotsToClasses } from '../../utils/types.ts'
import {
  switchStyles,
  type SwitchVariantProps,
} from './switch.variants.ts'

type SwitchSlotName = 'root' | 'track' | 'thumb' | 'label'

export interface SwitchProps
  extends Omit<
      React.ComponentPropsWithoutRef<typeof SwitchPrimitive.Root>,
      'children'
    >,
    SwitchVariantProps {
  children?: React.ReactNode
  isDisabled?: boolean
  classNames?: SlotsToClasses<SwitchSlotName>
}

export const Switch = React.forwardRef<
  React.ElementRef<typeof SwitchPrimitive.Root>,
  SwitchProps
>(
  (
    {
      size,
      children,
      className,
      classNames,
      isDisabled,
      disabled,
      id,
      ...props
    },
    ref,
  ) => {
    const styles = switchStyles({ size })
    const generatedId = React.useId()
    const inputId = id ?? generatedId

    const track = (
      <SwitchPrimitive.Root
        ref={ref}
        id={inputId}
        disabled={isDisabled ?? disabled}
        className={cn(styles.track(), classNames?.track)}
        {...props}
      >
        <SwitchPrimitive.Thumb
          className={cn(styles.thumb(), classNames?.thumb)}
        />
      </SwitchPrimitive.Root>
    )

    if (!children) return track

    return (
      <label
        htmlFor={inputId}
        className={cn(styles.root(), classNames?.root, className)}
      >
        {track}
        <span className={cn(styles.label(), classNames?.label)}>{children}</span>
      </label>
    )
  },
)
Switch.displayName = 'Switch'
