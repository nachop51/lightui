import { tv, type VariantProps } from 'tailwind-variants'

export const tabs = tv({
  slots: {
    root: 'flex flex-col gap-3',
    // `self-start` keeps the list at content-width when nested in a flex
    // parent (the Tabs root is flex-col, which would otherwise stretch).
    // `fullWidth` overrides with `w-full` when the user wants edge-to-edge.
    list: 'relative inline-flex items-center self-start',
    activeThumb: 'pointer-events-none absolute bg-violet',
    hoverThumb: 'pointer-events-none absolute bg-violet/10',
    trigger: [
      'relative z-10 inline-flex items-center justify-center gap-2 cursor-pointer select-none whitespace-nowrap',
      'text-sm font-medium text-muted-foreground',
      'transition-[color,transform] duration-150 ease-out',
      'active:scale-[0.97]',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet focus-visible:ring-offset-1 focus-visible:ring-offset-background',
      'disabled:pointer-events-none disabled:opacity-50',
      'hover:text-foreground',
      '[&_svg]:size-4 [&_svg]:shrink-0',
    ].join(' '),
    content: 'focus-visible:outline-none',
  },
  variants: {
    variant: {
      line: {
        list: 'border-b border-border gap-1',
        trigger: 'px-3 py-2 data-[state=active]:text-violet',
        // 2px violet underline at the bottom of the list, sliding under the active trigger.
        activeThumb: 'bottom-0 h-0.5',
      },
      solid: {
        list: 'gap-0.5 border border-border bg-background p-0.5',
        trigger:
          'px-3 h-8 data-[state=active]:text-violet-foreground active:scale-[0.97]',
        // Full-height violet rectangle, sliding behind the active trigger
        // (same as SegmentedControl's active thumb).
        activeThumb: 'top-0.5 bottom-0.5 shadow-sm',
        hoverThumb: 'top-0.5 bottom-0.5',
      },
    },
    size: {
      sm: { trigger: 'text-xs' },
      md: { trigger: 'text-sm' },
      lg: { trigger: 'text-base px-4 py-2.5' },
    },
    fullWidth: {
      true: { list: 'w-full', trigger: 'flex-1' },
      false: {},
    },
  },
  defaultVariants: { variant: 'line', size: 'md', fullWidth: false },
})

export type TabsVariantProps = VariantProps<typeof tabs>
export type TabsSlot = keyof ReturnType<typeof tabs>
