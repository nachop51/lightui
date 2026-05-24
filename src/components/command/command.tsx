import * as React from 'react'
import { Command as CommandPrimitive } from 'cmdk'
import { cn } from '../../utils/cn.ts'
import {
  Dialog,
  DialogContent,
  DialogTitle,
  type DialogContentProps,
  type DialogProps,
} from '../dialog/dialog.tsx'
import { command } from './command.variants.ts'

const SearchIcon = ({ className }: { className?: string }) => (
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
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.3-4.3" />
  </svg>
)

const styles = command()

export interface CommandProps
  extends React.ComponentPropsWithoutRef<typeof CommandPrimitive> {}

export const Command = React.forwardRef<
  React.ElementRef<typeof CommandPrimitive>,
  CommandProps
>(({ className, ...props }, ref) => (
  <CommandPrimitive
    ref={ref}
    className={cn(styles.root(), className)}
    {...props}
  />
))
Command.displayName = 'Command'

export interface CommandInputProps
  extends Omit<
    React.ComponentPropsWithoutRef<typeof CommandPrimitive.Input>,
    'children'
  > {
  /** Override the leading search icon. */
  icon?: React.ReactNode
}

export const CommandInput = React.forwardRef<
  React.ElementRef<typeof CommandPrimitive.Input>,
  CommandInputProps
>(({ className, icon, ...props }, ref) => (
  <div className={styles.inputWrapper()} cmdk-input-wrapper="">
    {icon ?? <SearchIcon />}
    <CommandPrimitive.Input
      ref={ref}
      className={cn(styles.input(), className)}
      {...props}
    />
  </div>
))
CommandInput.displayName = 'CommandInput'

export const CommandList = React.forwardRef<
  React.ElementRef<typeof CommandPrimitive.List>,
  React.ComponentPropsWithoutRef<typeof CommandPrimitive.List>
>(({ className, ...props }, ref) => (
  <CommandPrimitive.List
    ref={ref}
    className={cn(styles.list(), className)}
    {...props}
  />
))
CommandList.displayName = 'CommandList'

export const CommandEmpty = React.forwardRef<
  React.ElementRef<typeof CommandPrimitive.Empty>,
  React.ComponentPropsWithoutRef<typeof CommandPrimitive.Empty>
>(({ className, ...props }, ref) => (
  <CommandPrimitive.Empty
    ref={ref}
    className={cn(styles.empty(), className)}
    {...props}
  />
))
CommandEmpty.displayName = 'CommandEmpty'

export const CommandGroup = React.forwardRef<
  React.ElementRef<typeof CommandPrimitive.Group>,
  React.ComponentPropsWithoutRef<typeof CommandPrimitive.Group>
>(({ className, ...props }, ref) => (
  <CommandPrimitive.Group
    ref={ref}
    className={cn(styles.group(), className)}
    {...props}
  />
))
CommandGroup.displayName = 'CommandGroup'

export const CommandSeparator = React.forwardRef<
  React.ElementRef<typeof CommandPrimitive.Separator>,
  React.ComponentPropsWithoutRef<typeof CommandPrimitive.Separator>
>(({ className, ...props }, ref) => (
  <CommandPrimitive.Separator
    ref={ref}
    className={cn(styles.separator(), className)}
    {...props}
  />
))
CommandSeparator.displayName = 'CommandSeparator'

export const CommandItem = React.forwardRef<
  React.ElementRef<typeof CommandPrimitive.Item>,
  React.ComponentPropsWithoutRef<typeof CommandPrimitive.Item>
>(({ className, ...props }, ref) => (
  <CommandPrimitive.Item
    ref={ref}
    className={cn(styles.item(), className)}
    {...props}
  />
))
CommandItem.displayName = 'CommandItem'

export interface CommandShortcutProps extends React.HTMLAttributes<HTMLSpanElement> {}

export const CommandShortcut: React.FC<CommandShortcutProps> = ({
  className,
  ...props
}) => <span className={cn(styles.shortcut(), className)} {...props} />
CommandShortcut.displayName = 'CommandShortcut'

export interface CommandDialogProps extends DialogProps {
  /** Override the inner DialogContent's props (size, classNames…). */
  contentProps?: Omit<DialogContentProps, 'children'>
  children?: React.ReactNode
  /** Accessible label for the palette. Default "Command menu". */
  label?: string
}

/**
 * Modal command palette. Wraps a <Command> inside a Dialog with size=lg and
 * the popover surface treatment. Open imperatively via `open` + `onOpenChange`
 * (typically toggled by a ⌘K listener at the app root).
 */
export const CommandDialog: React.FC<CommandDialogProps> = ({
  children,
  contentProps,
  label = 'Command menu',
  ...dialogProps
}) => (
  <Dialog {...dialogProps}>
    <DialogContent
      size="lg"
      showCloseButton={false}
      {...contentProps}
      classNames={{
        ...(contentProps?.classNames ?? {}),
        content: cn(styles.dialogContent(), contentProps?.classNames?.content),
      }}
    >
      <DialogTitle className="sr-only">{label}</DialogTitle>
      <Command label={label}>{children}</Command>
    </DialogContent>
  </Dialog>
)
CommandDialog.displayName = 'CommandDialog'
