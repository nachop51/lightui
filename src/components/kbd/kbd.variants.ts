import { tv, type VariantProps } from 'tailwind-variants'

export const kbd = tv({
  base: [
    'inline-flex select-none items-center gap-0.5 border border-border bg-muted',
    'font-mono text-muted-foreground',
  ].join(' '),
  variants: {
    size: {
      sm: 'h-4 min-w-4 px-1 text-[10px]',
      md: 'h-5 min-w-5 px-1.5 text-[11px]',
    },
  },
  defaultVariants: { size: 'sm' },
})

export type KbdVariantProps = VariantProps<typeof kbd>
