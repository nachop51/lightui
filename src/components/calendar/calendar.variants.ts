import { tv, type VariantProps } from 'tailwind-variants'

export const calendar = tv({
  slots: {
    root: 'inline-flex w-fit flex-col gap-3 p-4 border border-border bg-popover text-popover-foreground',
    header: 'flex items-center gap-1 px-1',
    heading: 'flex-1 text-center text-sm font-medium tabular-nums',
    /** Caption when captionLayout='dropdown' — wraps month + year selects. */
    captionDropdowns: 'flex-1 inline-flex items-center justify-center gap-1.5',
    captionTrigger: [
      'inline-flex items-center gap-1 px-2 py-0.5 cursor-pointer',
      'text-sm font-medium tabular-nums text-foreground',
      'border border-transparent hover:border-input hover:bg-violet/10',
      'transition-colors',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
      '[&_svg]:size-3 [&_svg]:opacity-60',
    ].join(' '),
    /** Sub-heading shown above each grid when multiple months are visible. */
    monthLabel:
      'text-center text-xs font-medium uppercase tracking-wider text-muted-foreground mb-1',
    /** Wraps all visible-month grids side-by-side. */
    months: 'flex items-start gap-6',
    monthGrid: 'flex flex-col',
    navButton: [
      'inline-flex size-8 shrink-0 items-center justify-center cursor-pointer',
      'text-muted-foreground hover:text-violet hover:bg-violet/10',
      'transition-colors duration-150',
      'disabled:pointer-events-none disabled:opacity-40',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background',
      '[&_svg]:size-4',
    ].join(' '),
    grid: 'border-separate border-spacing-0',
    gridHeader: '',
    gridBody: '',
    headerCell: [
      'pb-2 align-middle text-center text-[11px] font-medium uppercase tracking-wider text-muted-foreground',
      'w-[var(--lui-calendar-cell-size,2.25rem)] h-8',
    ].join(' '),
    cell: [
      // Inner button (RAC applies className to the focusable element inside the <td>)
      'relative inline-flex items-center justify-center cursor-pointer select-none',
      'w-[var(--lui-calendar-cell-size,2.25rem)] h-[var(--lui-calendar-cell-size,2.25rem)]',
      'text-sm tabular-nums text-foreground',
      // Asymmetric "instant on, slow fade off" hover (web-tools recipe).
      'transition-[background-color,color] duration-300 ease-out',
      'outline-none',
      // Outside-month: faded, don't reward hover with accent
      'data-[outside-month]:text-muted-foreground/40 data-[outside-month]:hover:bg-transparent data-[outside-month]:hover:text-muted-foreground/40',
      // Disabled / unavailable
      'data-[disabled]:pointer-events-none data-[disabled]:opacity-30',
      'data-[unavailable]:line-through data-[unavailable]:opacity-50',
      // Hover (in-month, non-selected) — snaps to violet in 25ms, fades back over 300ms
      'hover:bg-violet/10 hover:text-violet hover:duration-[25ms]',
      // Today indicator: bold + small violet dot under the number (violet-only philosophy)
      'data-[today]:font-semibold',
      'data-[today]:after:absolute data-[today]:after:bottom-[3px] data-[today]:after:left-1/2 data-[today]:after:-translate-x-1/2',
      'data-[today]:after:size-1 data-[today]:after:rounded-full data-[today]:after:bg-violet',
      // Selected (single)
      'data-[selected]:bg-violet data-[selected]:text-violet-foreground',
      'data-[selected]:hover:bg-violet data-[selected]:hover:text-violet-foreground',
      // When today AND selected, flip the dot color so it stays visible on violet bg
      'data-[selected]:data-[today]:after:bg-violet-foreground',
      // Focus
      'focus-visible:z-10 focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-offset-background',
    ].join(' '),
  },
  variants: {
    /** Range variant: in-range cells get a violet tint, endpoints stay solid violet. */
    isRange: {
      true: {
        cell: [
          // Mid-range fill
          'data-[selected]:bg-violet/10 data-[selected]:text-violet',
          'data-[selected]:hover:bg-violet/15',
          // Endpoints: full violet
          'data-[selection-start]:!bg-violet data-[selection-start]:!text-violet-foreground',
          'data-[selection-end]:!bg-violet data-[selection-end]:!text-violet-foreground',
          // Today dot stays violet when only in mid-range; flips white on the solid endpoints
          'data-[selection-start]:data-[today]:after:bg-violet-foreground',
          'data-[selection-end]:data-[today]:after:bg-violet-foreground',
        ].join(' '),
      },
      false: {},
    },
  },
  defaultVariants: { isRange: false },
})

export type CalendarVariantProps = VariantProps<typeof calendar>
export type CalendarSlot = keyof ReturnType<typeof calendar>
