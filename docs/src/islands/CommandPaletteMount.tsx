import { LightUIProvider } from 'lightui/provider'
import { CommandPalette } from './CommandPalette'
import { SIDEBAR } from '../lib/nav'

export default function CommandPaletteMount() {
  return (
    <LightUIProvider defaultTheme="system">
      <CommandPalette sidebar={SIDEBAR} />
    </LightUIProvider>
  )
}
