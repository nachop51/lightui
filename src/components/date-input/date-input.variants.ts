import { tv, type VariantProps } from 'tailwind-variants'

export const dateInput = tv({
  slots: {
    root: 'inline-flex flex-col gap-1.5 w-full',
    label: 'text-xs font-medium text-foreground',
    /** The chrome around the segments — matches our Input wrapper exactly. */
    field: [
      'relative inline-flex w-full items-center gap-1 bg-transparent text-foreground',
      'border border-input',
      'transition-[border-color,box-shadow] duration-150 ease-out',
      'hover:border-violet/40',
      'data-[focus-within]:outline-none data-[focus-within]:border-violet data-[focus-within]:ring-2 data-[focus-within]:ring-ring data-[focus-within]:ring-offset-2 data-[focus-within]:ring-offset-background',
      'data-[disabled]:cursor-not-allowed data-[disabled]:opacity-50',
    ].join(' '),
    /** The DateInput container that holds the segments (RAC's own "Input" element). */
    inputGroup: 'flex items-center gap-0.5 w-full',
    segment: [
      'inline-block px-0.5 tabular-nums caret-transparent text-foreground',
      'data-[placeholder]:text-muted-foreground',
      'focus:outline-none focus:bg-violet/15 focus:text-violet',
      'data-[type=literal]:px-0 data-[type=literal]:text-muted-foreground',
      'data-[readonly]:!bg-transparent data-[readonly]:!text-muted-foreground',
    ].join(' '),
    startContent:
      'pointer-events-none inline-flex shrink-0 items-center pl-3 text-muted-foreground [&_svg]:size-4',
    endContent:
      'inline-flex shrink-0 items-center pr-3 text-muted-foreground [&_svg]:size-4',
    description: 'text-xs text-muted-foreground',
    errorMessage: 'text-xs text-error-foreground',
    /** Range mode separator dash. */
    separator: 'text-muted-foreground px-1',
  },
  variants: {
    size: {
      sm: { field: 'h-9 text-xs', inputGroup: 'px-3', segment: 'text-xs' },
      md: { field: 'h-10 text-sm', inputGroup: 'px-3', segment: 'text-sm' },
      lg: { field: 'h-11 text-base', inputGroup: 'px-4', segment: 'text-base' },
    },
    hasStartContent: {
      true: { inputGroup: '!pl-1' },
      false: {},
    },
    hasEndContent: {
      true: { inputGroup: '!pr-1' },
      false: {},
    },
    isInvalid: {
      true: {
        field:
          'border-error-foreground/60 text-error-foreground hover:border-error-foreground data-[focus-within]:border-error-foreground data-[focus-within]:ring-error-foreground/40',
      },
      false: {},
    },
  },
  defaultVariants: {
    size: 'md',
    hasStartContent: false,
    hasEndContent: false,
    isInvalid: false,
  },
})

export type DateInputVariantProps = VariantProps<typeof dateInput>
export type DateInputSlot = keyof ReturnType<typeof dateInput>
