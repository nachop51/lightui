import * as React from 'react'
import { cn } from '../../utils/cn.ts'
import { useComponentDefaults } from '../../provider/defaults.tsx'
import type { SlotsToClasses } from '../../utils/types.ts'
import { CopyButton } from '../copy-button/copy-button.tsx'
import { codeBlock, type CodeBlockSlot } from './code-block.variants.ts'

export interface CodeBlockProps
  extends Omit<React.HTMLAttributes<HTMLDivElement>, 'children'> {
  /** Raw source code. Always passed to the copy button. */
  code: string
  /** Pre-highlighted HTML (e.g. from Shiki). When provided, replaces the plain <code> render. */
  html?: string
  /** Display label for the language ribbon. */
  language?: string
  /** Optional filename shown in the header strip. */
  filename?: string
  /** Show the integrated copy button. Default true. */
  showCopyButton?: boolean
  /** Override the copy button. Receives `code` already. */
  copyButtonProps?: React.ComponentProps<typeof CopyButton>
  classNames?: SlotsToClasses<CodeBlockSlot>
  children?: React.ReactNode
}

/**
 * Code surface (STYLE-GUIDE §14). Violet-tinted background, hairline border,
 * built-in copy button. Library stays small — the caller chooses a highlighter
 * (Shiki, Prism, etc.) and passes pre-highlighted markup via `html`.
 */
export const CodeBlock = React.forwardRef<HTMLDivElement, CodeBlockProps>(
  (
    {
      code,
      html,
      language,
      filename,
      showCopyButton = true,
      copyButtonProps,
      classNames,
      className,
      children,
      ...rest
    },
    ref,
  ) => {
    const defaults = useComponentDefaults('CodeBlock')
    const hasHeader = Boolean(filename || language)
    const styles = codeBlock({ hasHeader })
    const resolvedShowCopy = showCopyButton ?? defaults.showCopyButton ?? true

    return (
      <div
        ref={ref}
        className={cn(styles.root(), classNames?.root, className)}
        data-language={language}
        {...rest}
      >
        {hasHeader && (
          <div className={cn(styles.header(), classNames?.header)}>
            {filename ? (
              <span className={cn(styles.filename(), classNames?.filename)}>
                {filename}
              </span>
            ) : (
              <span />
            )}
            {language && (
              <span className={cn(styles.language(), classNames?.language)}>
                {language}
              </span>
            )}
          </div>
        )}
        {children ? (
          <pre className={cn(styles.pre(), classNames?.pre)}>{children}</pre>
        ) : html ? (
          // Shiki emits its own <pre class="shiki ..."><code>…</code></pre>.
          // Render that directly — wrapping in our own <pre> would double up.
          <div
            className={cn(styles.pre(), 'p-0', classNames?.pre)}
            data-shiki-host
            dangerouslySetInnerHTML={{ __html: html }}
          />
        ) : (
          <pre className={cn(styles.pre(), classNames?.pre)}>
            <code
              className={cn(styles.code(), classNames?.code, `language-${language ?? 'text'}`)}
            >
              {code}
            </code>
          </pre>
        )}
        {resolvedShowCopy && (
          <span className={cn(styles.copyButton(), classNames?.copyButton)}>
            <CopyButton value={code} {...copyButtonProps} />
          </span>
        )}
      </div>
    )
  },
)
CodeBlock.displayName = 'CodeBlock'
