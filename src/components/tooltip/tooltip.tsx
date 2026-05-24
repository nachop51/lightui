import * as React from 'react'
import * as TooltipPrimitive from '@radix-ui/react-tooltip'
import { cn } from '../../utils/cn.ts'
import { tooltip, type TooltipVariantProps } from './tooltip.variants.ts'

export const TooltipProvider = TooltipPrimitive.Provider
export const TooltipRoot = TooltipPrimitive.Root
export const TooltipTrigger = TooltipPrimitive.Trigger
export const TooltipPortal = TooltipPrimitive.Portal

export interface TooltipContentProps
  extends React.ComponentPropsWithoutRef<typeof TooltipPrimitive.Content>,
    TooltipVariantProps {}

export const TooltipContent = React.forwardRef<
  React.ElementRef<typeof TooltipPrimitive.Content>,
  TooltipContentProps
>(({ className, sideOffset = 6, variant, size, ...props }, ref) => (
  <TooltipPrimitive.Content
    ref={ref}
    sideOffset={sideOffset}
    className={cn(tooltip({ variant, size }), className)}
    {...props}
  />
))
TooltipContent.displayName = 'TooltipContent'

export interface TooltipProps extends TooltipVariantProps {
  /** The trigger element (single child). */
  children: React.ReactNode
  /** The tooltip body. Pass any ReactNode. */
  content: React.ReactNode
  /** ms before the tooltip opens on hover. */
  delayDuration?: number
  /** Controlled open state. */
  open?: boolean
  defaultOpen?: boolean
  onOpenChange?: (open: boolean) => void
  side?: TooltipContentProps['side']
  align?: TooltipContentProps['align']
  sideOffset?: number
  classNames?: { content?: string }
  /** Disable the tooltip; trigger renders without wrapping. */
  isDisabled?: boolean
}

/**
 * Convenience wrapper. The Tooltip's `variant` / `size` are independent of
 * the trigger element's variant — a violet `accent` tooltip can wrap a ghost
 * Button just as well as a solid one.
 *
 * For tighter control, compose `TooltipRoot` / `TooltipTrigger` / `TooltipContent`
 * directly.
 */
export function Tooltip({
  children,
  content,
  delayDuration = 200,
  open,
  defaultOpen,
  onOpenChange,
  side = 'top',
  align = 'center',
  sideOffset,
  classNames,
  isDisabled,
  variant,
  size,
}: TooltipProps) {
  if (isDisabled) return <>{children}</>
  return (
    <TooltipRoot
      open={open}
      defaultOpen={defaultOpen}
      onOpenChange={onOpenChange}
      delayDuration={delayDuration}
    >
      <TooltipTrigger asChild>{children}</TooltipTrigger>
      <TooltipPortal>
        <TooltipContent
          side={side}
          align={align}
          sideOffset={sideOffset}
          variant={variant}
          size={size}
          className={classNames?.content}
        >
          {content}
        </TooltipContent>
      </TooltipPortal>
    </TooltipRoot>
  )
}
