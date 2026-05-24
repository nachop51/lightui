import { tv, type VariantProps } from 'tailwind-variants'

export const select = tv({
  slots: {
    trigger: [
      'inline-flex items-center justify-between gap-2 w-full bg-transparent',
      'border border-input px-3 text-sm text-foreground',
      'transition-[border-color,box-shadow] duration-150 ease-out',
      'hover:border-violet/40',
      'focus:outline-none focus:border-violet focus:ring-2 focus:ring-ring focus:ring-offset-2 focus:ring-offset-background',
      'disabled:cursor-not-allowed disabled:opacity-50',
      'data-[placeholder]:text-muted-foreground',
    ].join(' '),
    icon: 'shrink-0 size-4 opacity-50',
    content: [
      'z-50 min-w-[var(--radix-select-trigger-width)] overflow-hidden',
      'border border-border bg-popover text-popover-foreground shadow-md',
      'anim-fade-in',
    ].join(' '),
    viewport: 'p-1',
    item: [
      'relative flex w-full cursor-pointer select-none items-center gap-2 py-1.5 pl-2 pr-8 text-sm outline-none',
      // Asymmetric "instant on, slow fade off" highlight (web-tools recipe).
      'transition-colors duration-300 ease-out',
      'data-[disabled]:pointer-events-none data-[disabled]:opacity-50',
      'data-[highlighted]:bg-violet/10 data-[highlighted]:text-violet data-[highlighted]:duration-[25ms]',
    ].join(' '),
    itemIndicator:
      'absolute right-2 inline-flex h-3.5 w-3.5 items-center justify-center text-violet',
    label:
      'py-1.5 pl-2 pr-8 text-xs font-semibold uppercase tracking-wider text-muted-foreground',
    separator: '-mx-1 my-1 h-px bg-border',
  },
  variants: {
    size: {
      sm: { trigger: 'h-9 text-xs' },
      md: { trigger: 'h-10 text-sm' },
      lg: { trigger: 'h-11 text-base' },
    },
    isInvalid: {
      true: {
        trigger:
          'border-error-foreground/60 text-error-foreground hover:border-error-foreground focus:border-error-foreground focus:ring-error-foreground/40',
      },
      false: {},
    },
  },
  defaultVariants: { size: 'md', isInvalid: false },
})

export type SelectVariantProps = VariantProps<typeof select>
export type SelectSlot = keyof ReturnType<typeof select>
