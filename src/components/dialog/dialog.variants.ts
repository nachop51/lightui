import { tv, type VariantProps } from 'tailwind-variants'

export const dialog = tv({
  slots: {
    overlay: [
      'fixed inset-0 z-50 bg-background/80 backdrop-blur-sm',
      // `lui-overlay-anim` handles open/close timing and Radix Presence
      // waiting (see styles.css).
      'lui-overlay-anim',
    ].join(' '),
    content: [
      'fixed left-1/2 top-1/2 z-50 grid w-full max-w-lg -translate-x-1/2 -translate-y-1/2 gap-4',
      'border border-border bg-background p-6 shadow-lg',
      'lui-overlay-anim',
      'focus:outline-none',
    ].join(' '),
    header: 'flex flex-col gap-1.5 text-left',
    title: 'font-mono text-lg font-semibold leading-none tracking-tight',
    description: 'text-sm text-muted-foreground',
    body: 'text-sm',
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
    size: {
      sm: { content: 'max-w-sm' },
      md: { content: 'max-w-lg' },
      lg: { content: 'max-w-2xl' },
      xl: { content: 'max-w-4xl' },
    },
  },
  defaultVariants: { size: 'md' },
})

export type DialogVariantProps = VariantProps<typeof dialog>
export type DialogSlot = keyof ReturnType<typeof dialog>
