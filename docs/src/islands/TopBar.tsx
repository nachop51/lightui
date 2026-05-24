import * as React from 'react'
import { LightUIProvider } from 'lightui/provider'
import { Button } from 'lightui/button'
import { Kbd } from 'lightui/kbd'
import { ThemeSwitcher } from 'lightui/theme-switcher'

const GithubIcon = (
  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
    <path d="M12 .5A11.5 11.5 0 0 0 .5 12a11.5 11.5 0 0 0 7.86 10.93c.57.1.78-.25.78-.55v-1.95c-3.2.7-3.87-1.36-3.87-1.36-.52-1.34-1.28-1.7-1.28-1.7-1.05-.71.08-.7.08-.7 1.15.08 1.76 1.18 1.76 1.18 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.7 0-1.26.45-2.29 1.18-3.1-.12-.29-.51-1.46.11-3.04 0 0 .97-.31 3.18 1.18a11 11 0 0 1 5.78 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.58.23 2.75.11 3.04.73.81 1.18 1.84 1.18 3.1 0 4.43-2.7 5.4-5.26 5.69.41.36.78 1.06.78 2.14v3.17c0 .31.21.66.79.55A11.5 11.5 0 0 0 23.5 12 11.5 11.5 0 0 0 12 .5Z" />
  </svg>
)
const SearchIcon = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <circle cx="11" cy="11" r="8" />
    <path d="m21 21-4.3-4.3" />
  </svg>
)

export default function TopBar() {
  return (
    <LightUIProvider defaultTheme="system">
      <TopBarInner />
    </LightUIProvider>
  )
}

function TopBarInner() {
  const openCommand = () => {
    window.dispatchEvent(new CustomEvent('lightui-docs:open-command'))
  }

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-7xl items-center gap-4 px-4 lg:px-6">
        <a
          href="/"
          className="group inline-flex items-center gap-2 font-mono text-sm font-semibold tracking-tight"
        >
          <span aria-hidden className="size-2 bg-violet" />
          light<span className="text-violet">ui</span>
        </a>

        <nav className="ml-6 hidden items-center gap-5 text-sm text-muted-foreground md:flex">
          <a href="/docs/installation" className="transition-colors hover:text-foreground">
            Docs
          </a>
          <a href="/components" className="transition-colors hover:text-foreground">
            Components
          </a>
        </nav>

        <div className="ml-auto flex items-center gap-2">
          <button
            type="button"
            onClick={openCommand}
            className="inline-flex h-8 w-56 cursor-pointer items-center gap-2 border border-border bg-muted/40 px-2.5 text-xs text-muted-foreground transition-colors hover:border-violet/50 hover:text-foreground"
          >
            <span className="[&_svg]:size-3.5">{SearchIcon}</span>
            <span>Search components…</span>
            <span className="ml-auto">
              <Kbd keys={['⌘', 'K']} />
            </span>
          </button>
          <Button
            as="a"
            href="https://github.com/nachop51/lightui"
            target="_blank"
            rel="noreferrer noopener"
            variant="ghost"
            size="icon"
            aria-label="GitHub repository"
            className="h-8 w-8 [&_svg]:size-4"
          >
            {GithubIcon}
          </Button>
          <ThemeSwitcher />
        </div>
      </div>
    </header>
  )
}
