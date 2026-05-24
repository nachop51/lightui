import * as React from 'react'
import * as SeparatorPrimitive from '@radix-ui/react-separator'
import { cn } from '../../utils/cn.ts'

export interface SeparatorProps
  extends React.ComponentPropsWithoutRef<typeof SeparatorPrimitive.Root> {}

export const Separator = React.forwardRef<
  React.ElementRef<typeof SeparatorPrimitive.Root>,
  SeparatorProps
>(
  (
    { className, orientation = 'horizontal', decorative = true, ...props },
    ref,
  ) => (
    <SeparatorPrimitive.Root
      ref={ref}
      decorative={decorative}
      orientation={orientation}
      className={cn(
        'shrink-0 bg-border',
        orientation === 'horizontal'
          ? 'h-px w-full'
          : // `self-stretch` lets the vertical separator fill the cross-axis
            // of a flex parent. `min-h-4` keeps it visible when the parent has
            // no defined height.
            'w-px self-stretch min-h-4',
        className,
      )}
      {...props}
    />
  ),
)
Separator.displayName = 'Separator'
