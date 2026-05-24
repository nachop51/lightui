import { tv, type VariantProps } from 'tailwind-variants'

export const card = tv({
  slots: {
    base: 'border border-border bg-card text-card-foreground shadow-sm',
    header: 'flex flex-col space-y-1.5 p-6',
    body: 'p-6 pt-0',
    footer: 'flex items-center p-6 pt-0',
    title: 'text-lg font-semibold leading-none tracking-tight font-mono',
    description: 'text-sm text-muted-foreground',
  },
  variants: {
    isHoverable: {
      true: {
        // Asymmetric "instant on, slow fade off" hover (web-tools recipe).
        // Snaps to the violet border + lifted shadow in 25 ms, fades back to
        // the resting state over 300 ms.
        base: 'transition-[border-color,box-shadow] duration-300 ease-out hover:shadow hover:border-violet/50 hover:duration-[25ms]',
      },
      false: {},
    },
  },
  defaultVariants: { isHoverable: false },
})

export type CardVariantProps = VariantProps<typeof card>
export type CardSlot = keyof ReturnType<typeof card>
