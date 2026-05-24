import * as React from 'react'
import { cn } from '../../utils/cn.ts'
import { textarea, type TextareaVariantProps } from './textarea.variants.ts'

export interface TextareaProps
  extends Omit<React.TextareaHTMLAttributes<HTMLTextAreaElement>, 'size'>,
    TextareaVariantProps {
  isDisabled?: boolean
  isInvalid?: boolean
}

export const Textarea = React.forwardRef<HTMLTextAreaElement, TextareaProps>(
  ({ size, isInvalid, isDisabled, disabled, className, ...rest }, ref) => (
    <textarea
      ref={ref}
      disabled={isDisabled ?? disabled}
      aria-invalid={isInvalid || undefined}
      data-invalid={isInvalid || undefined}
      className={cn(textarea({ size, isInvalid }), className)}
      {...rest}
    />
  ),
)
Textarea.displayName = 'Textarea'
