import { tv, type VariantProps } from 'tailwind-variants'

export const codeBlock = tv({
  slots: {
    root: 'group/code-block relative',
    header:
      'flex items-center justify-between border border-b-0 border-violet/30 bg-violet/10 px-3 py-1.5 text-[11px] font-mono text-muted-foreground',
    filename: 'truncate',
    language: 'uppercase tracking-wider',
    copyButton:
      'absolute right-2 top-2 opacity-0 transition-opacity duration-150 ease-out group-hover/code-block:opacity-100 focus-within:opacity-100',
    pre: 'overflow-x-auto border border-violet/30 bg-violet/5 p-4 font-mono text-sm leading-relaxed',
    code: 'block whitespace-pre',
  },
  variants: {
    hasHeader: {
      true: {},
      false: {},
    },
    isInline: {
      true: {
        pre: 'p-0',
        root: 'inline-block',
      },
      false: {},
    },
  },
  defaultVariants: { hasHeader: false, isInline: false },
})

export type CodeBlockVariantProps = VariantProps<typeof codeBlock>
export type CodeBlockSlot = keyof ReturnType<typeof codeBlock>
