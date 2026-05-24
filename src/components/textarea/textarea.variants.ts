import { tv, type VariantProps } from 'tailwind-variants'

export const textarea = tv({
  base: [
    'block w-full bg-background text-foreground placeholder:text-muted-foreground',
    'border border-input px-3 py-2 text-sm',
    'transition-[border-color,box-shadow] duration-150 ease-out',
    'hover:border-violet/40',
    'focus:outline-none focus:border-violet focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background',
    'disabled:cursor-not-allowed disabled:opacity-50',
    'resize-y',
  ].join(' '),
  variants: {
    size: {
      sm: 'min-h-16',
      md: 'min-h-20',
      lg: 'min-h-48',
    },
    isInvalid: {
      true: 'border-error-foreground/60 text-error-foreground hover:border-error-foreground focus:border-error-foreground focus:ring-error-foreground/40',
      false: '',
    },
  },
  defaultVariants: { size: 'md', isInvalid: false },
})

export type TextareaVariantProps = VariantProps<typeof textarea>
