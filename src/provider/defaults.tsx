import * as React from 'react'
import type { ButtonProps } from '../components/button/button.tsx'
import type { ButtonGroupProps } from '../components/button-group/button-group.tsx'
import type { InputProps } from '../components/input/input.tsx'
import type { TextareaProps } from '../components/textarea/textarea.tsx'
import type { CardProps } from '../components/card/card.tsx'
import type { CheckboxProps } from '../components/checkbox/checkbox.tsx'
import type { SwitchProps } from '../components/switch/switch.tsx'
import type {
  BadgeProps,
  ChipProps,
} from '../components/badge/badge.tsx'
import type { SegmentedControlProps } from '../components/segmented-control/segmented-control.tsx'
import type { CopyButtonProps } from '../components/copy-button/copy-button.tsx'
import type { TooltipProps } from '../components/tooltip/tooltip.tsx'
import type { SelectProps } from '../components/select/select.tsx'
import type { SeparatorProps } from '../components/separator/separator.tsx'
import type { LabelProps } from '../components/label/label.tsx'
import type { DialogContentProps } from '../components/dialog/dialog.tsx'
import type { PopoverContentProps } from '../components/popover/popover.tsx'
import type { TabsProps } from '../components/tabs/tabs.tsx'
import type { RadioGroupProps } from '../components/radio-group/radio-group.tsx'
import type { SheetContentProps } from '../components/sheet/sheet.tsx'
import type { DrawerContentProps } from '../components/drawer/drawer.tsx'
import type { CalendarProps } from '../components/calendar/calendar.tsx'
import type { RangeCalendarProps } from '../components/calendar/range-calendar.tsx'
import type { DateInputProps } from '../components/date-input/date-input.tsx'
import type { TimeInputProps } from '../components/time-input/time-input.tsx'
import type { DateRangeInputProps } from '../components/date-range-input/date-range-input.tsx'
import type { DatePickerProps } from '../components/date-picker/date-picker.tsx'
import type { DateRangePickerProps } from '../components/date-range-picker/date-range-picker.tsx'
import type { TimePickerProps } from '../components/time-picker/time-picker.tsx'
import type { TimeRangePickerProps } from '../components/time-range-picker/time-range-picker.tsx'
import type { ToasterProps } from '../components/toast/toast.tsx'
import type { AlertDialogContentProps } from '../components/alert-dialog/alert-dialog.tsx'
import type { AccordionProps } from '../components/accordion/accordion.tsx'
import type { SkeletonProps } from '../components/skeleton/skeleton.tsx'
import type { ProgressProps } from '../components/progress/progress.tsx'
import type { TableProps } from '../components/table/table.tsx'
import type { AlertProps } from '../components/alert/alert.tsx'
import type { CodeBlockProps } from '../components/code-block/code-block.tsx'
import type { ThemeSwitcherProps } from '../components/theme-switcher/theme-switcher.tsx'

/**
 * Global, app-wide defaults for each component. Set via
 * `<LightUIProvider defaults={…}>`. User-provided props on the component
 * always override these. Nested providers shallow-merge their `defaults`
 * with the parent's defaults (per component key).
 */
export interface LightUIDefaults {
  Button?: Partial<ButtonProps>
  ButtonGroup?: Partial<ButtonGroupProps>
  Input?: Partial<InputProps>
  Textarea?: Partial<TextareaProps>
  Card?: Partial<CardProps>
  Checkbox?: Partial<CheckboxProps>
  Switch?: Partial<SwitchProps>
  Badge?: Partial<BadgeProps>
  Chip?: Partial<ChipProps>
  SegmentedControl?: Partial<SegmentedControlProps>
  CopyButton?: Partial<CopyButtonProps>
  Tooltip?: Partial<TooltipProps>
  Select?: Partial<SelectProps>
  Separator?: Partial<SeparatorProps>
  Label?: Partial<LabelProps>
  /** Keyed by the *Content component since that's where the visual props live. */
  DialogContent?: Partial<DialogContentProps>
  /** Keyed by the *Content component since that's where the visual props live. */
  PopoverContent?: Partial<PopoverContentProps>
  Tabs?: Partial<TabsProps>
  RadioGroup?: Partial<RadioGroupProps>
  /** Keyed by the *Content component since that's where the visual props live. */
  SheetContent?: Partial<SheetContentProps>
  /** Keyed by the *Content component since that's where the visual props live. */
  DrawerContent?: Partial<DrawerContentProps>
  Calendar?: Partial<CalendarProps>
  RangeCalendar?: Partial<RangeCalendarProps>
  DateInput?: Partial<DateInputProps>
  TimeInput?: Partial<TimeInputProps>
  DateRangeInput?: Partial<DateRangeInputProps>
  DatePicker?: Partial<DatePickerProps>
  DateRangePicker?: Partial<DateRangePickerProps>
  TimePicker?: Partial<TimePickerProps>
  TimeRangePicker?: Partial<TimeRangePickerProps>
  Toaster?: Partial<ToasterProps>
  /** Keyed by the *Content component since that's where the visual props live. */
  AlertDialogContent?: Partial<AlertDialogContentProps>
  Accordion?: Partial<AccordionProps>
  Skeleton?: Partial<SkeletonProps>
  Progress?: Partial<ProgressProps>
  Table?: Partial<TableProps>
  Alert?: Partial<AlertProps>
  CodeBlock?: Partial<CodeBlockProps>
  ThemeSwitcher?: Partial<ThemeSwitcherProps>
}

/** Internal — exported for `LightUIProvider`. Not part of the public surface. */
export const DefaultsContext = React.createContext<LightUIDefaults>({})

/**
 * Read defaults for a specific component. Returns an empty object if no
 * provider is mounted (so components remain usable standalone).
 *
 *   const defaults = useComponentDefaults('Button')
 *   const merged = { ...defaults, ...props }
 */
export function useComponentDefaults<Name extends keyof LightUIDefaults>(
  name: Name,
): NonNullable<LightUIDefaults[Name]> {
  const ctx = React.useContext(DefaultsContext)
  return (ctx[name] ?? {}) as NonNullable<LightUIDefaults[Name]>
}

/** Shallow-merge two defaults objects (per component key). */
export function mergeDefaults(
  parent: LightUIDefaults,
  child: LightUIDefaults | undefined,
): LightUIDefaults {
  if (!child) return parent
  // Per-component shallow merge so child can add/override individual props
  // without erasing siblings set by a parent provider. The cast bypasses
  // TypeScript's inability to prove that we're writing into the same key
  // we're reading.
  const result = { ...parent } as Record<string, object>
  for (const key of Object.keys(child)) {
    const k = key as keyof LightUIDefaults
    result[key] = { ...(parent[k] ?? {}), ...(child[k] ?? {}) }
  }
  return result as LightUIDefaults
}
