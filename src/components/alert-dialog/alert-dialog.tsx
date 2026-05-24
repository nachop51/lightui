import * as React from 'react'
import * as AlertDialogPrimitive from '@radix-ui/react-alert-dialog'
import { cn } from '../../utils/cn.ts'
import type { SlotsToClasses } from '../../utils/types.ts'
import { useComponentDefaults } from '../../provider/defaults.tsx'
import {
  alertDialog,
  type AlertDialogVariantProps,
} from './alert-dialog.variants.ts'

type AlertDialogSlotName =
  | 'overlay'
  | 'content'
  | 'header'
  | 'title'
  | 'description'
  | 'footer'
  | 'iconWrap'

export const AlertDialog = AlertDialogPrimitive.Root
export const AlertDialogTrigger = AlertDialogPrimitive.Trigger
export const AlertDialogPortal = AlertDialogPrimitive.Portal

export interface AlertDialogContentProps
  extends React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Content>,
    AlertDialogVariantProps {
  classNames?: SlotsToClasses<AlertDialogSlotName>
  /** Optional decorative icon shown left of the title (tone-aware styling). */
  icon?: React.ReactNode
}

export const AlertDialogContent = React.forwardRef<
  React.ElementRef<typeof AlertDialogPrimitive.Content>,
  AlertDialogContentProps
>((rawProps, ref) => {
  const defaults = useComponentDefaults('AlertDialogContent')
  const {
    className,
    classNames,
    children,
    size,
    tone,
    icon,
    ...props
  } = { ...defaults, ...rawProps } as AlertDialogContentProps
  const styles = alertDialog({ size, tone })
  return (
    <AlertDialogPortal>
      <AlertDialogPrimitive.Overlay
        className={cn(styles.overlay(), classNames?.overlay)}
      />
      <AlertDialogPrimitive.Content
        ref={ref}
        className={cn(styles.content(), classNames?.content, className)}
        {...props}
      >
        {icon ? (
          <div className="flex items-start gap-3">
            <span className={cn(styles.iconWrap(), classNames?.iconWrap)}>
              {icon}
            </span>
            <div className="grid flex-1 gap-4">{children}</div>
          </div>
        ) : (
          children
        )}
      </AlertDialogPrimitive.Content>
    </AlertDialogPortal>
  )
})
AlertDialogContent.displayName = 'AlertDialogContent'

export const AlertDialogHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  const styles = alertDialog()
  return <div ref={ref} className={cn(styles.header(), className)} {...props} />
})
AlertDialogHeader.displayName = 'AlertDialogHeader'

export const AlertDialogTitle = React.forwardRef<
  React.ElementRef<typeof AlertDialogPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Title>
>(({ className, ...props }, ref) => {
  const styles = alertDialog()
  return (
    <AlertDialogPrimitive.Title
      ref={ref}
      className={cn(styles.title(), className)}
      {...props}
    />
  )
})
AlertDialogTitle.displayName = 'AlertDialogTitle'

export const AlertDialogDescription = React.forwardRef<
  React.ElementRef<typeof AlertDialogPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof AlertDialogPrimitive.Description>
>(({ className, ...props }, ref) => {
  const styles = alertDialog()
  return (
    <AlertDialogPrimitive.Description
      ref={ref}
      className={cn(styles.description(), className)}
      {...props}
    />
  )
})
AlertDialogDescription.displayName = 'AlertDialogDescription'

export const AlertDialogFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  const styles = alertDialog()
  return <div ref={ref} className={cn(styles.footer(), className)} {...props} />
})
AlertDialogFooter.displayName = 'AlertDialogFooter'

export const AlertDialogAction = AlertDialogPrimitive.Action
export const AlertDialogCancel = AlertDialogPrimitive.Cancel

/** Alias for the props the parent `AlertDialog` (Root) accepts. */
export type AlertDialogProps = React.ComponentPropsWithoutRef<
  typeof AlertDialogPrimitive.Root
>
