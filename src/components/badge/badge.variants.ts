import { tv, type VariantProps } from 'tailwind-variants'

export const badge = tv({
  base: 'inline-flex items-center gap-1.5 border px-2.5 py-0.5 text-xs font-medium',
  variants: {
    variant: {
      solid: 'border-transparent bg-violet text-violet-foreground',
      outline: 'border-input bg-transparent text-foreground',
      subtle: 'border-violet/30 bg-violet/10 text-violet',
      success:
        'border-success-foreground/30 bg-success text-success-foreground',
      warning:
        'border-warning-foreground/30 bg-warning text-warning-foreground',
      error: 'border-error-foreground/30 bg-error text-error-foreground',
      info: 'border-info-foreground/30 bg-info text-info-foreground',
    },
  },
  defaultVariants: { variant: 'subtle' },
})

export const chip = tv({
  slots: {
    root: [
      'group inline-flex cursor-pointer select-none items-center gap-2 border px-2.5 py-1 text-xs font-medium',
      'transition-[color,border-color,background-color] duration-150 ease-out',
      'data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
      'data-[state=unchecked]:border-input data-[state=unchecked]:bg-background data-[state=unchecked]:text-foreground/80 data-[state=unchecked]:hover:border-violet/60 data-[state=unchecked]:hover:text-foreground data-[state=unchecked]:hover:bg-violet/5',
      'data-[state=checked]:border-violet data-[state=checked]:bg-violet/5 data-[state=checked]:text-violet',
    ].join(' '),
    indicator: [
      'inline-flex size-3.5 shrink-0 items-center justify-center border text-transparent',
      'transition-[color,border-color,background-color] duration-150 ease-out',
      'group-data-[state=unchecked]:border-foreground/30 group-data-[state=unchecked]:bg-background group-data-[state=unchecked]:group-hover:border-violet/60',
      'group-data-[state=checked]:border-violet group-data-[state=checked]:bg-violet group-data-[state=checked]:text-violet-foreground',
    ].join(' '),
    label: '',
  },
})

export type BadgeVariantProps = VariantProps<typeof badge>
export type ChipSlot = keyof ReturnType<typeof chip>
