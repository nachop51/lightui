import * as React from 'react'

interface Heading {
  depth: number
  text: string
  slug: string
}

interface Props {
  headings: Heading[]
}

export function OnThisPage({ headings }: Props) {
  const filtered = headings.filter((h) => h.depth === 2 || h.depth === 3)
  const [active, setActive] = React.useState<string | null>(filtered[0]?.slug ?? null)

  React.useEffect(() => {
    if (filtered.length === 0) return
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting)
        if (visible.length > 0) setActive(visible[0]!.target.id)
      },
      { rootMargin: '-80px 0px -70% 0px', threshold: 0 },
    )
    filtered.forEach((h) => {
      const el = document.getElementById(h.slug)
      if (el) observer.observe(el)
    })
    return () => observer.disconnect()
  }, [filtered])

  if (filtered.length === 0) return null

  return (
    <div className="flex flex-col gap-2 text-sm">
      <p className="text-[10px] font-semibold uppercase tracking-wider text-muted-foreground">
        On this page
      </p>
      <ul className="flex flex-col gap-1.5">
        {filtered.map((h) => (
          <li
            key={h.slug}
            className={h.depth === 3 ? 'pl-3' : ''}
          >
            <a
              href={`#${h.slug}`}
              className={
                'block text-xs transition-colors ' +
                (active === h.slug
                  ? 'text-violet font-medium'
                  : 'text-muted-foreground hover:text-foreground')
              }
            >
              {h.text}
            </a>
          </li>
        ))}
      </ul>
    </div>
  )
}
