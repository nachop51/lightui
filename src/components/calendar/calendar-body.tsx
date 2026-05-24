import * as React from 'react'
import {
  CalendarGrid as RACCalendarGrid,
  CalendarGridHeader as RACCalendarGridHeader,
  CalendarGridBody as RACCalendarGridBody,
  CalendarHeaderCell as RACCalendarHeaderCell,
  CalendarCell as RACCalendarCell,
  CalendarStateContext,
  RangeCalendarStateContext,
  Heading,
  Button as RACButton,
} from 'react-aria-components'
import { CalendarDate } from '@internationalized/date'
import { useLocale } from '@react-aria/i18n'
import { cn } from '../../utils/cn.ts'
import { calendar } from './calendar.variants.ts'

export type CaptionLayout = 'label' | 'dropdown'

interface SlotClasses {
  header?: string
  heading?: string
  navButton?: string
  grid?: string
  gridHeader?: string
  gridBody?: string
  headerCell?: string
  cell?: string
  captionDropdowns?: string
  captionTrigger?: string
  monthLabel?: string
  months?: string
  monthGrid?: string
}

export interface CalendarBodyProps {
  isRange?: boolean
  visibleMonths?: number
  captionLayout?: CaptionLayout
  classNames?: SlotClasses
  /** Lowest selectable year shown in the dropdown. Falls back to current − 100. */
  minYear?: number
  /** Highest selectable year shown in the dropdown. Falls back to current + 10. */
  maxYear?: number
}

const ChevronLeft = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m15 18-6-6 6-6" />
  </svg>
)
const ChevronRight = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m9 18 6-6-6-6" />
  </svg>
)
const ChevronDown = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m6 9 6 6 6-6" />
  </svg>
)

/**
 * Shared internal — both `<RACCalendar>` and `<RACRangeCalendar>` expose a
 * state context with `focusedDate` + `setFocusedDate`. The dropdown caption
 * relies on those to navigate.
 */
function useCalendarLikeState() {
  const cal = React.useContext(CalendarStateContext)
  const range = React.useContext(RangeCalendarStateContext)
  return cal ?? range
}

interface MonthYearDropdownProps {
  classNames?: SlotClasses
  minYear?: number
  maxYear?: number
}

const MonthYearDropdown = ({ classNames, minYear, maxYear }: MonthYearDropdownProps) => {
  const state = useCalendarLikeState()
  const { locale } = useLocale()
  const styles = calendar()

  const focused = (state?.focusedDate as CalendarDate | undefined) ?? null
  const focusedYear = focused?.year ?? new Date().getFullYear()

  const monthFmt = React.useMemo(
    () => new Intl.DateTimeFormat(locale, { month: 'long' }),
    [locale],
  )
  const months = React.useMemo(() => {
    const out: { value: number; label: string }[] = []
    for (let m = 1; m <= 12; m++) {
      const d = new Date(2000, m - 1, 1)
      out.push({ value: m, label: monthFmt.format(d) })
    }
    return out
  }, [monthFmt])

  const lo = minYear ?? focusedYear - 100
  const hi = maxYear ?? focusedYear + 10
  const years = React.useMemo(() => {
    const out: number[] = []
    for (let y = lo; y <= hi; y++) out.push(y)
    return out
  }, [lo, hi])

  if (!state || !focused) return null

  const goto = (year: number, month: number) => {
    const next = new CalendarDate(year, month, Math.min(focused.day, 28))
    state.setFocusedDate(next)
  }

  return (
    <div className={cn(styles.captionDropdowns(), classNames?.captionDropdowns)}>
      <NativeSelect
        value={focused.month}
        ariaLabel="Month"
        className={cn(styles.captionTrigger(), classNames?.captionTrigger)}
        onChange={(v) => goto(focused.year, v)}
      >
        {months.map((m) => (
          <option key={m.value} value={m.value}>
            {m.label}
          </option>
        ))}
      </NativeSelect>
      <NativeSelect
        value={focused.year}
        ariaLabel="Year"
        className={cn(styles.captionTrigger(), classNames?.captionTrigger)}
        onChange={(v) => goto(v, focused.month)}
      >
        {years.map((y) => (
          <option key={y} value={y}>
            {y}
          </option>
        ))}
      </NativeSelect>
    </div>
  )
}

/**
 * Native `<select>` styled to look like a dropdown trigger. Native lets us
 * inherit OS-level scrollable picker UX (especially for 200+ year lists) and
 * keeps the popover from needing nested portals.
 */
function NativeSelect({
  value,
  ariaLabel,
  className,
  onChange,
  children,
}: {
  value: number
  ariaLabel: string
  className: string
  onChange: (v: number) => void
  children: React.ReactNode
}) {
  return (
    <label className={cn('relative inline-flex items-center', className)}>
      <span className="tabular-nums">{labelFor(value, children)}</span>
      <ChevronDown />
      <select
        aria-label={ariaLabel}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="absolute inset-0 cursor-pointer opacity-0"
      >
        {children}
      </select>
    </label>
  )
}

/** Extract the displayed text for the currently selected option. */
function labelFor(value: number, children: React.ReactNode): React.ReactNode {
  let found: React.ReactNode = value
  React.Children.forEach(children, (child) => {
    if (
      React.isValidElement(child) &&
      (child.props as { value?: number }).value === value
    ) {
      found = (child.props as { children?: React.ReactNode }).children ?? value
    }
  })
  return found
}

interface SingleMonthGridProps {
  /** Months past the focused date (0 = focused month, 1 = next, …). */
  offset: number
  /** Whether to show the small "May 2026" label above (multi-month mode). */
  showLabel: boolean
  isRange: boolean
  classNames?: SlotClasses
}

const SingleMonthGrid = ({
  offset,
  showLabel,
  isRange,
  classNames,
}: SingleMonthGridProps) => {
  const styles = calendar({ isRange })
  const state = useCalendarLikeState()
  const { locale } = useLocale()

  let label: string | null = null
  if (showLabel && state) {
    const focused = state.focusedDate as CalendarDate
    // Compute focused + offset months for the label.
    const targetMonth0 = focused.month - 1 + offset
    const y = focused.year + Math.floor(targetMonth0 / 12)
    const m = ((targetMonth0 % 12) + 12) % 12
    label = new Intl.DateTimeFormat(locale, {
      month: 'long',
      year: 'numeric',
    }).format(new Date(y, m, 1))
  }

  return (
    <div className={cn(styles.monthGrid(), classNames?.monthGrid)}>
      {label && (
        <div className={cn(styles.monthLabel(), classNames?.monthLabel)}>
          {label}
        </div>
      )}
      <RACCalendarGrid
        offset={offset ? { months: offset } : undefined}
        className={cn(styles.grid(), classNames?.grid)}
      >
        <RACCalendarGridHeader
          className={cn(styles.gridHeader(), classNames?.gridHeader)}
        >
          {(day) => (
            <RACCalendarHeaderCell
              className={cn(styles.headerCell(), classNames?.headerCell)}
            >
              {day}
            </RACCalendarHeaderCell>
          )}
        </RACCalendarGridHeader>
        <RACCalendarGridBody
          className={cn(styles.gridBody(), classNames?.gridBody)}
        >
          {(date) => (
            <RACCalendarCell
              date={date}
              className={cn(styles.cell(), classNames?.cell)}
            />
          )}
        </RACCalendarGridBody>
      </RACCalendarGrid>
    </div>
  )
}

export const CalendarBody = ({
  isRange = false,
  visibleMonths = 1,
  captionLayout = 'label',
  classNames,
  minYear,
  maxYear,
}: CalendarBodyProps) => {
  const styles = calendar({ isRange })
  const months = Math.max(1, Math.floor(visibleMonths))

  return (
    <>
      <header className={cn(styles.header(), classNames?.header)}>
        <RACButton
          slot="previous"
          className={cn(styles.navButton(), classNames?.navButton)}
          aria-label="Previous month"
        >
          <ChevronLeft />
        </RACButton>
        {captionLayout === 'dropdown' ? (
          <MonthYearDropdown
            classNames={classNames}
            minYear={minYear}
            maxYear={maxYear}
          />
        ) : (
          <Heading className={cn(styles.heading(), classNames?.heading)} />
        )}
        <RACButton
          slot="next"
          className={cn(styles.navButton(), classNames?.navButton)}
          aria-label="Next month"
        >
          <ChevronRight />
        </RACButton>
      </header>
      <div className={cn(styles.months(), classNames?.months)}>
        {Array.from({ length: months }, (_, i) => (
          <SingleMonthGrid
            key={i}
            offset={i}
            showLabel={months > 1}
            isRange={isRange}
            classNames={classNames}
          />
        ))}
      </div>
    </>
  )
}
