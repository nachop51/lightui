import { tv, type VariantProps } from 'tailwind-variants'

export const input = tv({
  slots: {
    base: 'relative inline-flex items-center w-full',
    input: [
      'peer w-full bg-transparent text-foreground placeholder:text-muted-foreground',
      'border border-input',
      'transition-[border-color,box-shadow] duration-150 ease-out',
      'hover:border-violet/40',
      'focus:outline-none focus:border-violet focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background',
      'disabled:cursor-not-allowed disabled:opacity-50',
    ].join(' '),
    startContent:
      'pointer-events-none absolute left-3 inline-flex items-center text-muted-foreground [&_svg]:size-4',
    endContent:
      'absolute right-3 inline-flex items-center text-muted-foreground [&_svg]:size-4',
  },
  variants: {
    size: {
      sm: { input: 'h-9 px-3 text-xs' },
      md: { input: 'h-10 px-3 text-sm' },
      lg: { input: 'h-11 px-4 text-base' },
      mono: { input: 'h-11 px-3 text-base font-mono tracking-wide' },
    },
    hasStartContent: {
      true: { input: 'pl-10' },
      false: {},
    },
    hasEndContent: {
      true: { input: 'pr-10' },
      false: {},
    },
    isInvalid: {
      true: {
        input:
          'border-error-foreground/60 text-error-foreground hover:border-error-foreground focus:border-error-foreground focus:ring-error-foreground/40',
      },
      false: {},
    },
    isReadOnly: {
      true: { input: 'cursor-default' },
      false: {},
    },
  },
  defaultVariants: {
    size: 'md',
    hasStartContent: false,
    hasEndContent: false,
    isInvalid: false,
    isReadOnly: false,
  },
})

export type InputVariantProps = VariantProps<typeof input>
export type InputSlot = keyof ReturnType<typeof input>
