import { tv, type VariantProps } from 'tailwind-variants'

export const segmentedControl = tv({
  slots: {
    root: 'inline-flex flex-col gap-1.5',
    rootHorizontal: 'inline-flex items-center gap-3',
    label:
      'text-xs font-semibold uppercase tracking-wider text-muted-foreground',
    wrapper:
      'relative inline-flex items-stretch self-start border border-border bg-background p-0.5',
    activeThumb:
      'pointer-events-none absolute top-0.5 bottom-0.5 bg-violet shadow-sm',
    hoverThumb:
      'pointer-events-none absolute top-0.5 bottom-0.5 bg-violet/10',
    option: [
      'relative z-10 inline-flex items-center justify-center gap-2 px-3 cursor-pointer select-none',
      'transition-[color,transform] duration-150 ease-out',
      'active:scale-[0.97]',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet focus-visible:ring-offset-1 focus-visible:ring-offset-background',
      'disabled:cursor-not-allowed disabled:opacity-50',
      'data-[active=true]:text-violet-foreground',
      'data-[active=false]:text-muted-foreground data-[active=false]:hover:text-foreground',
    ].join(' '),
  },
  variants: {
    size: {
      sm: { wrapper: 'h-8 text-sm' },
      md: { wrapper: 'h-10 text-sm' },
    },
    fullWidth: {
      true: { wrapper: 'w-full', option: 'flex-1' },
      false: {},
    },
  },
  defaultVariants: { size: 'md', fullWidth: false },
})

export type SegmentedControlVariantProps = VariantProps<typeof segmentedControl>
export type SegmentedControlSlot = keyof ReturnType<typeof segmentedControl>
