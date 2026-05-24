import { LightUIProvider } from 'lightui/provider'
import { ThemeSwitcher } from 'lightui/theme-switcher'

export default function Example() {
  // The example mounts its own provider because each demo is an isolated
  // island; in your real app you only mount LightUIProvider once at the root.
  return (
    <LightUIProvider defaultTheme="system">
      <div className="flex items-center gap-3">
        <ThemeSwitcher />
        <span className="text-xs text-muted-foreground">
          Click to choose Light / Dark / System
        </span>
      </div>
    </LightUIProvider>
  )
}
