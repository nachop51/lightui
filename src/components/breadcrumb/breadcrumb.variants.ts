import { tv } from 'tailwind-variants'

export const breadcrumb = tv({
  slots: {
    root: 'flex items-center gap-1.5 text-xs text-muted-foreground',
    list: 'flex flex-wrap items-center gap-1.5',
    item: 'inline-flex items-center gap-1.5',
    // Asymmetric "instant on, slow fade off" hover (web-tools recipe).
    link: 'transition-colors duration-300 ease-out hover:text-violet hover:duration-[25ms] focus-visible:outline-none focus-visible:text-violet',
    separator: 'inline-flex items-center text-muted-foreground/40 [&>svg]:size-2.5',
    page: 'font-medium text-foreground',
  },
})

export type BreadcrumbSlot = keyof ReturnType<typeof breadcrumb>
