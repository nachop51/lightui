import * as React from 'react'
import * as DialogPrimitive from '@radix-ui/react-dialog'
import { cn } from '../../utils/cn.ts'
import type { SlotsToClasses } from '../../utils/types.ts'
import { useComponentDefaults } from '../../provider/defaults.tsx'
import { dialog, type DialogVariantProps } from './dialog.variants.ts'

type DialogSlotName =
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

export const Dialog = DialogPrimitive.Root
export const DialogTrigger = DialogPrimitive.Trigger
export const DialogPortal = DialogPrimitive.Portal
export const DialogClose = DialogPrimitive.Close

export interface DialogOverlayProps
  extends React.ComponentPropsWithoutRef<typeof DialogPrimitive.Overlay> {}

export const DialogOverlay = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Overlay>,
  DialogOverlayProps
>(({ className, ...props }, ref) => {
  const styles = dialog()
  return (
    <DialogPrimitive.Overlay
      ref={ref}
      className={cn(styles.overlay(), className)}
      {...props}
    />
  )
})
DialogOverlay.displayName = 'DialogOverlay'

export interface DialogContentProps
  extends React.ComponentPropsWithoutRef<typeof DialogPrimitive.Content>,
    DialogVariantProps {
  classNames?: SlotsToClasses<DialogSlotName>
  /** Show the built-in close button (top-right X). Default true. */
  showCloseButton?: boolean
  /** Accessible label for the close button. Default "Close". */
  closeButtonLabel?: string
}

export const DialogContent = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Content>,
  DialogContentProps
>((rawProps, ref) => {
  const defaults = useComponentDefaults('DialogContent')
  const {
    className,
    classNames,
    children,
    size,
    showCloseButton = true,
    closeButtonLabel = 'Close',
    ...props
  } = { ...defaults, ...rawProps } as DialogContentProps
  const styles = dialog({ size })
    return (
      <DialogPortal>
        <DialogPrimitive.Overlay className={cn(styles.overlay(), classNames?.overlay)} />
        <DialogPrimitive.Content
          ref={ref}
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
      </DialogPortal>
    )
})
DialogContent.displayName = 'DialogContent'

export const DialogHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  const styles = dialog()
  return <div ref={ref} className={cn(styles.header(), className)} {...props} />
})
DialogHeader.displayName = 'DialogHeader'

export const DialogTitle = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Title>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Title>
>(({ className, ...props }, ref) => {
  const styles = dialog()
  return (
    <DialogPrimitive.Title
      ref={ref}
      className={cn(styles.title(), className)}
      {...props}
    />
  )
})
DialogTitle.displayName = 'DialogTitle'

export const DialogDescription = React.forwardRef<
  React.ElementRef<typeof DialogPrimitive.Description>,
  React.ComponentPropsWithoutRef<typeof DialogPrimitive.Description>
>(({ className, ...props }, ref) => {
  const styles = dialog()
  return (
    <DialogPrimitive.Description
      ref={ref}
      className={cn(styles.description(), className)}
      {...props}
    />
  )
})
DialogDescription.displayName = 'DialogDescription'

export const DialogBody = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  const styles = dialog()
  return <div ref={ref} className={cn(styles.body(), className)} {...props} />
})
DialogBody.displayName = 'DialogBody'

export const DialogFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  const styles = dialog()
  return <div ref={ref} className={cn(styles.footer(), className)} {...props} />
})
DialogFooter.displayName = 'DialogFooter'

/** Alias for the props the parent `Dialog` (Root) accepts. */
export type DialogProps = React.ComponentPropsWithoutRef<typeof DialogPrimitive.Root>
