/**
 * Shared internals for TimePicker and TimeRangePicker.
 *
 * Intentionally not re-exported from the package root — these are
 * implementation details for the two time picker components.
 */

import * as React from 'react'
import { cn } from '../../utils/cn.ts'

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

export type TimePickerPrecision = 'hour' | 'minute' | 'second' | 'ms'
export type TimePickerVariant = 'list' | 'clock'
export type TimePart = 'hour' | 'minute' | 'second' | 'millisecond'

export type SharedSlots =
  | 'columns'
  | 'column'
  | 'columnHeader'
  | 'columnList'
  | 'option'
  | 'clock'
  | 'clockFace'
  | 'clockNumber'
  | 'clockTabs'
  | 'clockHand'

export interface TimeApi {
  hour: number | null
  minute: number | null
  second: number | null
  ms: number | null
  set: (k: TimePart, n: number) => void
}

// ---------------------------------------------------------------------------
// Pure helpers
// ---------------------------------------------------------------------------

const PRECISION_ORDER: TimePickerPrecision[] = [
  'hour',
  'minute',
  'second',
  'ms',
]

export const showsColumn = (
  col: TimePickerPrecision,
  precision: TimePickerPrecision,
) => PRECISION_ORDER.indexOf(col) <= PRECISION_ORDER.indexOf(precision)

export const granularityFor = (
  p: TimePickerPrecision,
): 'hour' | 'minute' | 'second' =>
  p === 'hour' || p === 'minute' ? p : 'second'

export const range = (count: number, step: number): number[] => {
  const out: number[] = []
  const s = Math.max(1, Math.floor(step))
  for (let i = 0; i < count; i += s) out.push(i)
  return out
}

/** 12h hour-column values in display order: [12, 1, 2, …, 11], stepped. */
export const range12h = (step: number): number[] => {
  const out: number[] = []
  const s = Math.max(1, Math.floor(step))
  for (let i = 0; i < 12; i += s) out.push(i === 0 ? 12 : i)
  return out
}

export const pad = (n: number, len: number) =>
  String(n).padStart(Math.max(1, len), '0')

export const to24h = (display: number, meridiem: 'am' | 'pm'): number => {
  const base = display % 12 // 12 → 0
  return meridiem === 'pm' ? base + 12 : base
}

export const to12h = (h24: number): number => {
  const m = h24 % 12
  return m === 0 ? 12 : m
}

export const clampMsDigits = (d: unknown): 1 | 2 | 3 => {
  const n = typeof d === 'number' ? d : 3
  return n <= 1 ? 1 : n >= 3 ? 3 : 2
}

/** Convert stored ms (0..999) to its display value at the chosen precision. */
export const msToDisplay = (ms: number, digits: 1 | 2 | 3): number =>
  Math.floor(ms / 10 ** (3 - digits))

/** Convert a typed/picked display value back to a stored ms (0..999). */
export const msFromDisplay = (display: number, digits: 1 | 2 | 3): number =>
  display * 10 ** (3 - digits)

const TAU = Math.PI * 2

// ---------------------------------------------------------------------------
// TimeColumns — list variant
// ---------------------------------------------------------------------------

interface TimeColumnProps {
  label: string
  values: number[]
  selected: number | null
  digits: number
  formatValue?: (v: number) => string
  isDisabled?: (v: number) => boolean
  onSelect: (v: number) => void
  classNames?: Partial<Record<SharedSlots, string>>
}

const TimeColumn = ({
  label,
  values,
  selected,
  digits,
  formatValue,
  isDisabled,
  onSelect,
  classNames,
}: TimeColumnProps) => {
  const selectedRef = React.useRef<HTMLLIElement>(null)
  React.useEffect(() => {
    if (selected != null)
      selectedRef.current?.scrollIntoView({ block: 'center' })
  }, [selected])

  return (
    <div
      className={cn('flex flex-col items-stretch min-w-14', classNames?.column)}
    >
      <div
        className={cn(
          'text-[10px] font-medium uppercase tracking-wider text-muted-foreground text-center mb-1',
          classNames?.columnHeader,
        )}
      >
        {label}
      </div>
      <ul
        role="listbox"
        aria-label={label}
        className={cn(
          'lui-scroll-thin h-48 overflow-y-auto border border-input',
          classNames?.columnList,
        )}
      >
        {values.map((v) => {
          const isSelected = v === selected
          const disabled = isDisabled?.(v) ?? false
          return (
            <li
              key={v}
              ref={isSelected ? selectedRef : undefined}
              role="option"
              aria-selected={isSelected}
              aria-disabled={disabled || undefined}
              data-selected={isSelected || undefined}
              data-disabled={disabled || undefined}
              onClick={() => {
                if (disabled) return
                onSelect(v)
              }}
              className={cn(
                'flex h-7 items-center justify-center px-2 text-sm tabular-nums cursor-pointer select-none',
                'text-foreground hover:bg-violet/10 hover:text-violet',
                'data-[selected]:bg-violet data-[selected]:text-violet-foreground',
                'data-[selected]:hover:bg-violet data-[selected]:hover:text-violet-foreground',
                'data-[disabled]:cursor-not-allowed data-[disabled]:opacity-30 data-[disabled]:hover:bg-transparent data-[disabled]:hover:text-foreground',
                classNames?.option,
              )}
            >
              {formatValue ? formatValue(v) : pad(v, digits)}
            </li>
          )
        })}
      </ul>
    </div>
  )
}

/** Minimum number of total time units for a (h, m, s, ms) tuple. */
const toMs = (h: number, m: number, s: number, ms: number) =>
  ((h * 60 + m) * 60 + s) * 1000 + ms

/** Read time-shaped value into ms-since-midnight. */
export const tupleToMs = (t: {
  hour?: number | null
  minute?: number | null
  second?: number | null
  millisecond?: number | null
} | null | undefined): number | null => {
  if (!t) return null
  return toMs(t.hour ?? 0, t.minute ?? 0, t.second ?? 0, t.millisecond ?? 0)
}

/** Build an `isDisabled` predicate for one column given min/max bounds. */
function makeColumnDisabled({
  field,
  hourCycle,
  api,
  minMs,
  maxMs,
}: {
  field: 'hour' | 'minute' | 'second' | 'ms'
  hourCycle: 12 | 24
  api: TimeApi
  minMs: number | null
  maxMs: number | null
}) {
  if (minMs == null && maxMs == null) return undefined
  return (v: number) => {
    // Translate display value back to the canonical 24h hour if needed.
    const hour =
      field === 'hour'
        ? hourCycle === 12
          ? to24h(v, (api.hour ?? 0) >= 12 ? 'pm' : 'am')
          : v
        : (api.hour ?? 0)
    const minute = field === 'minute' ? v : (api.minute ?? 0)
    const second = field === 'second' ? v : (api.second ?? 0)
    const ms = field === 'ms' ? v : (api.ms ?? 0)
    const totalMs = toMs(hour, minute, second, ms)
    if (minMs != null && totalMs < minMs) return true
    if (maxMs != null && totalMs > maxMs) return true
    return false
  }
}

export interface TimeColumnsProps {
  precision: TimePickerPrecision
  hourCycle: 12 | 24
  hourStep: number
  minuteStep: number
  secondStep: number
  msStep: number
  msDigits: 1 | 2 | 3
  api: TimeApi
  /** Min time in ms-since-midnight, inclusive. */
  minMs?: number | null
  /** Max time in ms-since-midnight, inclusive. */
  maxMs?: number | null
  classNames?: Partial<Record<SharedSlots, string>>
}

export const TimeColumns = ({
  precision,
  hourCycle,
  hourStep,
  minuteStep,
  secondStep,
  msStep,
  msDigits,
  api,
  minMs = null,
  maxMs = null,
  classNames,
}: TimeColumnsProps) => {
  const hourValues = React.useMemo(
    () => (hourCycle === 12 ? range12h(hourStep) : range(24, hourStep)),
    [hourCycle, hourStep],
  )
  const minuteValues = React.useMemo(() => range(60, minuteStep), [minuteStep])
  const secondValues = React.useMemo(() => range(60, secondStep), [secondStep])

  const msMax = 10 ** msDigits
  const msStepDisplay = Math.max(
    1,
    Math.floor(msStep / 10 ** (3 - msDigits)),
  )
  const msValues = React.useMemo(
    () => range(msMax, msStepDisplay),
    [msMax, msStepDisplay],
  )

  const meridiem: 'am' | 'pm' | null =
    api.hour == null ? null : api.hour < 12 ? 'am' : 'pm'
  const displayHour =
    api.hour == null ? null : hourCycle === 12 ? to12h(api.hour) : api.hour

  const hourDisabled = makeColumnDisabled({
    field: 'hour',
    hourCycle,
    api,
    minMs,
    maxMs,
  })
  const minuteDisabled = makeColumnDisabled({
    field: 'minute',
    hourCycle,
    api,
    minMs,
    maxMs,
  })
  const secondDisabled = makeColumnDisabled({
    field: 'second',
    hourCycle,
    api,
    minMs,
    maxMs,
  })

  return (
    <div className={cn('flex items-stretch gap-2', classNames?.columns)}>
      {showsColumn('hour', precision) && (
        <TimeColumn
          label="hh"
          digits={2}
          values={hourValues}
          selected={displayHour}
          isDisabled={hourDisabled}
          onSelect={(d) =>
            api.set(
              'hour',
              hourCycle === 12 ? to24h(d, meridiem ?? 'am') : d,
            )
          }
          classNames={classNames}
        />
      )}
      {showsColumn('minute', precision) && (
        <TimeColumn
          label="mm"
          digits={2}
          values={minuteValues}
          selected={api.minute}
          isDisabled={minuteDisabled}
          onSelect={(n) => api.set('minute', n)}
          classNames={classNames}
        />
      )}
      {showsColumn('second', precision) && (
        <TimeColumn
          label="ss"
          digits={2}
          values={secondValues}
          selected={api.second}
          isDisabled={secondDisabled}
          onSelect={(n) => api.set('second', n)}
          classNames={classNames}
        />
      )}
      {showsColumn('ms', precision) && (
        <TimeColumn
          label={msDigits === 3 ? 'ms' : `.${'s'.repeat(msDigits)}`}
          digits={msDigits}
          values={msValues}
          selected={api.ms == null ? null : msToDisplay(api.ms, msDigits)}
          onSelect={(d) =>
            api.set('millisecond', msFromDisplay(d, msDigits))
          }
          classNames={classNames}
        />
      )}
      {hourCycle === 12 && (
        <TimeColumn
          label="am/pm"
          digits={0}
          values={[0, 1]}
          selected={
            meridiem == null ? null : meridiem === 'am' ? 0 : 1
          }
          formatValue={(v) => (v === 0 ? 'AM' : 'PM')}
          onSelect={(v) => {
            const next = v === 0 ? 'am' : 'pm'
            if (meridiem === next && api.hour != null) return
            const baseHour = api.hour ?? 0
            const dispBase = to12h(baseHour)
            api.set('hour', to24h(dispBase, next))
          }}
          classNames={classNames}
        />
      )}
    </div>
  )
}

// ---------------------------------------------------------------------------
// ClockFace — clock variant
// ---------------------------------------------------------------------------

type ClockStage = 'hour' | 'minute' | 'second'

interface ClockRingProps {
  size: number
  numbers: number[]
  ringRadius: number
  labelOf?: (n: number) => string
  selected: number | null
  onSelect: (n: number) => void
  classNames?: Partial<Record<SharedSlots, string>>
}

const ClockRing = ({
  size,
  numbers,
  ringRadius,
  labelOf,
  selected,
  onSelect,
  classNames,
}: ClockRingProps) => {
  const r = size / 2
  return (
    <>
      {numbers.map((n, i) => {
        const angle = (i / numbers.length) * TAU - Math.PI / 2
        const x = r + Math.cos(angle) * ringRadius
        const y = r + Math.sin(angle) * ringRadius
        const isSelected = n === selected
        return (
          <button
            key={n}
            type="button"
            aria-label={labelOf ? labelOf(n) : String(n)}
            aria-pressed={isSelected}
            onClick={(e) => {
              e.stopPropagation()
              onSelect(n)
            }}
            style={{ left: x, top: y }}
            className={cn(
              'absolute -translate-x-1/2 -translate-y-1/2 size-7 z-20 inline-flex items-center justify-center text-[12px] tabular-nums cursor-pointer select-none transition-colors',
              isSelected
                ? 'text-violet-foreground'
                : 'text-foreground hover:text-violet',
              classNames?.clockNumber,
            )}
          >
            {labelOf ? labelOf(n) : pad(n, 2)}
          </button>
        )
      })}
    </>
  )
}

const ClockTab = ({
  active,
  onClick,
  children,
}: {
  active: boolean
  onClick: () => void
  children: React.ReactNode
}) => (
  <button
    type="button"
    onClick={onClick}
    className={cn(
      'px-1 py-0.5 cursor-pointer transition-colors tabular-nums',
      active ? 'text-violet' : 'text-muted-foreground hover:text-foreground',
    )}
  >
    {children}
  </button>
)

const MeridiemBtn = ({
  active,
  onClick,
  children,
}: {
  active: boolean
  onClick: () => void
  children: React.ReactNode
}) => (
  <button
    type="button"
    onClick={onClick}
    className={cn(
      'px-2 py-0.5 text-[10px] font-medium tracking-wider cursor-pointer transition-colors border border-input',
      active
        ? 'bg-violet text-violet-foreground border-violet'
        : 'text-muted-foreground hover:text-foreground',
    )}
  >
    {children}
  </button>
)

export interface ClockFaceProps {
  precision: TimePickerPrecision
  hourCycle: 12 | 24
  api: TimeApi
  classNames?: Partial<Record<SharedSlots, string>>
}

export const ClockFace = ({
  precision,
  hourCycle,
  api,
  classNames,
}: ClockFaceProps) => {
  const allowedStages: ClockStage[] = ['hour']
  if (precision === 'minute' || precision === 'second')
    allowedStages.push('minute')
  if (precision === 'second') allowedStages.push('second')

  const [stage, setStage] = React.useState<ClockStage>('hour')
  React.useEffect(() => {
    if (!allowedStages.includes(stage)) setStage('hour')
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [precision])

  const size = 224
  const r = size / 2
  const outerRingR = r - 18
  const innerRingR = r - 50

  // -- Hand position --
  const handInfo: { angle: number; length: number } | null = (() => {
    if (stage === 'hour') {
      if (api.hour == null) return null
      if (hourCycle === 12) {
        const disp = to12h(api.hour)
        const idx = disp === 12 ? 0 : disp
        return { angle: (idx / 12) * TAU - Math.PI / 2, length: outerRingR }
      }
      // 24h: 0–11 outer, 12–23 inner.
      const inner = api.hour >= 12
      const idx = inner ? api.hour - 12 : api.hour
      return {
        angle: (idx / 12) * TAU - Math.PI / 2,
        length: inner ? innerRingR : outerRingR,
      }
    }
    if (stage === 'minute') {
      if (api.minute == null) return null
      return { angle: (api.minute / 60) * TAU - Math.PI / 2, length: outerRingR }
    }
    if (api.second == null) return null
    return { angle: (api.second / 60) * TAU - Math.PI / 2, length: outerRingR }
  })()

  // -- Ring config per stage --
  const renderRings = () => {
    if (stage === 'hour') {
      const outerNumbers =
        hourCycle === 12 ? range12h(1) : range(12, 1)
      return (
        <>
          <ClockRing
            size={size}
            numbers={outerNumbers}
            ringRadius={outerRingR}
            labelOf={(n) =>
              hourCycle === 12 ? String(n) : pad(n, 2)
            }
            selected={
              api.hour == null
                ? null
                : hourCycle === 12
                  ? to12h(api.hour)
                  : api.hour < 12
                    ? api.hour
                    : null
            }
            onSelect={(d) => {
              const h24 =
                hourCycle === 12
                  ? to24h(d, api.hour != null && api.hour >= 12 ? 'pm' : 'am')
                  : d
              api.set('hour', h24)
              if (allowedStages.includes('minute')) setStage('minute')
            }}
            classNames={classNames}
          />
          {hourCycle === 24 && (
            <ClockRing
              size={size}
              numbers={range(12, 1).map((n) => n + 12)}
              ringRadius={innerRingR}
              labelOf={(n) => pad(n, 2)}
              selected={
                api.hour != null && api.hour >= 12 ? api.hour : null
              }
              onSelect={(d) => {
                api.set('hour', d)
                if (allowedStages.includes('minute')) setStage('minute')
              }}
              classNames={classNames}
            />
          )}
        </>
      )
    }
    if (stage === 'minute') {
      return (
        <ClockRing
          size={size}
          numbers={range(60, 5)}
          ringRadius={outerRingR}
          labelOf={(n) => pad(n, 2)}
          selected={
            api.minute != null
              ? api.minute % 5 === 0
                ? api.minute
                : null
              : null
          }
          onSelect={(d) => {
            api.set('minute', d)
            if (allowedStages.includes('second')) setStage('second')
          }}
          classNames={classNames}
        />
      )
    }
    return (
      <ClockRing
        size={size}
        numbers={range(60, 5)}
        ringRadius={outerRingR}
        labelOf={(n) => pad(n, 2)}
        selected={
          api.second != null
            ? api.second % 5 === 0
              ? api.second
              : null
            : null
        }
        onSelect={(d) => api.set('second', d)}
        classNames={classNames}
      />
    )
  }

  return (
    <div
      className={cn('flex flex-col items-center gap-3', classNames?.clock)}
    >
      {/* Tabs / digital readout */}
      <div
        className={cn(
          'flex items-center gap-1 text-2xl tabular-nums',
          classNames?.clockTabs,
        )}
      >
        <ClockTab active={stage === 'hour'} onClick={() => setStage('hour')}>
          {api.hour == null
            ? '--'
            : pad(hourCycle === 12 ? to12h(api.hour) : api.hour, 2)}
        </ClockTab>
        {allowedStages.includes('minute') && (
          <>
            <span className="text-muted-foreground">:</span>
            <ClockTab
              active={stage === 'minute'}
              onClick={() => setStage('minute')}
            >
              {api.minute == null ? '--' : pad(api.minute, 2)}
            </ClockTab>
          </>
        )}
        {allowedStages.includes('second') && (
          <>
            <span className="text-muted-foreground">:</span>
            <ClockTab
              active={stage === 'second'}
              onClick={() => setStage('second')}
            >
              {api.second == null ? '--' : pad(api.second, 2)}
            </ClockTab>
          </>
        )}
        {hourCycle === 12 && (
          <div className="ml-2 flex flex-col gap-1">
            <MeridiemBtn
              active={api.hour != null && api.hour < 12}
              onClick={() => {
                const baseHour = api.hour ?? 0
                api.set('hour', to24h(to12h(baseHour), 'am'))
              }}
            >
              AM
            </MeridiemBtn>
            <MeridiemBtn
              active={api.hour != null && api.hour >= 12}
              onClick={() => {
                const baseHour = api.hour ?? 0
                api.set('hour', to24h(to12h(baseHour), 'pm'))
              }}
            >
              PM
            </MeridiemBtn>
          </div>
        )}
      </div>

      {/* Face */}
      <div
        className={cn(
          'relative rounded-full bg-violet/5',
          classNames?.clockFace,
        )}
        style={{ width: size, height: size }}
      >
        {/* Hand */}
        {handInfo && (
          <>
            <div
              style={{
                left: r,
                top: r,
                width: handInfo.length,
                transform: `translateY(-50%) rotate(${handInfo.angle}rad)`,
                transformOrigin: '0 50%',
              }}
              className={cn(
                'absolute h-px bg-violet origin-left',
                classNames?.clockHand,
              )}
            />
            <div
              style={{
                left: r + Math.cos(handInfo.angle) * handInfo.length,
                top: r + Math.sin(handInfo.angle) * handInfo.length,
              }}
              className="absolute z-10 -translate-x-1/2 -translate-y-1/2 size-7 rounded-full bg-violet pointer-events-none"
            />
          </>
        )}
        {/* Center dot */}
        <div className="absolute z-30 inset-0 m-auto size-1.5 rounded-full bg-violet pointer-events-none" />
        {renderRings()}
      </div>
    </div>
  )
}

// ---------------------------------------------------------------------------
// MsSegment — inline editable ms segment
// ---------------------------------------------------------------------------

export interface MsSegmentProps {
  /** Stored value, 0..999. */
  value: number | null
  /** Increment per Arrow press, in ms units. */
  step: number
  /** Display precision (1, 2, or 3 digits). */
  digits: 1 | 2 | 3
  segmentClass: string
  onChange: (msFull: number) => void
}

export const MsSegment = ({
  value,
  step,
  digits,
  segmentClass,
  onChange,
}: MsSegmentProps) => {
  const typeBuf = React.useRef<string>('')
  const typeTimer = React.useRef<ReturnType<typeof setTimeout> | null>(null)

  const flush = () => {
    typeBuf.current = ''
    if (typeTimer.current) clearTimeout(typeTimer.current)
    typeTimer.current = null
  }

  const max = 10 ** digits - 1
  const scale = 10 ** (3 - digits)
  const dispValue = value != null ? msToDisplay(value, digits) : null

  const onKey = (e: React.KeyboardEvent<HTMLSpanElement>) => {
    if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      e.preventDefault()
      const dir = e.key === 'ArrowUp' ? 1 : -1
      const next = ((value ?? 0) + dir * step + 1000) % 1000
      onChange(next)
      flush()
      return
    }
    if (/^[0-9]$/.test(e.key)) {
      e.preventDefault()
      const buf = (typeBuf.current + e.key).slice(-digits)
      typeBuf.current = buf
      const disp = Math.min(parseInt(buf, 10), max)
      onChange(disp * scale)
      if (typeTimer.current) clearTimeout(typeTimer.current)
      typeTimer.current = setTimeout(flush, 800)
      return
    }
    if (e.key === 'Backspace' || e.key === 'Delete') {
      e.preventDefault()
      flush()
      onChange(0)
    }
  }

  React.useEffect(
    () => () => {
      if (typeTimer.current) clearTimeout(typeTimer.current)
    },
    [],
  )

  return (
    <>
      <span
        aria-hidden="true"
        className={cn(segmentClass, 'data-[type=literal]:text-muted-foreground')}
        data-type="literal"
      >
        .
      </span>
      <span
        role="spinbutton"
        tabIndex={0}
        aria-label="millisecond"
        aria-valuenow={dispValue ?? undefined}
        aria-valuemin={0}
        aria-valuemax={max}
        aria-valuetext={dispValue != null ? pad(dispValue, digits) : 'Empty'}
        data-placeholder={dispValue == null || undefined}
        onKeyDown={onKey}
        className={segmentClass}
      >
        {dispValue != null ? pad(dispValue, digits) : '—'.repeat(digits)}
      </span>
    </>
  )
}
