import * as React from 'react'
import { forwardRef } from '../../utils/forward-ref.ts'
import { cn } from '../../utils/cn.ts'
import { useRipple } from '../../utils/use-ripple.ts'
import { useComponentDefaults } from '../../provider/defaults.tsx'
import { useButtonGroup } from '../button-group/button-group.tsx'
import { button, type ButtonVariantProps } from './button.variants.ts'
import type { HTMLLightUIProps } from '../../utils/types.ts'

export interface ButtonProps
  extends Omit<HTMLLightUIProps<'button'>, keyof ButtonVariantProps>,
    ButtonVariantProps {
  isDisabled?: boolean
  startContent?: React.ReactNode
  endContent?: React.ReactNode
  spinner?: React.ReactNode
  /** Show a click ripple animation. Default true (except for `link` variant). */
  ripple?: boolean
}

const DefaultSpinner = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    className="animate-spin"
    aria-hidden="true"
  >
    <circle
      cx="12"
      cy="12"
      r="9"
      stroke="currentColor"
      strokeOpacity="0.25"
      strokeWidth="3"
    />
    <path
      d="M12 3a9 9 0 0 1 9 9"
      stroke="currentColor"
      strokeWidth="3"
      strokeLinecap="round"
    />
  </svg>
)

export const Button = forwardRef<'button', ButtonProps>((props, ref) => {
  const defaults = useComponentDefaults('Button')
  const group = useButtonGroup()
  const groupCascade: Partial<ButtonProps> = group
    ? {
        ...(group.variant !== undefined && { variant: group.variant }),
        ...(group.size !== undefined && { size: group.size }),
        ...(group.isDisabled !== undefined && { isDisabled: group.isDisabled }),
      }
    : {}
  const merged = { ...defaults, ...groupCascade, ...props } as ButtonProps & {
    className?: string
    type?: string
    onPointerDown?: React.PointerEventHandler<HTMLElement>
  }
  const {
    as,
    variant,
    size,
    isIconOnly,
    isLoading,
    fullWidth,
    isDisabled,
    startContent,
    endContent,
    spinner,
    ripple,
    className,
    children,
    type,
    ...rest
  } = merged

  const Component = (as ?? 'button') as React.ElementType
  const isNativeButton = Component === 'button'
  const rippleEnabled = ripple !== false && variant !== 'link' && !isDisabled && !isLoading
  const { ripples, trigger } = useRipple()
  const onClick = (rest as { onClick?: React.MouseEventHandler<HTMLElement> }).onClick

  const handleClick: React.MouseEventHandler<HTMLElement> = (event) => {
    onClick?.(event)
    if (rippleEnabled && !event.defaultPrevented) trigger(event)
  }

  // Strip onClick from rest so we apply the wrapped handler instead.
  const { onClick: _omit, ...restNoClick } = rest as { onClick?: unknown } & Record<string, unknown>
  void _omit

  return (
    <Component
      ref={ref}
      type={isNativeButton ? (type ?? 'button') : type}
      disabled={isNativeButton ? isDisabled || isLoading : undefined}
      aria-disabled={!isNativeButton && (isDisabled || isLoading) ? true : undefined}
      data-loading={isLoading || undefined}
      data-disabled={isDisabled || undefined}
      className={cn(
        button({ variant, size, isIconOnly, isLoading, fullWidth }),
        className,
      )}
      onClick={rippleEnabled || onClick ? handleClick : undefined}
      {...restNoClick}
    >
      {isLoading ? (spinner ?? <DefaultSpinner />) : startContent}
      {children}
      {!isLoading && endContent}
      {rippleEnabled && ripples.length > 0 && (
        <span aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
          {ripples.map((r) => (
            <span
              key={r.id}
              className="anim-ripple absolute rounded-full bg-current"
              style={{
                left: r.x,
                top: r.y,
                width: r.size,
                height: r.size,
              }}
            />
          ))}
        </span>
      )}
    </Component>
  )
})
Button.displayName = 'Button'
