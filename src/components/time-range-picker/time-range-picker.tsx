import * as React from 'react'
import * as PopoverPrimitive from '@radix-ui/react-popover'
import { Time } from '@internationalized/date'
import {
  TimeField as RACTimeField,
  DateInput as RACDateInput,
  Label as RACLabel,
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
  type SharedSlots,
  type TimeApi,
  type TimePart,
  type TimePickerPrecision,
  type TimePickerVariant,
} from '../time-picker/parts.tsx'

type TimeRangePickerSlotName =
  | 'root'
  | 'label'
  | 'field'
  | 'inputGroup'
  | 'segment'
  | 'separator'
  | 'trigger'
  | 'popover'
  | 'rangeSection'
  | 'rangeSectionLabel'
  | SharedSlots

export interface TimeRangePickerProps<T extends TimeValue = TimeValue>
  extends DateInputVariantProps {
  className?: string
  classNames?: SlotsToClasses<TimeRangePickerSlotName>
  label?: React.ReactNode
  startValue?: T | null
  endValue?: T | null
  defaultStartValue?: T
  defaultEndValue?: T
  onStartChange?: (value: T | null) => void
  onEndChange?: (value: T | null) => void
  startProps?: Omit<
    RACTimeFieldProps<T>,
    'value' | 'defaultValue' | 'onChange' | 'className' | 'children'
  >
  endProps?: Omit<
    RACTimeFieldProps<T>,
    'value' | 'defaultValue' | 'onChange' | 'className' | 'children'
  >
  isDisabled?: boolean
  isReadOnly?: boolean
  /** Same semantics as TimePicker. Default `'minute'`. */
  precision?: TimePickerPrecision
  /** Same semantics as TimePicker. Default `'list'`. Forced to `'list'` when precision='ms'. */
  variant?: TimePickerVariant
  /** Default 24. */
  hourCycle?: 12 | 24
  /** Default 3. */
  msDigits?: 1 | 2 | 3
  hourStep?: number
  minuteStep?: number
  secondStep?: number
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

/**
 * Hook that mirrors TimePicker's local state machinery for a single side of
 * the range. Returns a stable api callback set + the current value to pass
 * back to RAC's TimeField.
 */
function useSidePart<T extends TimeValue>(opts: {
  controlled: T | null | undefined
  defaultValue: T | undefined
  onChange?: (v: T | null) => void
}) {
  const { controlled, defaultValue, onChange } = opts
  const isControlled = controlled !== undefined
  const [uncontrolled, setUncontrolled] = React.useState<T | null>(
    (defaultValue ?? null) as T | null,
  )
  const value = (isControlled ? controlled : uncontrolled) ?? null
  const commit = (next: T | null) => {
    if (!isControlled) setUncontrolled(next)
    onChange?.(next)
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
  return { value, commit, readPart, api }
}

export const TimeRangePicker = <T extends TimeValue = TimeValue>(
  rawProps: TimeRangePickerProps<T>,
) => {
  const defaults = useComponentDefaults('TimeRangePicker')
  const {
    className,
    classNames,
    label,
    startValue,
    endValue,
    defaultStartValue,
    defaultEndValue,
    onStartChange,
    onEndChange,
    startProps,
    endProps,
    size,
    isInvalid,
    isDisabled,
    isReadOnly,
    precision = 'minute',
    variant = 'list',
    hourCycle = 24,
    msDigits: msDigitsRaw = 3,
    hourStep = 1,
    minuteStep = 1,
    secondStep = 1,
    msStep = 10,
  } = { ...defaults, ...rawProps } as TimeRangePickerProps<T>

  const styles = dateInput({ size, isInvalid, hasEndContent: true })
  const segmentClass = cn(styles.segment(), classNames?.segment)
  const msDigits = clampMsDigits(msDigitsRaw)
  const effectiveVariant: TimePickerVariant =
    precision === 'ms' ? 'list' : variant

  const start = useSidePart<T>({
    controlled: startValue,
    defaultValue: defaultStartValue,
    onChange: onStartChange,
  })
  const end = useSidePart<T>({
    controlled: endValue,
    defaultValue: defaultEndValue,
    onChange: onEndChange,
  })

  const renderInlineField = (
    side: 'start' | 'end',
    sidePart: ReturnType<typeof useSidePart<T>>,
    extraProps?: Omit<
      RACTimeFieldProps<T>,
      'value' | 'defaultValue' | 'onChange' | 'className' | 'children'
    >,
  ) => (
    <RACTimeField<T>
      {...(extraProps as RACTimeFieldProps<T>)}
      value={sidePart.value as RACTimeFieldProps<T>['value']}
      onChange={(v) => sidePart.commit(v as unknown as T | null)}
      granularity={granularityFor(precision)}
      hourCycle={hourCycle}
      isDisabled={isDisabled}
      isReadOnly={isReadOnly}
      isInvalid={isInvalid}
      className="flex items-center"
      aria-label={side === 'start' ? 'Start time' : 'End time'}
    >
      <div
        className={cn(
          'flex items-center gap-0.5',
          precision === 'ms' &&
            '[&_[data-type=dayPeriod]]:order-last [&_[data-type=dayPeriod]]:ml-1',
        )}
      >
        <RACDateInput className="contents">
          {(segment) => (
            <PaddedDateSegment segment={segment} className={segmentClass} />
          )}
        </RACDateInput>
        {precision === 'ms' && (
          <MsSegment
            value={sidePart.readPart('millisecond')}
            step={msStep}
            digits={msDigits}
            segmentClass={segmentClass}
            onChange={(n) => sidePart.api.set('millisecond', n)}
          />
        )}
      </div>
    </RACTimeField>
  )

  return (
    <div className={cn(styles.root(), classNames?.root, className)}>
      {label && (
        <RACLabel className={cn(styles.label(), classNames?.label)}>
          {label}
        </RACLabel>
      )}
      <div className={cn(styles.field(), classNames?.field)}>
        <div
          className={cn(
            styles.inputGroup(),
            classNames?.inputGroup,
            'flex items-center w-full',
          )}
        >
          {renderInlineField('start', start, startProps)}
          <span
            aria-hidden="true"
            className={cn('text-muted-foreground px-1', classNames?.separator)}
          >
            –
          </span>
          {renderInlineField('end', end, endProps)}
        </div>
        <PopoverPrimitive.Root>
          <PopoverPrimitive.Trigger
            type="button"
            aria-label="Open time range picker"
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
                'grid gap-4',
                effectiveVariant === 'list'
                  ? 'sm:grid-cols-2'
                  : 'sm:grid-cols-[1fr_auto_1fr] sm:items-start',
                classNames?.popover,
              )}
            >
              <RangeSection
                title="Start"
                variant={effectiveVariant}
                api={start.api}
                precision={precision}
                hourCycle={hourCycle}
                hourStep={hourStep}
                minuteStep={minuteStep}
                secondStep={secondStep}
                msStep={msStep}
                msDigits={msDigits}
                classNames={classNames}
              />
              {effectiveVariant === 'clock' && (
                <div
                  aria-hidden
                  className="hidden sm:block self-stretch w-px bg-border mx-2"
                />
              )}
              <RangeSection
                title="End"
                variant={effectiveVariant}
                api={end.api}
                precision={precision}
                hourCycle={hourCycle}
                hourStep={hourStep}
                minuteStep={minuteStep}
                secondStep={secondStep}
                msStep={msStep}
                msDigits={msDigits}
                classNames={classNames}
              />
              {precision === 'ms' && effectiveVariant === 'list' && (
                <div className="sm:col-span-2 text-[10px] text-muted-foreground text-center">
                  Edit milliseconds in the segments above (type digits or use
                  ↑ / ↓).
                </div>
              )}
            </PopoverPrimitive.Content>
          </PopoverPrimitive.Portal>
        </PopoverPrimitive.Root>
      </div>
    </div>
  )
}
TimeRangePicker.displayName = 'TimeRangePicker'

interface RangeSectionProps {
  title: string
  variant: TimePickerVariant
  api: TimeApi
  precision: TimePickerPrecision
  hourCycle: 12 | 24
  hourStep: number
  minuteStep: number
  secondStep: number
  msStep: number
  msDigits: 1 | 2 | 3
  classNames?: SlotsToClasses<TimeRangePickerSlotName>
}

const RangeSection = ({
  title,
  variant,
  api,
  precision,
  hourCycle,
  hourStep,
  minuteStep,
  secondStep,
  msStep,
  msDigits,
  classNames,
}: RangeSectionProps) => (
  <div className={cn('flex flex-col', classNames?.rangeSection)}>
    <div
      className={cn(
        'text-[11px] font-medium uppercase tracking-wider text-muted-foreground mb-2 text-center',
        classNames?.rangeSectionLabel,
      )}
    >
      {title}
    </div>
    {variant === 'clock' ? (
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
        classNames={classNames}
      />
    )}
  </div>
)
