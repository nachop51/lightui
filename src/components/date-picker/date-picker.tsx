import * as React from 'react'
import {
  DatePicker as RACDatePicker,
  DateInput as RACDateInput,
  Label as RACLabel,
  Text as RACText,
  FieldError as RACFieldError,
  Group as RACGroup,
  Button as RACButton,
  Popover as RACPopover,
  Dialog as RACDialog,
  Calendar as RACCalendarRoot,
  DatePickerStateContext,
  type DatePickerProps as RACDatePickerProps,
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
} from './popover-time-field.tsx'

type DatePickerSlotName =
  | 'root'
  | 'label'
  | 'field'
  | 'inputGroup'
  | 'segment'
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

const CalendarIcon = () => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <rect width="18" height="18" x="3" y="4" rx="2" ry="2" />
    <line x1="16" x2="16" y1="2" y2="6" />
    <line x1="8" x2="8" y1="2" y2="6" />
    <line x1="3" x2="21" y1="10" y2="10" />
  </svg>
)

export interface DatePickerProps<T extends DateValue = DateValue>
  extends Omit<RACDatePickerProps<T>, 'className' | 'children' | 'isInvalid'>,
    DateInputVariantProps {
  className?: string
  classNames?: SlotsToClasses<DatePickerSlotName>
  label?: React.ReactNode
  description?: React.ReactNode
  errorMessage?: React.ReactNode
  /** Number of months shown side-by-side in the popover. Default 1. */
  visibleMonths?: number
  /** How prev/next paginate when multi-month. */
  pageBehavior?: CalendarPageBehavior
  /** Calendar header style. `'label'` (default) or `'dropdown'`. */
  captionLayout?: CaptionLayout
  /** Lowest year offered in the dropdown caption. */
  minYear?: number
  /** Highest year offered in the dropdown caption. */
  maxYear?: number
}

/**
 * When granularity is non-date, the popover renders a TimeField under the
 * calendar. This child reads picker state via `DatePickerStateContext` so
 * the time/date can be re-merged before being committed back to the picker.
 */
function InlinePopoverTime({
  granularity,
  hourCycle,
  hideTimeZone,
  shouldForceLeadingZeros,
  classNames,
}: {
  granularity: TimeGranularity
  hourCycle?: 12 | 24
  hideTimeZone?: boolean
  shouldForceLeadingZeros?: boolean
  classNames?: SlotsToClasses<DatePickerSlotName>
}) {
  const state = React.useContext(DatePickerStateContext)
  if (!state) return null
  const value = state.value
  const time = extractTime(value)
  return (
    <div className={cn('flex items-center gap-2 mt-3 pt-3 border-t border-border', classNames?.timeRow)}>
      <PopoverTimeField
        label="Time"
        value={time}
        granularity={granularity}
        hourCycle={hourCycle}
        hideTimeZone={hideTimeZone}
        shouldForceLeadingZeros={shouldForceLeadingZeros}
        onChange={(next) => {
          if (value == null) return
          state.setValue(mergeTime(value, next))
        }}
      />
    </div>
  )
}

export const DatePicker = <T extends DateValue = DateValue>(
  rawProps: DatePickerProps<T>,
): React.ReactElement => {
  const defaults = useComponentDefaults('DatePicker')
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
    granularity,
    hourCycle,
    hideTimeZone,
    shouldForceLeadingZeros,
    ...props
  } = { ...defaults, ...rawProps } as DatePickerProps<T>
  const styles = dateInput({ size, isInvalid, hasEndContent: true })

  // Time UI shows only when granularity asks for it.
  const timeGranularity: TimeGranularity | null =
    granularity === 'hour' || granularity === 'minute' || granularity === 'second'
      ? granularity
      : null

  return (
    <RACDatePicker<T>
      {...(props as RACDatePickerProps<T>)}
      granularity={granularity}
      hourCycle={hourCycle}
      hideTimeZone={hideTimeZone}
      shouldForceLeadingZeros={shouldForceLeadingZeros}
      isInvalid={isInvalid}
      className={cn(styles.root(), classNames?.root, className)}
    >
      {label && (
        <RACLabel className={cn(styles.label(), classNames?.label)}>{label}</RACLabel>
      )}
      <RACGroup className={cn(styles.field(), classNames?.field)}>
        <RACDateInput className={cn(styles.inputGroup(), classNames?.inputGroup)}>
          {(segment) => (
            <PaddedDateSegment
              segment={segment}
              className={cn(styles.segment(), classNames?.segment)}
            />
          )}
        </RACDateInput>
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
          <RACCalendarRoot
            visibleDuration={visibleMonths > 1 ? { months: visibleMonths } : undefined}
            pageBehavior={pageBehavior}
            className="inline-flex flex-col gap-3 p-4 bg-popover text-popover-foreground"
          >
            <CalendarBody
              visibleMonths={visibleMonths}
              captionLayout={captionLayout}
              minYear={minYear}
              maxYear={maxYear}
              classNames={classNames}
            />
            {timeGranularity && (
              <InlinePopoverTime
                granularity={timeGranularity}
                hourCycle={hourCycle}
                hideTimeZone={hideTimeZone}
                shouldForceLeadingZeros={shouldForceLeadingZeros}
                classNames={classNames}
              />
            )}
          </RACCalendarRoot>
        </RACDialog>
      </RACPopover>
    </RACDatePicker>
  )
}
DatePicker.displayName = 'DatePicker'
