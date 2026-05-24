import { tv, type VariantProps } from 'tailwind-variants'

export const label = tv({
  base: 'text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70',
  variants: {
    variant: {
      default: '',
      // Section-subtitle motif: 12px uppercase tracked muted (STYLE-GUIDE §3.2).
      section:
        'text-xs font-semibold uppercase tracking-wider text-muted-foreground',
    },
  },
  defaultVariants: { variant: 'default' },
})

export type LabelVariantProps = VariantProps<typeof label>
