import * as React from 'react'
import { cn } from '../../utils/cn.ts'
import { useComponentDefaults } from '../../provider/defaults.tsx'
import { skeleton, type SkeletonVariantProps } from './skeleton.variants.ts'

export interface SkeletonProps
  extends React.HTMLAttributes<HTMLDivElement>,
    SkeletonVariantProps {}

export const Skeleton = React.forwardRef<HTMLDivElement, SkeletonProps>(
  (rawProps, ref) => {
    const defaults = useComponentDefaults('Skeleton')
    const { variant, className, ...props } = { ...defaults, ...rawProps } as SkeletonProps
    return (
      <div
        ref={ref}
        className={cn(skeleton({ variant }), className)}
        aria-hidden="true"
        {...props}
      />
    )
  },
)
Skeleton.displayName = 'Skeleton'
