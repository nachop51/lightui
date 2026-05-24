import {
  RangeCalendar as RACRangeCalendar,
  type RangeCalendarProps as RACRangeCalendarProps,
  type DateValue,
} from 'react-aria-components'
import { cn } from '../../utils/cn.ts'
import type { SlotsToClasses } from '../../utils/types.ts'
import { useComponentDefaults } from '../../provider/defaults.tsx'
import { calendar, type CalendarVariantProps } from './calendar.variants.ts'
import { CalendarBody, type CaptionLayout } from './calendar-body.tsx'
import type { CalendarPageBehavior } from './calendar.tsx'

type CalendarSlotName =
  | 'root'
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

export interface RangeCalendarProps<T extends DateValue = DateValue>
  extends Omit<
      RACRangeCalendarProps<T>,
      'className' | 'children' | 'visibleDuration'
    >,
    Omit<CalendarVariantProps, 'isRange'> {
  className?: string
  classNames?: SlotsToClasses<CalendarSlotName>
  /** Number of months to show side-by-side. Default 1. */
  visibleMonths?: number
  /** How prev/next paginate when multi-month. */
  pageBehavior?: CalendarPageBehavior
  /** Header style. `'label'` (default) or `'dropdown'` for month/year selects. */
  captionLayout?: CaptionLayout
  minYear?: number
  maxYear?: number
}

export const RangeCalendar = <T extends DateValue = DateValue>(
  rawProps: RangeCalendarProps<T>,
) => {
  const defaults = useComponentDefaults('RangeCalendar')
  const {
    className,
    classNames,
    visibleMonths = 1,
    pageBehavior,
    captionLayout = 'label',
    minYear,
    maxYear,
    ...props
  } = { ...defaults, ...rawProps } as RangeCalendarProps<T>
  const styles = calendar({ isRange: true })
  return (
    <RACRangeCalendar
      {...(props as RACRangeCalendarProps<T>)}
      visibleDuration={visibleMonths > 1 ? { months: visibleMonths } : undefined}
      pageBehavior={pageBehavior}
      className={cn(styles.root(), classNames?.root, className)}
    >
      <CalendarBody
        isRange
        visibleMonths={visibleMonths}
        captionLayout={captionLayout}
        minYear={minYear}
        maxYear={maxYear}
        classNames={classNames}
      />
    </RACRangeCalendar>
  )
}
RangeCalendar.displayName = 'RangeCalendar'
