import * as React from 'react'
import {
  TimeField as RACTimeField,
  DateInput as RACDateInput,
  Label as RACLabel,
  Text as RACText,
  FieldError as RACFieldError,
  type TimeFieldProps as RACTimeFieldProps,
  type TimeValue,
} from 'react-aria-components'
import { cn } from '../../utils/cn.ts'
import { PaddedDateSegment } from '../../utils/padded-date-segment.tsx'
import type { SlotsToClasses } from '../../utils/types.ts'
import { useComponentDefaults } from '../../provider/defaults.tsx'
import {
  dateInput,
  type DateInputVariantProps,
} from '../date-input/date-input.variants.ts'

type TimeInputSlotName =
  | 'root'
  | 'label'
  | 'field'
  | 'inputGroup'
  | 'segment'
  | 'startContent'
  | 'endContent'
  | 'description'
  | 'errorMessage'

export interface TimeInputProps<T extends TimeValue = TimeValue>
  extends Omit<
      RACTimeFieldProps<T>,
      'className' | 'children' | 'isInvalid'
    >,
    DateInputVariantProps {
  className?: string
  classNames?: SlotsToClasses<TimeInputSlotName>
  label?: React.ReactNode
  description?: React.ReactNode
  errorMessage?: React.ReactNode
  startContent?: React.ReactNode
  endContent?: React.ReactNode
}

export const TimeInput = <T extends TimeValue = TimeValue>(
  rawProps: TimeInputProps<T>,
) => {
  const defaults = useComponentDefaults('TimeInput')
  const {
    className,
    classNames,
    label,
    description,
    errorMessage,
    startContent,
    endContent,
    size,
    isInvalid,
    ...props
  } = { ...defaults, ...rawProps } as TimeInputProps<T>
  const styles = dateInput({
    size,
    hasStartContent: !!startContent,
    hasEndContent: !!endContent,
    isInvalid,
  })

  return (
    <RACTimeField<T>
      {...(props as RACTimeFieldProps<T>)}
      isInvalid={isInvalid}
      className={cn(styles.root(), classNames?.root, className)}
    >
      {label && (
        <RACLabel className={cn(styles.label(), classNames?.label)}>{label}</RACLabel>
      )}
      <div className={cn(styles.field(), classNames?.field)}>
        {startContent && (
          <span className={cn(styles.startContent(), classNames?.startContent)}>
            {startContent}
          </span>
        )}
        <RACDateInput className={cn(styles.inputGroup(), classNames?.inputGroup)}>
          {(segment) => (
            <PaddedDateSegment
              segment={segment}
              className={cn(styles.segment(), classNames?.segment)}
            />
          )}
        </RACDateInput>
        {endContent && (
          <span className={cn(styles.endContent(), classNames?.endContent)}>
            {endContent}
          </span>
        )}
      </div>
      {description && (
        <RACText slot="description" className={cn(styles.description(), classNames?.description)}>
          {description}
        </RACText>
      )}
      {errorMessage && (
        <RACFieldError className={cn(styles.errorMessage(), classNames?.errorMessage)}>
          {errorMessage}
        </RACFieldError>
      )}
    </RACTimeField>
  )
}
TimeInput.displayName = 'TimeInput'
