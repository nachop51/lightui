import * as React from 'react'
import {
  Breadcrumb,
  BreadcrumbList,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbSeparator,
  BreadcrumbPage,
} from 'lightui/breadcrumb'

export interface PageMeta {
  title: string
  description?: string
  kind: 'component' | 'docs' | 'home'
  group?: string
  headings?: { depth: number; text: string; slug: string }[]
}

interface Props {
  meta: PageMeta
  pathname: string
}

export function PageHeader({ meta }: Props) {
  if (meta.kind === 'home') {
    return (
      <header className="anim-fade-up border-b border-border pb-8">
        <p className="mb-3 inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-violet">
          <span aria-hidden className="size-1.5 rounded-full bg-violet" />
          Component library
        </p>
        <h1 className="font-mono text-4xl font-semibold tracking-tight">
          {meta.title}
        </h1>
        {meta.description && (
          <p className="mt-3 max-w-2xl text-base text-muted-foreground">
            {meta.description}
          </p>
        )}
      </header>
    )
  }

  return (
    <header className="anim-fade-up border-b border-border pb-6">
      <Breadcrumb className="mb-3">
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Home</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          {meta.kind === 'component' ? (
            <>
              <BreadcrumbItem>
                <BreadcrumbLink href="/components">Components</BreadcrumbLink>
              </BreadcrumbItem>
              {meta.group && (
                <>
                  <BreadcrumbSeparator />
                  <BreadcrumbItem>
                    <span className="capitalize">{meta.group}</span>
                  </BreadcrumbItem>
                </>
              )}
            </>
          ) : (
            <BreadcrumbItem>
              <BreadcrumbLink href="/docs/installation">Docs</BreadcrumbLink>
            </BreadcrumbItem>
          )}
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>{meta.title}</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div className="flex items-baseline gap-3">
        <span aria-hidden className="h-6 w-1 rounded-full bg-violet" />
        <h1 className="font-mono text-2xl font-semibold tracking-tight">
          {meta.title}
        </h1>
      </div>
      {meta.description && (
        <p className="mt-2 max-w-2xl text-sm text-muted-foreground">
          {meta.description}
        </p>
      )}
    </header>
  )
}
