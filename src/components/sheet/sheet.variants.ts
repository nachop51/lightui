import { tv, type VariantProps } from 'tailwind-variants'

export const sheet = tv({
  slots: {
    overlay: [
      'fixed inset-0 z-50 bg-background/80 backdrop-blur-sm',
      'lui-overlay-anim',
    ].join(' '),
    content: [
      'fixed z-50 flex flex-col gap-4 bg-background p-6 shadow-xl',
      'border-border',
      // Slide-from-side animation (see styles.css).
      'lui-sheet-anim',
      'focus:outline-none',
    ].join(' '),
    header: 'flex flex-col gap-1.5 text-left',
    title: 'font-mono text-lg font-semibold leading-none tracking-tight',
    description: 'text-sm text-muted-foreground',
    body: 'flex-1 overflow-auto text-sm',
    footer: 'flex flex-col-reverse gap-2 sm:flex-row sm:justify-end',
    closeButton: [
      'absolute right-4 top-4 inline-flex size-6 items-center justify-center',
      'text-muted-foreground opacity-70 cursor-pointer',
      'transition-[color,opacity] duration-150',
      'hover:opacity-100 hover:text-violet',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
      '[&_svg]:size-4',
    ].join(' '),
  },
  variants: {
    side: {
      right: { content: 'right-0 top-0 h-full border-l' },
      left: { content: 'left-0 top-0 h-full border-r' },
      top: { content: 'left-0 top-0 w-full border-b' },
      bottom: { content: 'left-0 bottom-0 w-full border-t' },
    },
    size: {
      sm: {},
      md: {},
      lg: {},
      xl: {},
      full: {},
    },
  },
  compoundVariants: [
    // Horizontal sides — `size` becomes width.
    { side: 'right', size: 'sm', class: { content: 'w-72' } },
    { side: 'right', size: 'md', class: { content: 'w-96' } },
    { side: 'right', size: 'lg', class: { content: 'w-[32rem]' } },
    { side: 'right', size: 'xl', class: { content: 'w-[40rem]' } },
    { side: 'right', size: 'full', class: { content: 'w-full' } },
    { side: 'left', size: 'sm', class: { content: 'w-72' } },
    { side: 'left', size: 'md', class: { content: 'w-96' } },
    { side: 'left', size: 'lg', class: { content: 'w-[32rem]' } },
    { side: 'left', size: 'xl', class: { content: 'w-[40rem]' } },
    { side: 'left', size: 'full', class: { content: 'w-full' } },
    // Vertical sides — `size` becomes height.
    { side: 'top', size: 'sm', class: { content: 'h-40' } },
    { side: 'top', size: 'md', class: { content: 'h-64' } },
    { side: 'top', size: 'lg', class: { content: 'h-96' } },
    { side: 'top', size: 'xl', class: { content: 'h-[32rem]' } },
    { side: 'top', size: 'full', class: { content: 'h-full' } },
    { side: 'bottom', size: 'sm', class: { content: 'h-40' } },
    { side: 'bottom', size: 'md', class: { content: 'h-64' } },
    { side: 'bottom', size: 'lg', class: { content: 'h-96' } },
    { side: 'bottom', size: 'xl', class: { content: 'h-[32rem]' } },
    { side: 'bottom', size: 'full', class: { content: 'h-full' } },
  ],
  defaultVariants: { side: 'right', size: 'md' },
})

export type SheetVariantProps = VariantProps<typeof sheet>
export type SheetSlot = keyof ReturnType<typeof sheet>
