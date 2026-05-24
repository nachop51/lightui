import { tv, type VariantProps } from 'tailwind-variants'

export const tooltip = tv({
  base: [
    'z-50 overflow-hidden font-medium pointer-events-none',
    // Scale grows from the side the tooltip is anchored to.
    'origin-[var(--radix-tooltip-content-transform-origin)]',
    'lui-overlay-anim',
  ].join(' '),
  variants: {
    variant: {
      /** Hairline border + popover surface. The minimalist default. */
      default: 'border border-border bg-popover text-popover-foreground shadow-md',
      /** Inverted — bright text on dark surface in light mode, vice versa in dark. Classic. */
      solid: 'bg-foreground text-background shadow-md',
      /** Violet bg, violet-foreground text. For emphasis. */
      accent: 'bg-violet text-violet-foreground shadow-md',
      /** Subtle muted bg, no border. Good for dense / repeated tooltips. */
      muted: 'bg-muted text-foreground shadow-sm',
    },
    size: {
      sm: 'px-2 py-0.5 text-[11px]',
      md: 'px-2.5 py-1.5 text-xs',
      lg: 'px-3 py-2 text-sm',
    },
  },
  defaultVariants: { variant: 'default', size: 'md' },
})

export type TooltipVariantProps = VariantProps<typeof tooltip>
