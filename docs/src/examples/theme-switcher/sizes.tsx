import { LightUIProvider } from 'lightui/provider'
import { ThemeSwitcher } from 'lightui/theme-switcher'

export default function Example() {
  return (
    <LightUIProvider defaultTheme="system">
      <div className="flex items-center gap-4">
        <ThemeSwitcher size="sm" />
        <ThemeSwitcher size="md" />
      </div>
    </LightUIProvider>
  )
}
