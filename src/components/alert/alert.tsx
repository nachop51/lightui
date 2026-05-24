import * as React from 'react'
import { cn } from '../../utils/cn.ts'
import { useComponentDefaults } from '../../provider/defaults.tsx'
import type { SlotsToClasses } from '../../utils/types.ts'
import { alert, type AlertVariantProps, type AlertSlot } from './alert.variants.ts'

export interface AlertProps
  extends Omit<
      React.HTMLAttributes<HTMLDivElement>,
      'title' | keyof AlertVariantProps
    >,
    AlertVariantProps {
  /** Icon rendered at the start. Pass `null` to disable; defaults to a variant-appropriate glyph. */
  icon?: React.ReactNode
  /** Convenience for the title slot (otherwise use <AlertTitle>). */
  title?: React.ReactNode
  classNames?: SlotsToClasses<AlertSlot>
}

const ICONS: Record<string, React.ReactNode> = {
  note: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <path d="M12 16v-4M12 8h.01" />
    </svg>
  ),
  tip: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M9 18h6M10 22h4M12 2a7 7 0 0 0-4 12.7c.6.6 1 1.5 1 2.3v1h6v-1c0-.8.4-1.7 1-2.3A7 7 0 0 0 12 2Z" />
    </svg>
  ),
  warning: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M10.3 3.86 1.82 18a2 2 0 0 0 1.7 3h16.96a2 2 0 0 0 1.7-3L13.7 3.86a2 2 0 0 0-3.4 0Z" />
      <path d="M12 9v4M12 17h.01" />
    </svg>
  ),
  destructive: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <circle cx="12" cy="12" r="10" />
      <path d="m15 9-6 6M9 9l6 6" />
    </svg>
  ),
  neutral: null,
}

export const Alert = React.forwardRef<HTMLDivElement, AlertProps>(
  ({ className, classNames, variant, isCompact, icon, title, children, ...props }, ref) => {
    const defaults = useComponentDefaults('Alert')
    const v = (variant ?? defaults.variant ?? 'note') as NonNullable<AlertVariantProps['variant']>
    const styles = alert({ variant: v, isCompact })
    const resolvedIcon = icon === undefined ? ICONS[v] : icon

    return (
      <div
        ref={ref}
        role="alert"
        className={cn(styles.root(), classNames?.root, className)}
        {...props}
      >
        {!isCompact && resolvedIcon !== null && (
          <span className={cn(styles.icon(), classNames?.icon)}>{resolvedIcon}</span>
        )}
        {title && (
          <AlertTitle className={cn(styles.title(), classNames?.title)}>
            {title}
          </AlertTitle>
        )}
        {children && (
          <AlertDescription className={cn(styles.description(), classNames?.description)}>
            {children}
          </AlertDescription>
        )}
      </div>
    )
  },
)
Alert.displayName = 'Alert'

export interface AlertTitleProps extends React.HTMLAttributes<HTMLHeadingElement> {}

export const AlertTitle = React.forwardRef<HTMLHeadingElement, AlertTitleProps>(
  ({ className, ...props }, ref) => (
    <h5
      ref={ref}
      className={cn('font-semibold text-sm leading-none tracking-tight', className)}
      {...props}
    />
  ),
)
AlertTitle.displayName = 'AlertTitle'

export interface AlertDescriptionProps extends React.HTMLAttributes<HTMLParagraphElement> {}

export const AlertDescription = React.forwardRef<HTMLParagraphElement, AlertDescriptionProps>(
  ({ className, ...props }, ref) => (
    <div
      ref={ref}
      className={cn('text-sm [&_p]:leading-relaxed', className)}
      {...props}
    />
  ),
)
AlertDescription.displayName = 'AlertDescription'
