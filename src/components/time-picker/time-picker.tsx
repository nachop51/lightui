import * as React from 'react'
import * as PopoverPrimitive from '@radix-ui/react-popover'
import { Time } from '@internationalized/date'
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
import {
  ClockFace,
  MsSegment,
  TimeColumns,
  clampMsDigits,
  granularityFor,
  tupleToMs,
  type SharedSlots,
  type TimeApi,
  type TimePart,
  type TimePickerPrecision,
  type TimePickerVariant,
} from './parts.tsx'

type TimePickerSlotName =
  | 'root'
  | 'label'
  | 'field'
  | 'inputGroup'
  | 'segment'
  | 'trigger'
  | 'popover'
  | 'description'
  | 'errorMessage'
  | SharedSlots

export type { TimePickerPrecision, TimePickerVariant }

export interface TimePickerProps<T extends TimeValue = TimeValue>
  extends Omit<
      RACTimeFieldProps<T>,
      'className' | 'children' | 'isInvalid' | 'granularity'
    >,
    DateInputVariantProps {
  className?: string
  classNames?: SlotsToClasses<TimePickerSlotName>
  label?: React.ReactNode
  description?: React.ReactNode
  errorMessage?: React.ReactNode
  /**
   * How precise the picker is. Adds a column per step and surfaces another
   * segment in the field.
   *  - `'hour'`   → hh
   *  - `'minute'` → hh : mm   (default)
   *  - `'second'` → hh : mm : ss
   *  - `'ms'`     → hh : mm : ss . sss
   */
  precision?: TimePickerPrecision
  /**
   * Popover style. `'list'` = scrollable hh/mm/ss columns. `'clock'` =
   * analog clock face with HH / MM / SS tabs. `'clock'` is silently coerced
   * to `'list'` when `precision === 'ms'` (the clock has no place for ms).
   */
  variant?: TimePickerVariant
  /** 12-hour clock (adds AM/PM) or 24-hour. Default 24. */
  hourCycle?: 12 | 24
  /**
   * How many ms digits to display & let the user pick: `1` (deciseconds),
   * `2` (centiseconds), or `3` (milliseconds). Default 3.
   * Underlying value is always stored as full 0–999 ms.
   */
  msDigits?: 1 | 2 | 3
  /** Stride between adjacent hour options. Default 1. */
  hourStep?: number
  /** Stride between adjacent minute options (e.g. 5 → 00, 05, 10…). Default 1. */
  minuteStep?: number
  /** Stride between adjacent second options. Default 1. */
  secondStep?: number
  /**
   * How many ms each ArrowUp/Down bumps the ms segment, and the stride
   * between adjacent ms column options when precision='ms'. Default 10.
   */
  msStep?: number
}

const ClockIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
)

export const TimePicker = <T extends TimeValue = TimeValue>(
  rawProps: TimePickerProps<T>,
) => {
  const defaults = useComponentDefaults('TimePicker')
  const {
    className,
    classNames,
    label,
    description,
    errorMessage,
    size,
    isInvalid,
    precision = 'minute',
    variant = 'list',
    hourCycle = 24,
    msDigits: msDigitsRaw = 3,
    hourStep = 1,
    minuteStep = 1,
    secondStep = 1,
    msStep = 10,
    value: controlledValue,
    defaultValue,
    onChange,
    minValue,
    maxValue,
    ...props
  } = { ...defaults, ...rawProps } as TimePickerProps<T>
  const minMs = tupleToMs(minValue as unknown as Parameters<typeof tupleToMs>[0])
  const maxMs = tupleToMs(maxValue as unknown as Parameters<typeof tupleToMs>[0])
  const styles = dateInput({ size, isInvalid, hasEndContent: true })
  const segmentClass = cn(styles.segment(), classNames?.segment)
  const msDigits = clampMsDigits(msDigitsRaw)
  // Clock has no ms representation — fall back to list when precision='ms'.
  const effectiveVariant: TimePickerVariant =
    precision === 'ms' ? 'list' : variant

  const isControlled = controlledValue !== undefined
  const [uncontrolled, setUncontrolled] = React.useState<T | null>(
    (defaultValue ?? null) as T | null,
  )
  const value = (isControlled ? controlledValue : uncontrolled) ?? null
  const commit = (next: T | null) => {
    if (!isControlled) setUncontrolled(next)
    ;(onChange as ((v: T | null) => void) | undefined)?.(next)
  }

  const readPart = (k: TimePart): number | null => {
    if (!value) return null
    return (value as unknown as Record<TimePart, number>)[k] ?? 0
  }

  const writePart = (k: TimePart, n: number) => {
    if (!value) {
      const fresh = new Time(
        k === 'hour' ? n : 0,
        k === 'minute' ? n : 0,
        k === 'second' ? n : 0,
        k === 'millisecond' ? n : 0,
      ) as unknown as T
      commit(fresh)
      return
    }
    const next = (
      value as unknown as {
        set: (fields: Partial<Record<TimePart, number>>) => unknown
      }
    ).set({ [k]: n }) as T
    commit(next)
  }

  const api: TimeApi = {
    hour: readPart('hour'),
    minute: readPart('minute'),
    second: readPart('second'),
    ms: readPart('millisecond'),
    set: writePart,
  }

  return (
    <RACTimeField<T>
      {...(props as RACTimeFieldProps<T>)}
      value={value as RACTimeFieldProps<T>['value']}
      onChange={(v) => commit(v as unknown as T | null)}
      minValue={minValue}
      maxValue={maxValue}
      granularity={granularityFor(precision)}
      hourCycle={hourCycle}
      isInvalid={isInvalid}
      className={cn(styles.root(), classNames?.root, className)}
    >
      {label && (
        <RACLabel className={cn(styles.label(), classNames?.label)}>
          {label}
        </RACLabel>
      )}
      <div className={cn(styles.field(), classNames?.field)}>
        <div
          className={cn(
            styles.inputGroup(),
            // Reorder the AM/PM segment after the inline ms segment when both
            // are present, so we read `hh:mm:ss.sss AM` instead of
            // `hh:mm:ss AM .sss`.
            precision === 'ms' &&
              '[&_[data-type=dayPeriod]]:order-last [&_[data-type=dayPeriod]]:ml-1',
            classNames?.inputGroup,
          )}
        >
          {/* `display: contents` lets RAC's segments live as flex children
              of inputGroup — we drop the ms segment in as a sibling. */}
          <RACDateInput className="contents">
            {(segment) => (
              <PaddedDateSegment segment={segment} className={segmentClass} />
            )}
          </RACDateInput>
          {precision === 'ms' && (
            <MsSegment
              value={readPart('millisecond')}
              step={msStep}
              digits={msDigits}
              segmentClass={segmentClass}
              onChange={(n) => writePart('millisecond', n)}
            />
          )}
        </div>
        <PopoverPrimitive.Root>
          <PopoverPrimitive.Trigger
            type="button"
            aria-label="Open time picker"
            className={cn(
              'inline-flex shrink-0 items-center justify-center size-7 mr-1 cursor-pointer text-muted-foreground hover:text-violet transition-colors',
              'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
              '[&_svg]:size-4',
              classNames?.trigger,
            )}
          >
            <ClockIcon />
          </PopoverPrimitive.Trigger>
          <PopoverPrimitive.Portal>
            <PopoverPrimitive.Content
              align="end"
              sideOffset={6}
              className={cn(
                'z-50 border border-border bg-popover text-popover-foreground shadow-md p-3 lui-overlay-anim',
                'origin-[var(--radix-popover-content-transform-origin)]',
                classNames?.popover,
              )}
            >
              {effectiveVariant === 'clock' ? (
                <ClockFace
                  precision={precision}
                  hourCycle={hourCycle}
                  api={api}
                  classNames={classNames}
                />
              ) : (
                <TimeColumns
                  precision={precision}
                  hourCycle={hourCycle}
                  hourStep={hourStep}
                  minuteStep={minuteStep}
                  secondStep={secondStep}
                  msStep={msStep}
                  msDigits={msDigits}
                  api={api}
                  minMs={minMs}
                  maxMs={maxMs}
                  classNames={classNames}
                />
              )}
              {precision === 'ms' && effectiveVariant === 'list' && (
                <div className="mt-2 text-[10px] text-muted-foreground text-center">
                  Edit milliseconds in the segment above (type digits or use
                  ↑ / ↓).
                </div>
              )}
            </PopoverPrimitive.Content>
          </PopoverPrimitive.Portal>
        </PopoverPrimitive.Root>
      </div>
      {description && (
        <RACText
          slot="description"
          className={cn(styles.description(), classNames?.description)}
        >
          {description}
        </RACText>
      )}
      {errorMessage && (
        <RACFieldError
          className={cn(styles.errorMessage(), classNames?.errorMessage)}
        >
          {errorMessage}
        </RACFieldError>
      )}
    </RACTimeField>
  )
}
TimePicker.displayName = 'TimePicker'
