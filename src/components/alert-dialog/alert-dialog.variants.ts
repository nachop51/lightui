import { tv, type VariantProps } from 'tailwind-variants'

export const alertDialog = tv({
  slots: {
    overlay: [
      'fixed inset-0 z-50 bg-background/80 backdrop-blur-sm',
      'lui-overlay-anim',
    ].join(' '),
    content: [
      'fixed left-1/2 top-1/2 z-50 grid w-full max-w-md -translate-x-1/2 -translate-y-1/2 gap-4',
      'border border-border bg-background p-6 shadow-lg',
      'lui-overlay-anim',
      'focus:outline-none',
    ].join(' '),
    header: 'flex flex-col gap-1.5 text-left',
    title: 'font-mono text-lg font-semibold leading-none tracking-tight',
    description: 'text-sm text-muted-foreground',
    footer: 'flex flex-col-reverse gap-2 sm:flex-row sm:justify-end',
    /** Tone-aware decorative icon slot, top-aligned with the title. */
    iconWrap:
      'inline-flex size-9 shrink-0 items-center justify-center border border-border [&_svg]:size-5',
  },
  variants: {
    size: {
      sm: { content: 'max-w-sm' },
      md: { content: 'max-w-md' },
      lg: { content: 'max-w-lg' },
    },
    tone: {
      default: { iconWrap: 'text-violet border-violet/30 bg-violet/10' },
      destructive: {
        iconWrap: 'text-destructive border-destructive/30 bg-destructive/10',
      },
    },
  },
  defaultVariants: { size: 'md', tone: 'default' },
})

export type AlertDialogVariantProps = VariantProps<typeof alertDialog>
export type AlertDialogSlot = keyof ReturnType<typeof alertDialog>
