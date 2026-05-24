import * as React from 'react'
import * as SelectPrimitive from '@radix-ui/react-select'
import { cn } from '../../utils/cn.ts'
import type { SlotsToClasses } from '../../utils/types.ts'
import { select, type SelectVariantProps } from './select.variants.ts'

type SelectSlotName =
  | 'trigger'
  | 'icon'
  | 'content'
  | 'viewport'
  | 'item'
  | 'itemIndicator'
  | 'label'
  | 'separator'

const ChevronDown = ({ className }: { className?: string }) => (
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
    <path d="m6 9 6 6 6-6" />
  </svg>
)

const Check = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="3"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M20 6 9 17l-5-5" />
  </svg>
)

export interface SelectProps
  extends Omit<
      React.ComponentPropsWithoutRef<typeof SelectPrimitive.Root>,
      'children'
    >,
    SelectVariantProps {
  /** Placeholder shown when no value is selected. */
  placeholder?: React.ReactNode
  /** Optional aria-label for the trigger when there's no visible Label. */
  'aria-label'?: string
  /** The list contents — typically `<SelectItem>` and `<SelectSeparator>` children. */
  children: React.ReactNode
  /** Per-slot className overrides. */
  classNames?: SlotsToClasses<SelectSlotName>
  /** Convenience: applies to the trigger. */
  className?: string
  /** Optional id forwarded to the trigger element. */
  id?: string
  /** Override for the trigger's chevron content. */
  endContent?: React.ReactNode
  /** Forwarded to disable the trigger. */
  isDisabled?: boolean
  /** Side of the popover content relative to the trigger. */
  side?: 'top' | 'right' | 'bottom' | 'left'
  /** Width behavior of the popover. */
  position?: 'item-aligned' | 'popper'
}

export const Select = ({
  size,
  isInvalid,
  placeholder,
  children,
  classNames,
  className,
  id,
  endContent,
  isDisabled,
  side = 'bottom',
  position = 'popper',
  disabled,
  ...rootProps
}: SelectProps) => {
  const styles = select({ size, isInvalid })
  const triggerDisabled = isDisabled ?? disabled

  return (
    <SelectPrimitive.Root disabled={triggerDisabled} {...rootProps}>
      <SelectPrimitive.Trigger
        id={id}
        className={cn(styles.trigger(), classNames?.trigger, className)}
        aria-invalid={isInvalid || undefined}
      >
        <SelectPrimitive.Value placeholder={placeholder} />
        <SelectPrimitive.Icon
          asChild
          className={cn(styles.icon(), classNames?.icon)}
        >
          {endContent ?? <ChevronDown />}
        </SelectPrimitive.Icon>
      </SelectPrimitive.Trigger>
      <SelectPrimitive.Portal>
        <SelectPrimitive.Content
          className={cn(styles.content(), classNames?.content)}
          position={position}
          side={side}
          sideOffset={4}
        >
          <SelectPrimitive.Viewport
            className={cn(styles.viewport(), classNames?.viewport)}
          >
            {children}
          </SelectPrimitive.Viewport>
        </SelectPrimitive.Content>
      </SelectPrimitive.Portal>
    </SelectPrimitive.Root>
  )
}

export interface SelectItemProps
  extends React.ComponentPropsWithoutRef<typeof SelectPrimitive.Item> {
  classNames?: SlotsToClasses<'item' | 'itemIndicator'>
}

export const SelectItem = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Item>,
  SelectItemProps
>(({ className, children, classNames, ...props }, ref) => {
  const styles = select()
  return (
    <SelectPrimitive.Item
      ref={ref}
      className={cn(styles.item(), classNames?.item, className)}
      {...props}
    >
      <SelectPrimitive.ItemText>{children}</SelectPrimitive.ItemText>
      <SelectPrimitive.ItemIndicator
        className={cn(styles.itemIndicator(), classNames?.itemIndicator)}
      >
        <Check />
      </SelectPrimitive.ItemIndicator>
    </SelectPrimitive.Item>
  )
})
SelectItem.displayName = 'SelectItem'

export const SelectGroup = SelectPrimitive.Group

export const SelectLabel = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Label>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Label>
>(({ className, ...props }, ref) => {
  const styles = select()
  return (
    <SelectPrimitive.Label
      ref={ref}
      className={cn(styles.label(), className)}
      {...props}
    />
  )
})
SelectLabel.displayName = 'SelectLabel'

export const SelectSeparator = React.forwardRef<
  React.ElementRef<typeof SelectPrimitive.Separator>,
  React.ComponentPropsWithoutRef<typeof SelectPrimitive.Separator>
>(({ className, ...props }, ref) => {
  const styles = select()
  return (
    <SelectPrimitive.Separator
      ref={ref}
      className={cn(styles.separator(), className)}
      {...props}
    />
  )
})
SelectSeparator.displayName = 'SelectSeparator'
