import * as React from 'react'
import { cn } from '../../utils/cn.ts'
import { kbd, type KbdVariantProps } from './kbd.variants.ts'

export interface KbdProps
  extends Omit<React.HTMLAttributes<HTMLElement>, 'children'>,
    KbdVariantProps {
  /** Multi-key combo. Renders one <kbd> per entry joined by the separator. */
  keys?: string[]
  /** Separator between keys when `keys` is used. Default '+'. */
  separator?: React.ReactNode
  children?: React.ReactNode
}

export const Kbd = React.forwardRef<HTMLElement, KbdProps>(
  ({ className, size, keys, separator = '+', children, ...props }, ref) => {
    if (keys && keys.length > 0) {
      // Render the wrapper as an inline group; each key is its own <kbd>.
      return (
        <span
          ref={ref as React.Ref<HTMLSpanElement>}
          className={cn('inline-flex items-center gap-1', className)}
          {...(props as React.HTMLAttributes<HTMLSpanElement>)}
        >
          {keys.map((k, i) => (
            <React.Fragment key={`${k}-${i}`}>
              {i > 0 && (
                <span aria-hidden="true" className="text-muted-foreground/60 text-[10px]">
                  {separator}
                </span>
              )}
              <kbd className={kbd({ size })}>{k}</kbd>
            </React.Fragment>
          ))}
        </span>
      )
    }
    return (
      <kbd
        ref={ref as React.Ref<HTMLElement>}
        className={cn(kbd({ size }), className)}
        {...props}
      >
        {children}
      </kbd>
    )
  },
)
Kbd.displayName = 'Kbd'
