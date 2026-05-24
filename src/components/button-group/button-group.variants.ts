import { tv, type VariantProps } from 'tailwind-variants'

export const buttonGroup = tv({
  base: 'inline-flex isolate',
  variants: {
    orientation: {
      horizontal:
        'flex-row [&>*:not(:first-child)]:-ml-px [&>*:focus-visible]:z-10',
      // `self-start` prevents stretching when the group is inside another
      // flex-col parent (the typical layout case).
      vertical:
        'flex-col self-start [&>*:not(:first-child)]:-mt-px [&>*:focus-visible]:z-10',
    },
    fullWidth: {
      true: 'w-full [&>*]:flex-1',
      false: '',
    },
  },
  defaultVariants: { orientation: 'horizontal', fullWidth: false },
})

export type ButtonGroupVariantProps = VariantProps<typeof buttonGroup>
