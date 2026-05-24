import { tv, type VariantProps } from 'tailwind-variants'

export const alert = tv({
  slots: {
    root: 'relative grid grid-cols-[auto_1fr] gap-x-3 gap-y-1 border p-4',
    icon: 'col-start-1 row-span-2 inline-flex size-4 shrink-0 translate-y-0.5 items-center justify-center [&>svg]:size-4',
    title: 'col-start-2 font-semibold text-sm leading-none tracking-tight',
    description: 'col-start-2 text-sm text-foreground/80 [&_p]:leading-relaxed',
  },
  variants: {
    variant: {
      note: {
        root: 'border-info-foreground/30 bg-info text-info-foreground',
      },
      tip: {
        root: 'border-success-foreground/30 bg-success text-success-foreground',
      },
      warning: {
        root: 'border-warning-foreground/30 bg-warning text-warning-foreground',
      },
      destructive: {
        root: 'border-destructive/40 bg-destructive/10 text-destructive',
      },
      neutral: {
        root: 'border-border bg-muted text-foreground',
      },
    },
    /** Drop the grid layout for icon-less alerts. */
    isCompact: {
      true: {
        root: 'grid-cols-1 gap-y-0.5',
        title: 'col-start-1',
        description: 'col-start-1',
      },
      false: {},
    },
  },
  defaultVariants: { variant: 'note', isCompact: false },
})

export type AlertVariantProps = VariantProps<typeof alert>
export type AlertSlot = keyof ReturnType<typeof alert>
