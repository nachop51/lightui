import { tv, type VariantProps } from 'tailwind-variants'

export const button = tv({
  base: [
    'relative overflow-hidden isolate',
    'inline-flex items-center justify-center gap-2 cursor-pointer select-none font-medium whitespace-nowrap',
    '[&_svg]:size-4 [&_svg]:shrink-0',
    // Press feel: snappy scale-down + springy release. Also carries the
    // multi-property color/border/shadow transitions.
    'lui-btn-press',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background focus-visible:z-10',
    // Lift on hover too so adjacent siblings in a ButtonGroup don't cover the
    // hovered button's hover-color border.
    'hover:z-10',
    'disabled:pointer-events-none disabled:opacity-50',
  ].join(' '),
  variants: {
    variant: {
      solid: 'bg-violet text-violet-foreground hover:bg-violet/90 shadow-sm hover:shadow',
      outline:
        'border border-input bg-transparent text-foreground hover:border-violet/50 hover:bg-violet/5 hover:text-violet',
      ghost: 'bg-transparent text-foreground hover:bg-accent hover:text-accent-foreground',
      // Link variant opts out of the press scale (text links don't visibly press).
      link: 'bg-transparent text-violet underline-offset-4 hover:underline shadow-none [&.lui-btn-press]:transition-none active:scale-100',
      destructive:
        'bg-destructive text-destructive-foreground hover:bg-destructive/90 shadow-sm hover:shadow',
      segment:
        'border-2 border-input bg-transparent text-foreground hover:border-primary/50 hover:bg-accent/30',
    },
    size: {
      xs: 'h-7 px-2.5 text-xs',
      sm: 'h-9 px-3 text-xs',
      md: 'h-10 px-4 text-sm',
      lg: 'h-11 px-8 text-sm',
      icon: 'size-10',
    },
    isIconOnly: {
      true: 'px-0',
      false: '',
    },
    isLoading: {
      true: 'cursor-wait',
      false: '',
    },
    fullWidth: {
      true: 'w-full',
      false: '',
    },
  },
  defaultVariants: {
    variant: 'solid',
    size: 'md',
    isIconOnly: false,
    isLoading: false,
    fullWidth: false,
  },
})

export type ButtonVariantProps = VariantProps<typeof button>
