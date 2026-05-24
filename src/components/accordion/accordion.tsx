import * as React from 'react'
import * as AccordionPrimitive from '@radix-ui/react-accordion'
import type {
  AccordionSingleProps,
  AccordionMultipleProps,
} from '@radix-ui/react-accordion'
import { cn } from '../../utils/cn.ts'
import type { SlotsToClasses } from '../../utils/types.ts'
import { useComponentDefaults } from '../../provider/defaults.tsx'
import { accordion, type AccordionVariantProps } from './accordion.variants.ts'

type AccordionSlotName =
  | 'root'
  | 'item'
  | 'header'
  | 'trigger'
  | 'content'
  | 'contentInner'

interface AccordionContextValue extends AccordionVariantProps {
  classNames?: SlotsToClasses<AccordionSlotName>
}
const AccordionContext = React.createContext<AccordionContextValue>({})

type SharedProps = AccordionVariantProps & {
  classNames?: SlotsToClasses<AccordionSlotName>
}

/**
 * `type` is required by Radix to discriminate single vs multiple mode, but we
 * default to `'single'` + `collapsible` when omitted. Keep both shapes
 * available so consumers get full type narrowing if they opt into multiple.
 */
export type AccordionProps =
  | (Omit<AccordionSingleProps, 'type'> & { type?: 'single' } & SharedProps)
  | (AccordionMultipleProps & SharedProps)

export const Accordion = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Root>,
  AccordionProps
>((rawProps, ref) => {
  const defaults = useComponentDefaults('Accordion')
  const merged = { ...(defaults as object), ...(rawProps as object) } as Record<
    string,
    unknown
  >
  const {
    variant,
    size,
    classNames,
    className,
    type,
    collapsible,
    ...rest
  } = merged as SharedProps & {
    className?: string
    type?: 'single' | 'multiple'
    collapsible?: boolean
  }
  const styles = accordion({ variant, size })
  const resolvedType = type ?? 'single'
  const rootProps =
    resolvedType === 'multiple'
      ? ({ ...rest, type: 'multiple' } as AccordionMultipleProps)
      : ({
          collapsible: collapsible ?? true,
          ...rest,
          type: 'single',
        } as AccordionSingleProps)
  return (
    <AccordionContext.Provider value={{ variant, size, classNames }}>
      <AccordionPrimitive.Root
        ref={ref}
        className={cn(styles.root(), classNames?.root, className)}
        {...rootProps}
      />
    </AccordionContext.Provider>
  )
})
Accordion.displayName = 'Accordion'

export interface AccordionItemProps
  extends React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Item> {}

export const AccordionItem = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Item>,
  AccordionItemProps
>(({ className, ...props }, ref) => {
  const ctx = React.useContext(AccordionContext)
  const styles = accordion({ variant: ctx.variant, size: ctx.size })
  return (
    <AccordionPrimitive.Item
      ref={ref}
      className={cn(styles.item(), ctx.classNames?.item, className)}
      {...props}
    />
  )
})
AccordionItem.displayName = 'AccordionItem'

const ChevronIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="m6 9 6 6 6-6" />
  </svg>
)

export interface AccordionTriggerProps
  extends React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Trigger> {
  /** Hide the default chevron icon. */
  hideChevron?: boolean
}

export const AccordionTrigger = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Trigger>,
  AccordionTriggerProps
>(({ className, children, hideChevron, ...props }, ref) => {
  const ctx = React.useContext(AccordionContext)
  const styles = accordion({ variant: ctx.variant, size: ctx.size })
  return (
    <AccordionPrimitive.Header
      className={cn(styles.header(), ctx.classNames?.header)}
    >
      <AccordionPrimitive.Trigger
        ref={ref}
        className={cn(styles.trigger(), ctx.classNames?.trigger, className)}
        {...props}
      >
        {children}
        {!hideChevron && <ChevronIcon />}
      </AccordionPrimitive.Trigger>
    </AccordionPrimitive.Header>
  )
})
AccordionTrigger.displayName = 'AccordionTrigger'

export interface AccordionContentProps
  extends React.ComponentPropsWithoutRef<typeof AccordionPrimitive.Content> {}

export const AccordionContent = React.forwardRef<
  React.ElementRef<typeof AccordionPrimitive.Content>,
  AccordionContentProps
>(({ className, children, ...props }, ref) => {
  const ctx = React.useContext(AccordionContext)
  const styles = accordion({ variant: ctx.variant, size: ctx.size })
  return (
    <AccordionPrimitive.Content
      ref={ref}
      className={cn(styles.content(), ctx.classNames?.content, className)}
      {...props}
    >
      <div className={cn(styles.contentInner(), ctx.classNames?.contentInner)}>
        {children}
      </div>
    </AccordionPrimitive.Content>
  )
})
AccordionContent.displayName = 'AccordionContent'
