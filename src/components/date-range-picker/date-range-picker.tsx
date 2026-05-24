import * as React from 'react'
import {
  DateRangePicker as RACDateRangePicker,
  DateInput as RACDateInput,
  Label as RACLabel,
  Text as RACText,
  FieldError as RACFieldError,
  Group as RACGroup,
  Button as RACButton,
  Popover as RACPopover,
  Dialog as RACDialog,
  RangeCalendar as RACRangeCalendar,
  DateRangePickerStateContext,
  type DateRangePickerProps as RACDateRangePickerProps,
  type DateValue,
} from 'react-aria-components'
import type { CalendarPageBehavior } from '../calendar/calendar.tsx'
import { cn } from '../../utils/cn.ts'
import { PaddedDateSegment } from '../../utils/padded-date-segment.tsx'
import type { SlotsToClasses } from '../../utils/types.ts'
import { useComponentDefaults } from '../../provider/defaults.tsx'
import {
  dateInput,
  type DateInputVariantProps,
} from '../date-input/date-input.variants.ts'
import { CalendarBody, type CaptionLayout } from '../calendar/calendar-body.tsx'
import {
  PopoverTimeField,
  extractTime,
  mergeTime,
  type TimeGranularity,
} from '../date-picker/popover-time-field.tsx'
import { Presets, normalizePresetsToRange, type DatePreset } from './presets.tsx'
import { rangeLengthValidator } from './range-validators.ts'

type DateRangePickerSlotName =
  | 'root'
  | 'label'
  | 'field'
  | 'inputGroup'
  | 'segment'
  | 'separator'
  | 'trigger'
  | 'popover'
  | 'description'
  | 'errorMessage'
  | 'header'
  | 'heading'
  | 'navButton'
  | 'grid'
  | 'gridHeader'
  | 'gridBody'
  | 'headerCell'
  | 'cell'
  | 'captionDropdowns'
  | 'captionTrigger'
  | 'monthLabel'
  | 'months'
  | 'monthGrid'
  | 'timeRow'
  | 'presets'
  | 'presetButton'

const CalendarIcon = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
    <line x1="16" x2="16" y1="2" y2="6" />
    <line x1="8" x2="8" y1="2" y2="6" />
    <line x1="3" x2="21" y1="10" y2="10" />
  </svg>
)

export interface DateRangePickerProps<T extends DateValue = DateValue>
  extends Omit<
      RACDateRangePickerProps<T>,
      'className' | 'children' | 'isInvalid'
    >,
    DateInputVariantProps {
  className?: string
  classNames?: SlotsToClasses<DateRangePickerSlotName>
  label?: React.ReactNode
  description?: React.ReactNode
  errorMessage?: React.ReactNode
  /** Number of months shown side-by-side in the popover. Default 1. */
  visibleMonths?: number
  /** How prev/next paginate when multi-month. */
  pageBehavior?: CalendarPageBehavior
  /** Calendar header style. `'label'` (default) or `'dropdown'`. */
  captionLayout?: CaptionLayout
  minYear?: number
  maxYear?: number
  /** Shortcut buttons rendered to the left of the calendar (Today, Last 7 days, …). */
  presets?: DatePreset<T>[]
  /** Minimum number of days the selected range must span (inclusive). */
  minRangeDays?: number
  /** Maximum number of days the selected range may span (inclusive). */
  maxRangeDays?: number
}

interface RangeTimeRowProps {
  granularity: TimeGranularity
  hourCycle?: 12 | 24
  hideTimeZone?: boolean
  shouldForceLeadingZeros?: boolean
  classNames?: SlotsToClasses<DateRangePickerSlotName>
}

function RangeTimeRow({
  granularity,
  hourCycle,
  hideTimeZone,
  shouldForceLeadingZeros,
  classNames,
}: RangeTimeRowProps) {
  const state = React.useContext(DateRangePickerStateContext)
  if (!state) return null
  const value = state.value
  const startTime = extractTime(value?.start)
  const endTime = extractTime(value?.end)
  return (
    <div className={cn('flex items-center gap-4 mt-3 pt-3 border-t border-border', classNames?.timeRow)}>
      <PopoverTimeField
        label="From"
        value={startTime}
        granularity={granularity}
        hourCycle={hourCycle}
        hideTimeZone={hideTimeZone}
        shouldForceLeadingZeros={shouldForceLeadingZeros}
        onChange={(next) => {
          if (!value || !value.start || !value.end) return
          state.setValue({
            start: mergeTime(value.start, next),
            end: value.end,
          })
        }}
      />
      <PopoverTimeField
        label="To"
        value={endTime}
        granularity={granularity}
        hourCycle={hourCycle}
        hideTimeZone={hideTimeZone}
        shouldForceLeadingZeros={shouldForceLeadingZeros}
        onChange={(next) => {
          if (!value || !value.start || !value.end) return
          state.setValue({
            start: value.start,
            end: mergeTime(value.end, next),
          })
        }}
      />
    </div>
  )
}

export const DateRangePicker = <T extends DateValue = DateValue>(
  rawProps: DateRangePickerProps<T>,
): React.ReactElement => {
  const defaults = useComponentDefaults('DateRangePicker')
  const {
    className,
    classNames,
    label,
    description,
    errorMessage,
    size,
    isInvalid,
    visibleMonths = 1,
    pageBehavior,
    captionLayout = 'label',
    minYear,
    maxYear,
    presets,
    minRangeDays,
    maxRangeDays,
    granularity,
    hourCycle,
    hideTimeZone,
    shouldForceLeadingZeros,
    validate: userValidate,
    ...props
  } = { ...defaults, ...rawProps } as DateRangePickerProps<T>
  const styles = dateInput({ size, isInvalid, hasEndContent: true })

  const timeGranularity: TimeGranularity | null =
    granularity === 'hour' || granularity === 'minute' || granularity === 'second'
      ? granularity
      : null

  const validate = rangeLengthValidator<DateValue>({
    minRangeDays,
    maxRangeDays,
    userValidate: userValidate as
      | ((value: { start: DateValue; end: DateValue }) => true | string | string[] | null | undefined)
      | undefined,
  })

  return (
    <RACDateRangePicker<T>
      {...(props as RACDateRangePickerProps<T>)}
      granularity={granularity}
      hourCycle={hourCycle}
      hideTimeZone={hideTimeZone}
      shouldForceLeadingZeros={shouldForceLeadingZeros}
      validate={validate as RACDateRangePickerProps<T>['validate']}
      isInvalid={isInvalid}
      className={cn(styles.root(), classNames?.root, className)}
    >
      {label && (
        <RACLabel className={cn(styles.label(), classNames?.label)}>{label}</RACLabel>
      )}
      <RACGroup className={cn(styles.field(), classNames?.field)}>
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
        <RACButton
          className={cn(
            'inline-flex shrink-0 items-center justify-center size-7 mr-1 cursor-pointer text-muted-foreground hover:text-violet transition-colors',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
            '[&_svg]:size-4',
            classNames?.trigger,
          )}
          aria-label="Open calendar"
        >
          <CalendarIcon />
        </RACButton>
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
      <RACPopover
        className={cn(
          'z-50 border border-border bg-popover text-popover-foreground shadow-md lui-overlay-anim',
          'data-[placement=top]:origin-bottom data-[placement=bottom]:origin-top',
          'data-[placement=left]:origin-right data-[placement=right]:origin-left',
          classNames?.popover,
        )}
      >
        <RACDialog className="outline-none">
          <div className="flex">
            {presets && presets.length > 0 && (
              <Presets
                presets={normalizePresetsToRange(presets)}
                classNames={{
                  presets: classNames?.presets,
                  presetButton: classNames?.presetButton,
                }}
              />
            )}
            <RACRangeCalendar
              visibleDuration={visibleMonths > 1 ? { months: visibleMonths } : undefined}
              pageBehavior={pageBehavior}
              className="inline-flex flex-col gap-3 p-4 bg-popover text-popover-foreground"
            >
              <CalendarBody
                isRange
                visibleMonths={visibleMonths}
                captionLayout={captionLayout}
                minYear={minYear}
                maxYear={maxYear}
                classNames={classNames}
              />
              {timeGranularity && (
                <RangeTimeRow
                  granularity={timeGranularity}
                  hourCycle={hourCycle}
                  hideTimeZone={hideTimeZone}
                  shouldForceLeadingZeros={shouldForceLeadingZeros}
                  classNames={classNames}
                />
              )}
            </RACRangeCalendar>
          </div>
        </RACDialog>
      </RACPopover>
    </RACDateRangePicker>
  )
}
DateRangePicker.displayName = 'DateRangePicker'
