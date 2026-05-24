import { tv, type VariantProps } from 'tailwind-variants'

export const radioGroup = tv({
  slots: {
    group: 'grid gap-2',
    item: 'group inline-flex items-center gap-2 cursor-pointer select-none disabled:cursor-not-allowed disabled:opacity-50',
    indicator: [
      'inline-flex shrink-0 items-center justify-center',
      'border border-foreground/30 bg-background',
      'transition-[background-color,border-color] duration-150 ease-out',
      'group-hover:border-violet/60',
      'data-[state=checked]:border-violet',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
    ].join(' '),
    /**
     * Inner mark — a smaller filled violet square, sharp not circular, matching
     * the rest of the design language.
     */
    innerMark: 'bg-violet',
    label: 'text-sm leading-none',
  },
  variants: {
    orientation: {
      vertical: { group: 'grid-flow-row' },
      horizontal: { group: 'grid-flow-col auto-cols-max gap-4' },
    },
    size: {
      sm: { indicator: 'size-3.5', innerMark: 'size-1.5' },
      md: { indicator: 'size-4', innerMark: 'size-2' },
      lg: { indicator: 'size-5', innerMark: 'size-2.5' },
    },
  },
  defaultVariants: { orientation: 'vertical', size: 'md' },
})

export type RadioGroupVariantProps = VariantProps<typeof radioGroup>
export type RadioGroupSlot = keyof ReturnType<typeof radioGroup>
