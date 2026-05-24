import { tv, type VariantProps } from 'tailwind-variants'

export const checkbox = tv({
  slots: {
    root: 'group inline-flex items-center gap-2 cursor-pointer select-none disabled:cursor-not-allowed disabled:opacity-50',
    indicator: [
      'inline-flex shrink-0 items-center justify-center',
      'border border-foreground/30 bg-background text-transparent',
      'transition-[background-color,border-color,color] duration-150 ease-out',
      'group-hover:border-violet/60',
      'data-[state=checked]:bg-violet data-[state=checked]:border-violet data-[state=checked]:text-violet-foreground',
      'data-[state=indeterminate]:bg-violet data-[state=indeterminate]:border-violet data-[state=indeterminate]:text-violet-foreground',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
    ].join(' '),
    label: 'text-sm leading-none',
  },
  variants: {
    size: {
      sm: { indicator: 'size-3.5' },
      md: { indicator: 'size-4' },
      lg: { indicator: 'size-5' },
    },
  },
  defaultVariants: { size: 'md' },
})

export type CheckboxVariantProps = VariantProps<typeof checkbox>
export type CheckboxSlot = keyof ReturnType<typeof checkbox>
