import * as React from 'react'
import { LightUIProvider } from 'lightui/provider'
import { Tabs, TabsList, TabsTrigger, TabsContent } from 'lightui/tabs'
import { CodeBlock } from 'lightui/code-block'
import { highlight } from '../lib/highlight'

export interface ExampleFrameProps {
  /** Raw source string (typically imported via `?raw`). Shown in the Code tab. */
  source: string
  /** Display language; defaults to 'tsx'. */
  language?: string
  /** Optional filename label in the CodeBlock header. */
  filename?: string
  /** Default visible tab. */
  defaultView?: 'preview' | 'code'
  /** The rendered demo component. */
  children: React.ReactNode
  /** Override the centering / padding of the preview panel. */
  previewClassName?: string
}

/**
 * Documentation example surface. Renders a Preview/Code tab pair — the live
 * demo on one side, the syntax-highlighted usage code on the other.
 */
export function ExampleFrame({
  source,
  language = 'tsx',
  filename,
  defaultView = 'preview',
  children,
  previewClassName,
}: ExampleFrameProps) {
  const [html, setHtml] = React.useState<string | null>(null)

  React.useEffect(() => {
    let cancelled = false
    highlight(source, language).then((h) => {
      if (!cancelled) setHtml(h)
    })
    return () => {
      cancelled = true
    }
  }, [source, language])

  return (
    <LightUIProvider defaultTheme="system">
      <Tabs defaultValue={defaultView} className="not-prose my-6">
        <TabsList>
          <TabsTrigger value="preview">Preview</TabsTrigger>
          <TabsTrigger value="code">Code</TabsTrigger>
        </TabsList>
        <TabsContent value="preview" className="mt-3">
          <div
            className={
              previewClassName ??
              'flex min-h-[180px] flex-wrap items-center justify-center gap-3 border border-border bg-background p-8'
            }
          >
            {children}
          </div>
        </TabsContent>
        <TabsContent value="code" className="mt-3">
          <CodeBlock
            code={source}
            language={language}
            filename={filename}
            html={html ?? undefined}
          />
        </TabsContent>
      </Tabs>
    </LightUIProvider>
  )
}

/** Default export so MDX can import without curlies. */
export default ExampleFrame
