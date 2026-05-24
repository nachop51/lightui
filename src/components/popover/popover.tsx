import * as React from 'react'
import * as PopoverPrimitive from '@radix-ui/react-popover'
import { cn } from '../../utils/cn.ts'
import { useComponentDefaults } from '../../provider/defaults.tsx'
import { popover, type PopoverVariantProps } from './popover.variants.ts'

export const Popover = PopoverPrimitive.Root
export const PopoverTrigger = PopoverPrimitive.Trigger
export const PopoverAnchor = PopoverPrimitive.Anchor
export const PopoverClose = PopoverPrimitive.Close
export const PopoverPortal = PopoverPrimitive.Portal

export interface PopoverContentProps
  extends React.ComponentPropsWithoutRef<typeof PopoverPrimitive.Content>,
    PopoverVariantProps {}

export const PopoverContent = React.forwardRef<
  React.ElementRef<typeof PopoverPrimitive.Content>,
  PopoverContentProps
>((rawProps, ref) => {
  const defaults = useComponentDefaults('PopoverContent')
  const {
    className,
    size,
    align = 'center',
    sideOffset = 6,
    ...props
  } = { ...defaults, ...rawProps } as PopoverContentProps
  return (
    <PopoverPortal>
      <PopoverPrimitive.Content
        ref={ref}
        align={align}
        sideOffset={sideOffset}
        className={cn(popover({ size }), className)}
        {...props}
      />
    </PopoverPortal>
  )
})
PopoverContent.displayName = 'PopoverContent'

export type PopoverProps = React.ComponentPropsWithoutRef<
  typeof PopoverPrimitive.Root
>
