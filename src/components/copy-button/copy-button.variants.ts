import { tv, type VariantProps } from 'tailwind-variants'

export const copyButton = tv({
  base: [
    'inline-flex cursor-pointer items-center gap-1.5 border border-border bg-background px-2.5 py-1 text-xs font-medium text-muted-foreground',
    'transition-[color,border-color,box-shadow] duration-150 ease-out',
    'hover:border-violet/60 hover:text-violet hover:shadow-sm',
    'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet focus-visible:ring-offset-2 focus-visible:ring-offset-background',
    '[&_svg]:size-3 [&_svg]:shrink-0',
    'disabled:cursor-not-allowed disabled:opacity-50 disabled:hover:border-border disabled:hover:text-muted-foreground disabled:hover:shadow-none',
  ].join(' '),
  variants: {
    isCopied: {
      true: 'anim-copy-pulse border-violet/60 text-violet',
      false: '',
    },
  },
  defaultVariants: { isCopied: false },
})

export type CopyButtonVariantProps = VariantProps<typeof copyButton>
