import * as React from 'react'
import { cn } from '../../utils/cn.ts'
import type { SlotsToClasses } from '../../utils/types.ts'
import { input, type InputVariantProps } from './input.variants.ts'

type InputSlotName = 'base' | 'input' | 'startContent' | 'endContent'

export interface InputProps
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, 'size'>,
    Omit<InputVariantProps, 'hasStartContent' | 'hasEndContent'> {
  isDisabled?: boolean
  startContent?: React.ReactNode
  endContent?: React.ReactNode
  classNames?: SlotsToClasses<InputSlotName>
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (props, ref) => {
    const {
      size,
      isInvalid,
      isReadOnly,
      isDisabled,
      startContent,
      endContent,
      className,
      classNames,
      disabled,
      readOnly,
      ...rest
    } = props

    const styles = input({
      size,
      isInvalid,
      isReadOnly: isReadOnly ?? readOnly,
      hasStartContent: Boolean(startContent),
      hasEndContent: Boolean(endContent),
    })

    const inputEl = (
      <input
        ref={ref}
        disabled={isDisabled ?? disabled}
        readOnly={isReadOnly ?? readOnly}
        aria-invalid={isInvalid || undefined}
        data-invalid={isInvalid || undefined}
        className={cn(styles.input(), classNames?.input, className)}
        {...rest}
      />
    )

    if (!startContent && !endContent) {
      return inputEl
    }

    return (
      <div className={cn(styles.base(), classNames?.base)}>
        {startContent && (
          <span className={cn(styles.startContent(), classNames?.startContent)}>
            {startContent}
          </span>
        )}
        {inputEl}
        {endContent && (
          <span className={cn(styles.endContent(), classNames?.endContent)}>
            {endContent}
          </span>
        )}
      </div>
    )
  },
)
Input.displayName = 'Input'
