import * as React from 'react'
import { DateRangePickerStateContext, type DateValue } from 'react-aria-components'
import { cn } from '../../utils/cn.ts'

/**
 * Shape of a single preset shortcut button rendered alongside the range
 * calendar. `value` is a factory so dynamic shortcuts ("today") stay current
 * across re-opens of the popover.
 */
export interface DatePreset<T extends DateValue = DateValue> {
  label: React.ReactNode
  value: () => { start: T; end: T }
}

export interface PresetsProps<T extends DateValue = DateValue> {
  presets: DatePreset<T>[]
  classNames?: {
    presets?: string
    presetButton?: string
  }
}

/**
 * Vertical column of preset buttons rendered to the left of the range
 * calendar. Each click calls the factory and pushes the result through the
 * picker's `setValue` from `DateRangePickerStateContext`.
 */
export const Presets = <T extends DateValue = DateValue>({
  presets,
  classNames,
}: PresetsProps<T>) => {
  const state = React.useContext(DateRangePickerStateContext)
  return (
    <div
      className={cn(
        'flex flex-col gap-1 p-3 border-r border-border min-w-32',
        classNames?.presets,
      )}
    >
      {presets.map((preset, i) => (
        <button
          key={i}
          type="button"
          onClick={() => {
            if (!state) return
            const next = preset.value()
            state.setValue(next)
          }}
          className={cn(
            'inline-flex items-center justify-start px-2 py-1 text-sm text-left cursor-pointer',
            'text-foreground hover:bg-violet/10 hover:text-violet transition-colors',
            'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring',
            classNames?.presetButton,
          )}
        >
          {preset.label}
        </button>
      ))}
    </div>
  )
}

/** Identity helper — keeps the call sites symmetric/typed for future massaging. */
export function normalizePresetsToRange<T extends DateValue = DateValue>(
  presets: DatePreset<T>[],
): DatePreset<T>[] {
  return presets
}
