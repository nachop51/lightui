import { tv, type VariantProps } from 'tailwind-variants'

/**
 * Row & cell hover use the asymmetric "instant on, slow fade off" recipe
 * lifted from the web-tools project:
 *
 *   transition-colors duration-300 hover:duration-[25ms]
 *
 * The baseline 300 ms applies on hover-leave (slow fade to transparent);
 * the 25 ms `hover:` override applies on hover-enter (visually instant).
 * Header rows opt out via `transition-none` + `hover:bg-transparent` so the
 * sticky header strip never wiggles when the cursor passes over it.
 */
export const table = tv({
  slots: {
    wrapper: 'relative w-full overflow-x-auto border border-border',
    base: 'w-full caption-bottom border-collapse',
    thead: '',
    tbody: '',
    tfoot: 'border-t border-border bg-muted/30 font-medium',
    tr: 'border-b border-border transition-colors duration-300 ease-out last:border-b-0',
    th: 'h-9 px-3 text-left align-middle font-mono text-[11px] font-semibold uppercase tracking-wider text-muted-foreground whitespace-nowrap',
    td: 'px-3 align-middle text-sm',
    caption: 'mt-3 text-xs text-muted-foreground',
  },
  variants: {
    variant: {
      data: {
        thead: 'bg-muted/40 [&_tr]:transition-none [&_tr:hover]:bg-transparent',
        tr: 'hover:bg-violet/5 hover:duration-[25ms]',
        td: 'tabular-nums transition-colors duration-300 ease-out hover:bg-violet/10 hover:text-violet hover:duration-[25ms]',
      },
      accent: {
        thead: 'bg-violet/10 [&_tr]:transition-none [&_tr:hover]:bg-transparent',
        tr: 'border-violet/15 hover:bg-violet/10 hover:duration-[25ms]',
        th: 'text-violet',
        td: 'py-2.5 px-4 transition-colors duration-300 ease-out',
      },
      form: {
        thead: 'bg-transparent [&_tr]:transition-none [&_tr:hover]:bg-transparent',
        tr: 'hover:bg-transparent',
        th: 'font-sans normal-case tracking-normal text-xs',
        td: 'py-2',
      },
    },
    size: {
      sm: { td: 'py-1.5', th: 'h-8' },
      md: { td: 'py-2.5', th: 'h-9' },
      lg: { td: 'py-3', th: 'h-10' },
    },
    isSticky: {
      true: { thead: 'sticky top-0 z-10' },
      false: {},
    },
  },
  defaultVariants: { variant: 'data', size: 'md', isSticky: false },
})

export type TableVariantProps = VariantProps<typeof table>
export type TableSlot = keyof ReturnType<typeof table>
