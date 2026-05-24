import { tv, type VariantProps } from 'tailwind-variants'

export const themeSwitcher = tv({
  slots: {
    trigger: '',
    content: 'min-w-[10rem]',
    item: 'gap-2 [&_svg]:size-3.5',
    iconWrap: 'inline-flex items-center justify-center',
  },
  variants: {
    size: {
      sm: { trigger: 'h-8 w-8 [&_svg]:size-4' },
      md: { trigger: 'h-10 w-10 [&_svg]:size-5' },
    },
  },
  defaultVariants: { size: 'sm' },
})

export type ThemeSwitcherVariantProps = VariantProps<typeof themeSwitcher>
export type ThemeSwitcherSlot = keyof ReturnType<typeof themeSwitcher>
