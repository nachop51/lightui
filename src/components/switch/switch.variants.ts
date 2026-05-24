import { tv, type VariantProps } from 'tailwind-variants'

export const switchStyles = tv({
  slots: {
    root: 'group inline-flex items-center gap-2 cursor-pointer select-none disabled:cursor-not-allowed disabled:opacity-50',
    track: [
      'relative inline-flex shrink-0 items-center border border-input bg-background',
      'transition-[background-color,border-color] duration-150 ease-out',
      'group-hover:border-violet/60',
      'data-[state=checked]:bg-violet data-[state=checked]:border-violet',
      'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
    ].join(' '),
    thumb: [
      'pointer-events-none block bg-foreground shadow-sm',
      'transition-transform duration-200 ease-out',
      'data-[state=checked]:bg-violet-foreground',
    ].join(' '),
    label: 'text-sm leading-none',
  },
  variants: {
    size: {
      sm: {
        track: 'h-4 w-7 p-0.5',
        thumb: 'size-3 data-[state=checked]:translate-x-3',
      },
      md: {
        track: 'h-5 w-9 p-0.5',
        thumb: 'size-4 data-[state=checked]:translate-x-4',
      },
      lg: {
        track: 'h-6 w-11 p-0.5',
        thumb: 'size-5 data-[state=checked]:translate-x-5',
      },
    },
  },
  defaultVariants: { size: 'md' },
})

export type SwitchVariantProps = VariantProps<typeof switchStyles>
export type SwitchSlot = keyof ReturnType<typeof switchStyles>
