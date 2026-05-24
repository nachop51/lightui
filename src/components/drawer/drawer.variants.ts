import { tv, type VariantProps } from 'tailwind-variants'

export const drawer = tv({
  slots: {
    overlay: 'fixed inset-0 z-50 bg-background/80 backdrop-blur-sm',
    content: [
      'fixed z-50 flex flex-col bg-background',
      'border-border',
      'focus:outline-none',
      'will-change-transform',
    ].join(' '),
    handle:
      'mx-auto mt-2 mb-2 h-1 w-12 shrink-0 rounded-full bg-muted-foreground/30',
    header: 'flex flex-col gap-1.5 text-left p-6 pb-2',
    title: 'font-mono text-lg font-semibold leading-none tracking-tight',
    description: 'text-sm text-muted-foreground',
    body: 'flex-1 overflow-auto px-6 text-sm',
    footer: 'flex flex-col-reverse gap-2 p-6 pt-4 sm:flex-row sm:justify-end',
  },
  variants: {
    direction: {
      bottom: { content: 'inset-x-0 bottom-0 mt-24 border-t' },
      top: { content: 'inset-x-0 top-0 mb-24 border-b' },
    },
    size: {
      sm: { content: 'max-h-[40dvh]' },
      md: { content: 'max-h-[65dvh]' },
      lg: { content: 'max-h-[85dvh]' },
      full: { content: 'max-h-[97dvh]' },
    },
  },
  defaultVariants: { direction: 'bottom', size: 'md' },
})

export type DrawerVariantProps = VariantProps<typeof drawer>
export type DrawerSlot = keyof ReturnType<typeof drawer>
