import * as React from 'react'
import {
  TimeField as RACTimeField,
  DateInput as RACTimeInput,
  Label as RACLabel,
  type TimeValue,
} from 'react-aria-components'
import { Time } from '@internationalized/date'
import { cn } from '../../utils/cn.ts'
import { PaddedDateSegment } from '../../utils/padded-date-segment.tsx'
import { dateInput } from '../date-input/date-input.variants.ts'

export type TimeGranularity = 'hour' | 'minute' | 'second'

export interface PopoverTimeFieldProps {
  label?: React.ReactNode
  value: TimeValue | null
  onChange: (v: TimeValue | null) => void
  granularity: TimeGranularity
  hourCycle?: 12 | 24
  hideTimeZone?: boolean
  shouldForceLeadingZeros?: boolean
  isDisabled?: boolean
  isReadOnly?: boolean
  className?: string
  segmentClassName?: string
}

/**
 * Compact segmented time field rendered inside the DatePicker popover when
 * `granularity` is `'hour' | 'minute' | 'second'`. Reuses the dateInput
 * variants for visual consistency with the main field.
 */
export const PopoverTimeField = ({
  label,
  value,
  onChange,
  granularity,
  hourCycle,
  hideTimeZone,
  shouldForceLeadingZeros,
  isDisabled,
  isReadOnly,
  className,
  segmentClassName,
}: PopoverTimeFieldProps) => {
  const styles = dateInput({ size: 'sm' })
  return (
    <RACTimeField
      value={value ?? undefined}
      onChange={(v) => onChange(v as TimeValue | null)}
      granularity={granularity}
      hourCycle={hourCycle}
      hideTimeZone={hideTimeZone}
      shouldForceLeadingZeros={shouldForceLeadingZeros}
      isDisabled={isDisabled}
      isReadOnly={isReadOnly}
      className={cn('inline-flex items-center gap-2', className)}
    >
      {label && (
        <RACLabel className="text-xs font-medium text-muted-foreground">
          {label}
        </RACLabel>
      )}
      <div className={cn(styles.field(), 'w-auto h-9 px-2 inline-flex')}>
        <RACTimeInput className="flex items-center gap-0.5">
          {(segment) => (
            <PaddedDateSegment
              segment={segment}
              className={cn(styles.segment(), 'text-xs', segmentClassName)}
            />
          )}
        </RACTimeInput>
      </div>
    </RACTimeField>
  )
}

// -- Value splitting / merging helpers ---------------------------------------

type AnyDate = {
  year: number
  month: number
  day: number
  hour?: number
  minute?: number
  second?: number
  millisecond?: number
  // `calendar` and `timeZone` are present on @internationalized/date types
  // but not declared on the loose shape we accept here.
}

/** Pull the time portion out of a CalendarDateTime / ZonedDateTime as a `Time`. */
export function extractTime(value: unknown): Time | null {
  if (value == null) return null
  const v = value as AnyDate
  if (v.hour === undefined) return null
  return new Time(v.hour ?? 0, v.minute ?? 0, v.second ?? 0, v.millisecond ?? 0)
}

/**
 * Merge time fields into the existing date value, preserving the underlying
 * type (`CalendarDateTime`, `ZonedDateTime`, etc.) via that value's own
 * `set()` method. Accepts anything with hour/minute/second/millisecond fields
 * — at runtime PopoverTimeField always returns a `Time`, but the broader
 * type satisfies RAC's TimeValue union.
 */
export function mergeTime<T>(date: T, time: TimeValue | null): T {
  if (date == null) return date
  const settable = date as unknown as {
    set: (fields: {
      hour?: number
      minute?: number
      second?: number
      millisecond?: number
    }) => T
  }
  if (typeof settable.set !== 'function') return date
  if (time == null) {
    return settable.set({ hour: 0, minute: 0, second: 0, millisecond: 0 })
  }
  const t = time as unknown as AnyDate
  return settable.set({
    hour: t.hour ?? 0,
    minute: t.minute ?? 0,
    second: t.second ?? 0,
    millisecond: t.millisecond ?? 0,
  })
}

/** True for `CalendarDateTime` / `ZonedDateTime` (anything that exposes `.hour`). */
export function hasTime(value: unknown): boolean {
  if (value == null) return false
  return (value as AnyDate).hour !== undefined
}
