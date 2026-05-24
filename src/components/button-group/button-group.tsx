import * as React from 'react'
import { cn } from '../../utils/cn.ts'
import { useComponentDefaults } from '../../provider/defaults.tsx'
import type { ButtonVariantProps } from '../button/button.variants.ts'
import {
  buttonGroup,
  type ButtonGroupVariantProps,
} from './button-group.variants.ts'

export interface ButtonGroupContextValue {
  variant?: ButtonVariantProps['variant']
  size?: ButtonVariantProps['size']
  isDisabled?: boolean
  isInGroup: true
}

const ButtonGroupContext =
  React.createContext<ButtonGroupContextValue | null>(null)

/**
 * Reads the surrounding `<ButtonGroup>` context if any. Buttons merge these
 * values *between* their own `useComponentDefaults('Button')` and the
 * user-provided props (group cascades override globals, user props win).
 */
export function useButtonGroup(): ButtonGroupContextValue | null {
  return React.useContext(ButtonGroupContext)
}

export interface ButtonGroupProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'role'>,
    ButtonGroupVariantProps {
  /** Cascades to every child Button as its default `variant`. */
  variant?: ButtonVariantProps['variant']
  /** Cascades to every child Button as its default `size`. */
  size?: ButtonVariantProps['size']
  /** Disables every child Button. */
  isDisabled?: boolean
}

export const ButtonGroup = React.forwardRef<HTMLDivElement, ButtonGroupProps>(
  (rawProps, ref) => {
    const defaults = useComponentDefaults('ButtonGroup')
    const {
      className,
      children,
      variant,
      size,
      isDisabled,
      orientation,
      fullWidth,
      ...props
    } = { ...defaults, ...rawProps } as ButtonGroupProps

    const ctx: ButtonGroupContextValue = {
      variant,
      size,
      isDisabled,
      isInGroup: true,
    }

    return (
      <ButtonGroupContext.Provider value={ctx}>
        <div
          ref={ref}
          role="group"
          className={cn(buttonGroup({ orientation, fullWidth }), className)}
          {...props}
        >
          {children}
        </div>
      </ButtonGroupContext.Provider>
    )
  },
)
ButtonGroup.displayName = 'ButtonGroup'
