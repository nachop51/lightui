import * as React from 'react'
import {
  Toaster as SonnerToaster,
  toast,
  type ToasterProps as SonnerToasterProps,
} from 'sonner'
import { cn } from '../../utils/cn.ts'
import { useComponentDefaults } from '../../provider/defaults.tsx'
import { useTheme } from '../../provider/theme.tsx'

export interface ToasterProps extends SonnerToasterProps {}

/**
 * Sonner Toaster pre-styled with LightUI tokens. Mount once near your app
 * root (typically inside `LightUIProvider`). Then trigger toasts anywhere via
 * the imperative `toast()` API:
 *
 *   import { toast } from 'lightui/toast'
 *   toast.success('Saved')
 */
export const Toaster: React.FC<ToasterProps> = (rawProps) => {
  const defaults = useComponentDefaults('Toaster')
  const { resolvedTheme } = useTheme()
  const {
    position = 'top-right',
    closeButton = true,
    toastOptions,
    theme,
    ...props
  } = { ...defaults, ...rawProps } as ToasterProps

  return (
    <SonnerToaster
      position={position}
      closeButton={closeButton}
      theme={theme ?? resolvedTheme}
      toastOptions={{
        ...toastOptions,
        classNames: {
          toast: cn(
            'group !font-sans !border !border-border !bg-popover !text-popover-foreground !shadow-md',
            'data-[type=success]:!border-success-foreground/30',
            'data-[type=error]:!border-error-foreground/30',
            'data-[type=warning]:!border-warning-foreground/30',
            'data-[type=info]:!border-info-foreground/30',
            toastOptions?.classNames?.toast,
          ),
          title: cn('!text-sm !font-medium', toastOptions?.classNames?.title),
          description: cn(
            '!text-xs !text-muted-foreground',
            toastOptions?.classNames?.description,
          ),
          actionButton: cn(
            '!bg-violet !text-violet-foreground !text-xs !font-medium !px-2 !py-1 hover:!bg-violet/90',
            toastOptions?.classNames?.actionButton,
          ),
          cancelButton: cn(
            '!bg-muted !text-foreground !text-xs !font-medium !px-2 !py-1 hover:!bg-muted/80',
            toastOptions?.classNames?.cancelButton,
          ),
          closeButton: cn(
            '!border-border !bg-background hover:!text-violet',
            toastOptions?.classNames?.closeButton,
          ),
          success: cn('!text-success-foreground', toastOptions?.classNames?.success),
          error: cn('!text-error-foreground', toastOptions?.classNames?.error),
          warning: cn('!text-warning-foreground', toastOptions?.classNames?.warning),
          info: cn('!text-info-foreground', toastOptions?.classNames?.info),
        },
      }}
      {...props}
    />
  )
}

export { toast }
