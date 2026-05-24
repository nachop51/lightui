import {
  Calendar as RACCalendar,
  type CalendarProps as RACCalendarProps,
  type DateValue,
} from 'react-aria-components'

export type CalendarPageBehavior = 'visible' | 'single'
import { cn } from '../../utils/cn.ts'
import type { SlotsToClasses } from '../../utils/types.ts'
import { useComponentDefaults } from '../../provider/defaults.tsx'
import { calendar, type CalendarVariantProps } from './calendar.variants.ts'
import { CalendarBody, type CaptionLayout } from './calendar-body.tsx'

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

export interface CalendarProps<T extends DateValue = DateValue>
  extends Omit<RACCalendarProps<T>, 'className' | 'children' | 'visibleDuration'>,
    CalendarVariantProps {
  className?: string
  classNames?: SlotsToClasses<CalendarSlotName>
  /** Number of months to show side-by-side. Default 1. */
  visibleMonths?: number
  /** How prev/next paginate when multi-month: page by full window or by one. */
  pageBehavior?: CalendarPageBehavior
  /** Header style. `'label'` shows the focused month; `'dropdown'` shows month/year selects. */
  captionLayout?: CaptionLayout
  /** Lowest year offered in the dropdown caption. */
  minYear?: number
  /** Highest year offered in the dropdown caption. */
  maxYear?: number
}

export const Calendar = <T extends DateValue = DateValue>(
  rawProps: CalendarProps<T>,
) => {
  const defaults = useComponentDefaults('Calendar')
  const {
    className,
    classNames,
    isRange,
    visibleMonths = 1,
    pageBehavior,
    captionLayout = 'label',
    minYear,
    maxYear,
    ...props
  } = { ...defaults, ...rawProps } as CalendarProps<T>
  const styles = calendar({ isRange })
  return (
    <RACCalendar
      {...(props as RACCalendarProps<T>)}
      visibleDuration={visibleMonths > 1 ? { months: visibleMonths } : undefined}
      pageBehavior={pageBehavior}
      className={cn(styles.root(), classNames?.root, className)}
    >
      <CalendarBody
        isRange={!!isRange}
        visibleMonths={visibleMonths}
        captionLayout={captionLayout}
        minYear={minYear}
        maxYear={maxYear}
        classNames={classNames}
      />
    </RACCalendar>
  )
}
Calendar.displayName = 'Calendar'
