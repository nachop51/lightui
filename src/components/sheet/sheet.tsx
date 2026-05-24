import * as React from 'react'
import * as DialogPrimitive from '@radix-ui/react-dialog'
import { cn } from '../../utils/cn.ts'
import type { SlotsToClasses } from '../../utils/types.ts'
import { useComponentDefaults } from '../../provider/defaults.tsx'
import { sheet, type SheetVariantProps } from './sheet.variants.ts'

type SheetSlotName =
  | 'overlay'
  | 'content'
  | 'header'
  | 'title'
  | 'description'
  | 'body'
  | 'footer'
  | 'closeButton'

const XIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M18 6 6 18M6 6l12 12" />
  </svg>
)

export const Sheet = DialogPrimitive.Root
export const SheetTrigger = DialogPrimitive.Trigger
export const SheetPortal = DialogPrimitive.Portal
export const SheetClose = DialogPrimitive.Close

export interface SheetContentProps
  extends React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content>,
    SheetVariantProps {
  classNames?: SlotsToClasses<SheetSlotName>
  showCloseButton?: boolean
  closeButtonLabel?: string
}

export const SheetContent = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Content>,
  SheetContentProps
>((rawProps, ref) => {
  const defaults = useComponentDefaults('SheetContent')
  const {
    className,
    classNames,
    children,
    side = 'right',
    size,
    showCloseButton = true,
    closeButtonLabel = 'Close',
    ...props
  } = { ...defaults, ...rawProps } as SheetContentProps
  const styles = sheet({ side, size })

  return (
    <SheetPortal>
      <DialogPrimitive.Overlay
        className={cn(styles.overlay(), classNames?.overlay)}
      />
      <DialogPrimitive.Content
        ref={ref}
        data-side={side}
        className={cn(styles.content(), classNames?.content, className)}
        {...props}
      >
        {children}
        {showCloseButton && (
          <DialogPrimitive.Close
            aria-label={closeButtonLabel}
            className={cn(styles.closeButton(), classNames?.closeButton)}
          >
            <XIcon />
          </DialogPrimitive.Close>
        )}
      </DialogPrimitive.Content>
    </SheetPortal>
  )
})
SheetContent.displayName = 'SheetContent'

export const SheetHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  const styles = sheet()
  return <div ref={ref} className={cn(styles.header(), className)} {...props} />
})
SheetHeader.displayName = 'SheetHeader'

export const SheetTitle = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title>
>(({ className, ...props }, ref) => {
  const styles = sheet()
  return (
    <DialogPrimitive.Title
      ref={ref}
      className={cn(styles.title(), className)}
      {...props}
    />
  )
})
SheetTitle.displayName = 'SheetTitle'

export const SheetDescription = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Description>
>(({ className, ...props }, ref) => {
  const styles = sheet()
  return (
    <DialogPrimitive.Description
      ref={ref}
      className={cn(styles.description(), className)}
      {...props}
    />
  )
})
SheetDescription.displayName = 'SheetDescription'

export const SheetBody = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  const styles = sheet()
  return <div ref={ref} className={cn(styles.body(), className)} {...props} />
})
SheetBody.displayName = 'SheetBody'

export const SheetFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  const styles = sheet()
  return <div ref={ref} className={cn(styles.footer(), className)} {...props} />
})
SheetFooter.displayName = 'SheetFooter'

export type SheetProps = React.ComponentPropsWithoutRef<typeof DialogPrimitive.Root>
