import { LightUIProvider } from 'lightui/provider'
import { Toaster } from 'lightui/toast'

export default function ToasterMount() {
  return (
    <LightUIProvider defaultTheme="system">
      <Toaster />
    </LightUIProvider>
  )
}
