import * as React from 'react'
import { LightUIProvider } from 'lightui/provider'
import { CodeBlock } from 'lightui/code-block'
import { highlight } from '../lib/highlight'

export interface HighlightedCodeProps {
  code: string
  language?: string
  filename?: string
  showCopyButton?: boolean
}

/**
 * Standalone code surface for MDX prose blocks. Runs Shiki client-side and
 * passes the resulting HTML to the LightUI CodeBlock.
 */
export default function HighlightedCode({
  code,
  language = 'tsx',
  filename,
  showCopyButton = true,
}: HighlightedCodeProps) {
  const [html, setHtml] = React.useState<string | null>(null)

  React.useEffect(() => {
    let cancelled = false
    highlight(code, language).then((h) => {
      if (!cancelled) setHtml(h)
    })
    return () => {
      cancelled = true
    }
  }, [code, language])

  return (
    <LightUIProvider defaultTheme="system">
      <div className="not-prose my-4">
        <CodeBlock
          code={code}
          language={language}
          filename={filename}
          showCopyButton={showCopyButton}
          html={html ?? undefined}
        />
      </div>
    </LightUIProvider>
  )
}
