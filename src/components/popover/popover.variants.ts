import { tv, type VariantProps } from 'tailwind-variants'

export const popover = tv({
  base: [
    'z-50 w-72 border border-border bg-popover p-4 text-popover-foreground shadow-md outline-none',
    // Scale grows from the side the popover is anchored to (Radix's CSS var
    // tracks the trigger position).
    'origin-[var(--radix-popover-content-transform-origin)]',
    'lui-overlay-anim',
  ].join(' '),
  variants: {
    size: {
      sm: 'w-56 p-3',
      md: 'w-72 p-4',
      lg: 'w-96 p-5',
    },
  },
  defaultVariants: { size: 'md' },
})

export type PopoverVariantProps = VariantProps<typeof popover>
