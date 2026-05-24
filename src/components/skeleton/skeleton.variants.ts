import { tv, type VariantProps } from 'tailwind-variants'

export const skeleton = tv({
  base: 'animate-pulse bg-muted',
  variants: {
    variant: {
      /** Generic block — author controls width/height via className. */
      default: '',
      /** A line of text. */
      text: 'h-4 w-full',
      /** Round avatar / icon. */
      circle: 'rounded-full aspect-square',
    },
  },
  defaultVariants: { variant: 'default' },
})

export type SkeletonVariantProps = VariantProps<typeof skeleton>
