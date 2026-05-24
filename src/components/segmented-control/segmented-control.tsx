import * as React from 'react'
import { cn } from '../../utils/cn.ts'
import type { SlotsToClasses } from '../../utils/types.ts'
import {
  useTrackedRect,
  useTrackedElementRect,
} from '../../utils/use-tracked-rect.ts'
import {
  segmentedControl,
  type SegmentedControlVariantProps,
} from './segmented-control.variants.ts'

export interface SegmentedOption<T extends string = string> {
  value: T
  label: React.ReactNode
  isDisabled?: boolean
  /** Optional aria-label override for icon-only options. */
  'aria-label'?: string
}

type SlotName =
  | 'root'
  | 'label'
  | 'wrapper'
  | 'activeThumb'
  | 'hoverThumb'
  | 'option'

export interface SegmentedControlProps<T extends string = string>
  extends SegmentedControlVariantProps {
  options: SegmentedOption<T>[]
  value?: T
  defaultValue?: T
  onValueChange?: (value: T) => void
  /** Visible label rendered above (default) or to the side. */
  label?: React.ReactNode
  labelPlacement?: 'top' | 'side'
  isDisabled?: boolean
  className?: string
  classNames?: SlotsToClasses<SlotName>
  /** Forwarded to the root element. */
  id?: string
  'aria-label'?: string
}

export function SegmentedControl<T extends string = string>({
  options,
  value: valueProp,
  defaultValue,
  onValueChange,
  size,
  fullWidth,
  label,
  labelPlacement = 'top',
  isDisabled,
  className,
  classNames,
  id,
  'aria-label': ariaLabel,
}: SegmentedControlProps<T>) {
  const styles = segmentedControl({ size, fullWidth })

  const [internalValue, setInternalValue] = React.useState<T | undefined>(
    () => defaultValue ?? options[0]?.value,
  )
  const isControlled = valueProp !== undefined
  const current = (isControlled ? valueProp : internalValue) as T | undefined

  const wrapperRef = React.useRef<HTMLDivElement | null>(null)
  const [hoverTarget, setHoverTarget] = React.useState<HTMLElement | null>(null)
  const activeRect = useTrackedRect(wrapperRef, '[data-active="true"]')
  const hoverRect = useTrackedElementRect(wrapperRef, hoverTarget)

  const handleChange = (next: T) => {
    if (!isControlled) setInternalValue(next)
    onValueChange?.(next)
  }

  const handleOptionEnter = (
    event: React.MouseEvent<HTMLButtonElement> | React.FocusEvent<HTMLButtonElement>,
  ) => {
    const el = event.currentTarget
    if (el.getAttribute('data-active') === 'true') {
      setHoverTarget(null)
      return
    }
    setHoverTarget(el)
  }

  const wrapper = (
    <div
      ref={wrapperRef}
      role="radiogroup"
      aria-label={ariaLabel}
      id={id}
      className={cn(styles.wrapper(), classNames?.wrapper, className)}
      onMouseLeave={() => setHoverTarget(null)}
    >
      {activeRect && (
        <span
          aria-hidden="true"
          className={cn(styles.activeThumb(), classNames?.activeThumb)}
          style={{
            left: activeRect.left,
            width: activeRect.width,
            transition: 'left 300ms ease-out, width 300ms ease-out',
          }}
        />
      )}
      {hoverRect && (
        <span
          aria-hidden="true"
          className={cn(styles.hoverThumb(), classNames?.hoverThumb)}
          style={{
            left: hoverRect.left,
            width: hoverRect.width,
            transition:
              'left 200ms ease-out, width 200ms ease-out, opacity 200ms ease-out',
          }}
        />
      )}
      {options.map((option) => {
        const isActive = option.value === current
        const buttonDisabled = isDisabled || option.isDisabled
        return (
          <button
            key={option.value}
            type="button"
            role="radio"
            aria-checked={isActive}
            aria-label={option['aria-label']}
            disabled={buttonDisabled}
            data-active={isActive}
            className={cn(styles.option(), classNames?.option)}
            onClick={() => handleChange(option.value)}
            onMouseEnter={handleOptionEnter}
            onFocus={handleOptionEnter}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )

  if (!label) return wrapper

  return (
    <div
      className={cn(
        labelPlacement === 'side' ? styles.rootHorizontal() : styles.root(),
        classNames?.root,
      )}
    >
      <span className={cn(styles.label(), classNames?.label)}>{label}</span>
      {wrapper}
    </div>
  )
}
