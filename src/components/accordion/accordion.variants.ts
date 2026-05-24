import { tv, type VariantProps } from 'tailwind-variants'

export const accordion = tv({
  slots: {
    root: 'flex flex-col',
    item: 'border-border',
    header: 'flex',
    trigger: [
      'group flex flex-1 items-center justify-between gap-4 cursor-pointer text-left',
      'font-medium text-foreground',
      'transition-colors duration-150 ease-out',
      'hover:text-violet',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
      'data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
      'data-[state=open]:text-violet',
      '[&_svg]:size-4 [&_svg]:shrink-0 [&_svg]:transition-transform [&_svg]:duration-200',
      'data-[state=open]:[&>svg]:rotate-180',
    ].join(' '),
    content: [
      'overflow-hidden text-sm text-muted-foreground',
      // The `lui-accordion-content` utility handles height transition + the
      // dummy Presence keyframe (see styles.css).
      'lui-accordion-content',
    ].join(' '),
    /** The padded inner wrapper inside `content` so the height animation
     * has stable child geometry independent of any padding the user adds. */
    contentInner: 'pb-4',
  },
  variants: {
    variant: {
      /** Hairline divider between items, no side borders. The default. */
      default: {
        item: 'border-b last:border-b-0',
        trigger: 'py-4',
      },
      /** Each item wrapped in a full border box. */
      bordered: {
        item: 'border first:mt-0 -mt-px',
        trigger: 'px-4 py-3',
        contentInner: 'px-4 pb-3',
      },
      /** No borders at all — items separated by a small gap. */
      ghost: {
        root: 'gap-1',
        item: 'border-0',
        trigger: 'py-2',
        contentInner: 'pb-2',
      },
    },
    size: {
      sm: { trigger: 'text-xs', content: 'text-xs' },
      md: { trigger: 'text-sm', content: 'text-sm' },
      lg: { trigger: 'text-base', content: 'text-sm' },
    },
  },
  defaultVariants: { variant: 'default', size: 'md' },
})

export type AccordionVariantProps = VariantProps<typeof accordion>
export type AccordionSlot = keyof ReturnType<typeof accordion>
