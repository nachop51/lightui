import * as React from 'react'
import { cn } from '../../utils/cn.ts'
import { copyButton } from './copy-button.variants.ts'

const CopyIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <rect x="9" y="9" width="11" height="11" rx="0" />
    <path d="M5 15V5a1 1 0 0 1 1-1h10" />
  </svg>
)

const CheckIcon = ({ className }: { className?: string }) => (
  <svg
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="3"
    strokeLinecap="round"
    strokeLinejoin="round"
    className={className}
    aria-hidden="true"
  >
    <path d="M20 6 9 17l-5-5" />
  </svg>
)

export interface CopyButtonProps
  extends Omit<
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    'children' | 'onCopy'
  > {
  /** The text to copy when clicked. */
  value: string
  /** Override the "Copy" / "Copied" label. */
  copyLabel?: React.ReactNode
  copiedLabel?: React.ReactNode
  /** ms to display the success state. */
  successDurationMs?: number
  /** Fires after a successful copy. */
  onCopy?: (value: string) => void
  /** Fires if the clipboard write fails. */
  onCopyError?: (error: unknown) => void
  isDisabled?: boolean
}

export const CopyButton = React.forwardRef<HTMLButtonElement, CopyButtonProps>(
  (
    {
      value,
      copyLabel = 'Copy',
      copiedLabel = 'Copied',
      successDurationMs = 1400,
      onCopy,
      onCopyError,
      isDisabled,
      disabled,
      className,
      onClick,
      ...rest
    },
    ref,
  ) => {
    const [isCopied, setIsCopied] = React.useState(false)
    const timeoutRef = React.useRef<ReturnType<typeof setTimeout> | null>(null)

    React.useEffect(
      () => () => {
        if (timeoutRef.current) clearTimeout(timeoutRef.current)
      },
      [],
    )

    const handleClick = async (e: React.MouseEvent<HTMLButtonElement>) => {
      onClick?.(e)
      if (e.defaultPrevented) return
      try {
        await navigator.clipboard.writeText(value)
        setIsCopied(true)
        onCopy?.(value)
        if (timeoutRef.current) clearTimeout(timeoutRef.current)
        timeoutRef.current = setTimeout(
          () => setIsCopied(false),
          successDurationMs,
        )
      } catch (error) {
        onCopyError?.(error)
      }
    }

    return (
      <button
        ref={ref}
        type="button"
        disabled={isDisabled ?? disabled}
        data-copied={isCopied || undefined}
        className={cn(copyButton({ isCopied }), className)}
        onClick={handleClick}
        {...rest}
      >
        {isCopied ? <CheckIcon /> : <CopyIcon />}
        {isCopied ? copiedLabel : copyLabel}
      </button>
    )
  },
)
CopyButton.displayName = 'CopyButton'
