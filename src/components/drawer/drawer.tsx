import * as React from 'react'
import { Drawer as VaulDrawer } from 'vaul'
import { cn } from '../../utils/cn.ts'
import type { SlotsToClasses } from '../../utils/types.ts'
import { useComponentDefaults } from '../../provider/defaults.tsx'
import { drawer, type DrawerVariantProps } from './drawer.variants.ts'

type DrawerSlotName =
  | 'overlay'
  | 'content'
  | 'handle'
  | 'header'
  | 'title'
  | 'description'
  | 'body'
  | 'footer'

type DrawerRootProps = React.ComponentProps<typeof VaulDrawer.Root>

export type DrawerProps = DrawerRootProps

export const Drawer = (props: DrawerProps) => <VaulDrawer.Root {...props} />
Drawer.displayName = 'Drawer'

export const DrawerTrigger = VaulDrawer.Trigger
export const DrawerPortal = VaulDrawer.Portal
export const DrawerClose = VaulDrawer.Close

export interface DrawerContentProps
  extends React.ComponentPropsWithoutRef<typeof VaulDrawer.Content>,
    DrawerVariantProps {
  classNames?: SlotsToClasses<DrawerSlotName>
  /** Show the drag-handle pill at the top of the drawer. Default true. */
  showHandle?: boolean
}

export const DrawerContent = React.forwardRef<
  React.ElementRef<typeof VaulDrawer.Content>,
  DrawerContentProps
>((rawProps, ref) => {
  const defaults = useComponentDefaults('DrawerContent')
  const {
    className,
    classNames,
    children,
    direction = 'bottom',
    size,
    showHandle = true,
    ...props
  } = { ...defaults, ...rawProps } as DrawerContentProps
  const styles = drawer({ direction, size })

  return (
    <VaulDrawer.Portal>
      <VaulDrawer.Overlay
        className={cn(styles.overlay(), classNames?.overlay)}
      />
      <VaulDrawer.Content
        ref={ref}
        className={cn(styles.content(), classNames?.content, className)}
        {...props}
      >
        {showHandle && direction === 'bottom' && (
          <div className={cn(styles.handle(), classNames?.handle)} />
        )}
        {children}
        {showHandle && direction === 'top' && (
          <div className={cn(styles.handle(), classNames?.handle, 'mt-auto')} />
        )}
      </VaulDrawer.Content>
    </VaulDrawer.Portal>
  )
})
DrawerContent.displayName = 'DrawerContent'

export const DrawerHandle = React.forwardRef<
  React.ElementRef<typeof VaulDrawer.Handle>,
  React.ComponentPropsWithoutRef<typeof VaulDrawer.Handle>
>(({ className, ...props }, ref) => {
  const styles = drawer()
  return (
    <VaulDrawer.Handle
      ref={ref}
      className={cn(styles.handle(), className)}
      {...props}
    />
  )
})
DrawerHandle.displayName = 'DrawerHandle'

export const DrawerHeader = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  const styles = drawer()
  return <div ref={ref} className={cn(styles.header(), className)} {...props} />
})
DrawerHeader.displayName = 'DrawerHeader'

export const DrawerTitle = React.forwardRef<
  React.ElementRef<typeof VaulDrawer.Title>,
  React.ComponentPropsWithoutRef<typeof VaulDrawer.Title>
>(({ className, ...props }, ref) => {
  const styles = drawer()
  return (
    <VaulDrawer.Title
      ref={ref}
      className={cn(styles.title(), className)}
      {...props}
    />
  )
})
DrawerTitle.displayName = 'DrawerTitle'

export const DrawerDescription = React.forwardRef<
  React.ElementRef<typeof VaulDrawer.Description>,
  React.ComponentPropsWithoutRef<typeof VaulDrawer.Description>
>(({ className, ...props }, ref) => {
  const styles = drawer()
  return (
    <VaulDrawer.Description
      ref={ref}
      className={cn(styles.description(), className)}
      {...props}
    />
  )
})
DrawerDescription.displayName = 'DrawerDescription'

export const DrawerBody = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  const styles = drawer()
  return <div ref={ref} className={cn(styles.body(), className)} {...props} />
})
DrawerBody.displayName = 'DrawerBody'

export const DrawerFooter = React.forwardRef<
  HTMLDivElement,
  React.HTMLAttributes<HTMLDivElement>
>(({ className, ...props }, ref) => {
  const styles = drawer()
  return <div ref={ref} className={cn(styles.footer(), className)} {...props} />
})
DrawerFooter.displayName = 'DrawerFooter'
