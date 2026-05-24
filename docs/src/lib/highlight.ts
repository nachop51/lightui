import { createHighlighter, type Highlighter } from 'shiki/bundle/web'

let highlighterPromise: Promise<Highlighter> | null = null

function getHighlighter(): Promise<Highlighter> {
  if (!highlighterPromise) {
    highlighterPromise = createHighlighter({
      themes: ['vitesse-light', 'vitesse-dark'],
      langs: ['tsx', 'ts', 'jsx', 'js', 'json', 'bash', 'sh', 'css', 'html', 'mdx'],
    })
  }
  return highlighterPromise
}

/**
 * Highlight `code` with Shiki, returning HTML keyed off the current theme.
 * We honour the `.dark` class flip by emitting a CSS-variable theme so the
 * same HTML adapts when the document theme changes without re-running shiki.
 */
export async function highlight(code: string, lang: string): Promise<string> {
  const hl = await getHighlighter()
  try {
    return hl.codeToHtml(code, {
      lang,
      themes: { light: 'vitesse-light', dark: 'vitesse-dark' },
      defaultColor: false,
    })
  } catch {
    return hl.codeToHtml(code, {
      lang: 'text',
      themes: { light: 'vitesse-light', dark: 'vitesse-dark' },
      defaultColor: false,
    })
  }
}
