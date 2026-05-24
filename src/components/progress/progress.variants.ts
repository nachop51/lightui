import { tv, type VariantProps } from 'tailwind-variants'

export const progress = tv({
  slots: {
    root: 'relative w-full overflow-hidden bg-muted',
    indicator: 'h-full transition-transform duration-300 ease-out',
  },
  variants: {
    size: {
      sm: { root: 'h-0.5' },
      md: { root: 'h-1' },
      lg: { root: 'h-1.5' },
    },
    tone: {
      default: { indicator: 'bg-violet' },
      success: { indicator: 'bg-success-foreground' },
      warning: { indicator: 'bg-warning-foreground' },
      error: { indicator: 'bg-error-foreground' },
    },
    /** Sliding stripe instead of a determinate fill. */
    isIndeterminate: {
      true: {
        // The indicator becomes a translating bar that's narrower than the
        // track. We override the fixed-width indicator and replace it with
        // the `lui-progress-indeterminate` keyframe.
        indicator: 'w-1/3 lui-progress-indeterminate transition-none',
      },
      false: {},
    },
  },
  defaultVariants: {
    size: 'md',
    tone: 'default',
    isIndeterminate: false,
  },
})

export type ProgressVariantProps = VariantProps<typeof progress>
export type ProgressSlot = keyof ReturnType<typeof progress>
