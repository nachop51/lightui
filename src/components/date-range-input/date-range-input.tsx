import * as React from 'react'
import {
  DateRangePicker as RACDateRangePicker,
  DateInput as RACDateInput,
  Label as RACLabel,
  Text as RACText,
  FieldError as RACFieldError,
  Group as RACGroup,
  type DateRangePickerProps as RACDateRangePickerProps,
  type DateValue,
} from 'react-aria-components'
import { cn } from '../../utils/cn.ts'
import { PaddedDateSegment } from '../../utils/padded-date-segment.tsx'
import type { SlotsToClasses } from '../../utils/types.ts'
import { useComponentDefaults } from '../../provider/defaults.tsx'
import {
  dateInput,
  type DateInputVariantProps,
} from '../date-input/date-input.variants.ts'

type DateRangeInputSlotName =
  | 'root'
  | 'label'
  | 'field'
  | 'inputGroup'
  | 'segment'
  | 'startContent'
  | 'endContent'
  | 'description'
  | 'errorMessage'
  | 'separator'

export interface DateRangeInputProps<T extends DateValue = DateValue>
  extends Omit<
      RACDateRangePickerProps<T>,
      'className' | 'children' | 'isInvalid'
    >,
    DateInputVariantProps {
  className?: string
  classNames?: SlotsToClasses<DateRangeInputSlotName>
  label?: React.ReactNode
  description?: React.ReactNode
  errorMessage?: React.ReactNode
  startContent?: React.ReactNode
  endContent?: React.ReactNode
}

export const DateRangeInput = <T extends DateValue = DateValue>(
  rawProps: DateRangeInputProps<T>,
) => {
  const defaults = useComponentDefaults('DateRangeInput')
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
  } = { ...defaults, ...rawProps } as DateRangeInputProps<T>
  const styles = dateInput({
    size,
    hasStartContent: !!startContent,
    hasEndContent: !!endContent,
    isInvalid,
  })

  return (
    <RACDateRangePicker<T>
      {...(props as RACDateRangePickerProps<T>)}
      isInvalid={isInvalid}
      className={cn(styles.root(), classNames?.root, className)}
    >
      {label && (
        <RACLabel className={cn(styles.label(), classNames?.label)}>{label}</RACLabel>
      )}
      <RACGroup className={cn(styles.field(), classNames?.field)}>
        {startContent && (
          <span className={cn(styles.startContent(), classNames?.startContent)}>
            {startContent}
          </span>
        )}
        <div className={cn(styles.inputGroup(), classNames?.inputGroup, 'flex items-center w-full')}>
          <RACDateInput slot="start" className="flex items-center gap-0.5">
            {(segment) => (
              <PaddedDateSegment
                segment={segment}
                className={cn(styles.segment(), classNames?.segment)}
              />
            )}
          </RACDateInput>
          <span aria-hidden="true" className={cn(styles.separator(), classNames?.separator)}>
            –
          </span>
          <RACDateInput slot="end" className="flex items-center gap-0.5">
            {(segment) => (
              <PaddedDateSegment
                segment={segment}
                className={cn(styles.segment(), classNames?.segment)}
              />
            )}
          </RACDateInput>
        </div>
        {endContent && (
          <span className={cn(styles.endContent(), classNames?.endContent)}>
            {endContent}
          </span>
        )}
      </RACGroup>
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
    </RACDateRangePicker>
  )
}
DateRangeInput.displayName = 'DateRangeInput'
