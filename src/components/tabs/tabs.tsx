import * as React from 'react'
import * as TabsPrimitive from '@radix-ui/react-tabs'
import { cn } from '../../utils/cn.ts'
import type { SlotsToClasses } from '../../utils/types.ts'
import { useComponentDefaults } from '../../provider/defaults.tsx'
import {
  useTrackedRect,
  useTrackedElementRect,
} from '../../utils/use-tracked-rect.ts'
import { tabs, type TabsVariantProps } from './tabs.variants.ts'

type TabsSlotName =
  | 'root'
  | 'list'
  | 'trigger'
  | 'content'
  | 'activeThumb'
  | 'hoverThumb'

interface TabsCtx extends TabsVariantProps {
  classNames?: SlotsToClasses<TabsSlotName>
}

const TabsContext = React.createContext<TabsCtx>({})

export interface TabsProps
  extends React.ComponentPropsWithoutRef<typeof TabsPrimitive.Root>,
    TabsVariantProps {
  classNames?: SlotsToClasses<TabsSlotName>
}

export const Tabs = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Root>,
  TabsProps
>((rawProps, ref) => {
  const defaults = useComponentDefaults('Tabs')
  const {
    className,
    classNames,
    variant,
    size,
    fullWidth,
    children,
    ...props
  } = { ...defaults, ...rawProps } as TabsProps
  const styles = tabs({ variant, size, fullWidth })
  const ctx: TabsCtx = { variant, size, fullWidth, classNames }
  return (
    <TabsContext.Provider value={ctx}>
      <TabsPrimitive.Root
        ref={ref}
        className={cn(styles.root(), classNames?.root, className)}
        {...props}
      >
        {children}
      </TabsPrimitive.Root>
    </TabsContext.Provider>
  )
})
Tabs.displayName = 'Tabs'

function useTabs(): TabsCtx {
  return React.useContext(TabsContext)
}

export const TabsList = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.List>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.List>
>(({ className, children, onMouseLeave, ...props }, ref) => {
  const { variant, size, fullWidth, classNames } = useTabs()
  const styles = tabs({ variant, size, fullWidth })

  const listRef = React.useRef<HTMLDivElement | null>(null)
  React.useImperativeHandle(ref, () => listRef.current as HTMLDivElement)

  const activeRect = useTrackedRect(listRef, '[data-state="active"]')

  const [hoverTarget, setHoverTarget] = React.useState<HTMLElement | null>(
    null,
  )
  const hoverRect = useTrackedElementRect(listRef, hoverTarget)

  // The line variant skips the hover ghost — the underline is enough.
  const showHoverThumb = variant === 'solid'

  const handleMouseOver = (event: React.MouseEvent<HTMLDivElement>) => {
    const trigger = (event.target as HTMLElement).closest(
      '[role="tab"]',
    ) as HTMLElement | null
    if (!trigger) return
    if (trigger.getAttribute('data-state') === 'active') {
      setHoverTarget(null)
      return
    }
    setHoverTarget(trigger)
  }

  const handleMouseLeave = (e: React.MouseEvent<HTMLDivElement>) => {
    onMouseLeave?.(e)
    setHoverTarget(null)
  }

  return (
    <TabsPrimitive.List
      ref={listRef}
      className={cn(styles.list(), classNames?.list, className)}
      onMouseOver={handleMouseOver}
      onMouseLeave={handleMouseLeave}
      {...props}
    >
      {activeRect && (
        <span
          aria-hidden="true"
          className={cn(styles.activeThumb(), classNames?.activeThumb)}
          style={{
            left: activeRect.left,
            width: activeRect.width,
            transition: 'left 300ms ease-out, width 300ms ease-out',
          }}
        />
      )}
      {showHoverThumb && hoverRect && (
        <span
          aria-hidden="true"
          className={cn(styles.hoverThumb(), classNames?.hoverThumb)}
          style={{
            left: hoverRect.left,
            width: hoverRect.width,
            transition:
              'left 200ms ease-out, width 200ms ease-out, opacity 200ms ease-out',
          }}
        />
      )}
      {children}
    </TabsPrimitive.List>
  )
})
TabsList.displayName = 'TabsList'

export const TabsTrigger = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Trigger>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Trigger>
>(({ className, ...props }, ref) => {
  const { variant, size, fullWidth, classNames } = useTabs()
  const styles = tabs({ variant, size, fullWidth })
  return (
    <TabsPrimitive.Trigger
      ref={ref}
      className={cn(styles.trigger(), classNames?.trigger, className)}
      {...props}
    />
  )
})
TabsTrigger.displayName = 'TabsTrigger'

export const TabsContent = React.forwardRef<
  React.ElementRef<typeof TabsPrimitive.Content>,
  React.ComponentPropsWithoutRef<typeof TabsPrimitive.Content>
>(({ className, ...props }, ref) => {
  const { variant, size, fullWidth, classNames } = useTabs()
  const styles = tabs({ variant, size, fullWidth })
  return (
    <TabsPrimitive.Content
      ref={ref}
      className={cn(styles.content(), classNames?.content, className)}
      {...props}
    />
  )
})
TabsContent.displayName = 'TabsContent'
