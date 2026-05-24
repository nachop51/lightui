import * as React from 'react'
import * as RadioGroupPrimitive from '@radix-ui/react-radio-group'
import { cn } from '../../utils/cn.ts'
import type { SlotsToClasses } from '../../utils/types.ts'
import { useComponentDefaults } from '../../provider/defaults.tsx'
import {
  radioGroup,
  type RadioGroupVariantProps,
} from './radio-group.variants.ts'

type RadioGroupSlotName = 'group' | 'item' | 'indicator' | 'innerMark' | 'label'

const RadioGroupContext = React.createContext<RadioGroupVariantProps>({})

export interface RadioGroupProps
  extends React.ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Root>,
    RadioGroupVariantProps {
  classNames?: SlotsToClasses<RadioGroupSlotName>
  isDisabled?: boolean
}

export const RadioGroup = React.forwardRef<
  React.ElementRef<typeof RadioGroupPrimitive.Root>,
  RadioGroupProps
>((rawProps, ref) => {
  const defaults = useComponentDefaults('RadioGroup')
  const {
    className,
    classNames,
    orientation,
    size,
    isDisabled,
    disabled,
    children,
    ...props
  } = { ...defaults, ...rawProps } as RadioGroupProps
  const styles = radioGroup({ orientation, size })
  const ctx = { orientation, size, classNames }
  return (
    <RadioGroupContext.Provider value={ctx as RadioGroupVariantProps}>
      <RadioGroupPrimitive.Root
        ref={ref}
        disabled={isDisabled ?? disabled}
        className={cn(styles.group(), classNames?.group, className)}
        {...props}
      >
        {children}
      </RadioGroupPrimitive.Root>
    </RadioGroupContext.Provider>
  )
})
RadioGroup.displayName = 'RadioGroup'

interface RadioGroupCtx extends RadioGroupVariantProps {
  classNames?: SlotsToClasses<RadioGroupSlotName>
}

function useRadioGroup(): RadioGroupCtx {
  return React.useContext(RadioGroupContext) as RadioGroupCtx
}

export interface RadioGroupItemProps
  extends Omit<
    React.ComponentPropsWithoutRef<typeof RadioGroupPrimitive.Item>,
    'children'
  > {
  children?: React.ReactNode
  isDisabled?: boolean
  classNames?: SlotsToClasses<'item' | 'indicator' | 'innerMark' | 'label'>
}

export const RadioGroupItem = React.forwardRef<
  React.ElementRef<typeof RadioGroupPrimitive.Item>,
  RadioGroupItemProps
>(
  (
    {
      className,
      classNames: itemClassNames,
      children,
      id,
      isDisabled,
      disabled,
      ...props
    },
    ref,
  ) => {
    const { orientation, size, classNames: groupClassNames } = useRadioGroup()
    const styles = radioGroup({ orientation, size })
    const generatedId = React.useId()
    const inputId = id ?? generatedId

    const indicator = (
      <RadioGroupPrimitive.Item
        ref={ref}
        id={inputId}
        disabled={isDisabled ?? disabled}
        className={cn(
          styles.indicator(),
          groupClassNames?.indicator,
          itemClassNames?.indicator,
        )}
        {...props}
      >
        <RadioGroupPrimitive.Indicator
          className={cn(
            styles.innerMark(),
            groupClassNames?.innerMark,
            itemClassNames?.innerMark,
          )}
        />
      </RadioGroupPrimitive.Item>
    )

    if (!children) return indicator

    return (
      <label
        htmlFor={inputId}
        className={cn(
          styles.item(),
          groupClassNames?.item,
          itemClassNames?.item,
          className,
        )}
      >
        {indicator}
        <span
          className={cn(
            styles.label(),
            groupClassNames?.label,
            itemClassNames?.label,
          )}
        >
          {children}
        </span>
      </label>
    )
  },
)
RadioGroupItem.displayName = 'RadioGroupItem'
