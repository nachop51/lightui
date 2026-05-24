import * as React from 'react'
import * as ProgressPrimitive from '@radix-ui/react-progress'
import { cn } from '../../utils/cn.ts'
import type { SlotsToClasses } from '../../utils/types.ts'
import { useComponentDefaults } from '../../provider/defaults.tsx'
import { progress, type ProgressVariantProps } from './progress.variants.ts'

type ProgressSlotName = 'root' | 'indicator'

export interface ProgressProps
  extends Omit<
      React.ComponentPropsWithoutRef<typeof ProgressPrimitive.Root>,
      'value' | 'max'
    >,
    ProgressVariantProps {
  /** Current value (0–100 by default, or 0–`max`). Ignored when isIndeterminate. */
  value?: number | null
  max?: number
  classNames?: SlotsToClasses<ProgressSlotName>
}

export const Progress = React.forwardRef<
  React.ElementRef<typeof ProgressPrimitive.Root>,
  ProgressProps
>((rawProps, ref) => {
  const defaults = useComponentDefaults('Progress')
  const {
    value,
    max = 100,
    size,
    tone,
    isIndeterminate,
    className,
    classNames,
    ...props
  } = { ...defaults, ...rawProps } as ProgressProps

  const styles = progress({ size, tone, isIndeterminate })
  const pct = isIndeterminate
    ? undefined
    : Math.max(0, Math.min(100, ((value ?? 0) / max) * 100))

  return (
    <ProgressPrimitive.Root
      ref={ref}
      value={isIndeterminate ? null : (value ?? 0)}
      max={max}
      className={cn(styles.root(), classNames?.root, className)}
      {...props}
    >
      <ProgressPrimitive.Indicator
        className={cn(styles.indicator(), classNames?.indicator)}
        style={
          isIndeterminate ? undefined : { transform: `translateX(-${100 - (pct ?? 0)}%)` }
        }
      />
    </ProgressPrimitive.Root>
  )
})
Progress.displayName = 'Progress'
