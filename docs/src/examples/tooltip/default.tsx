import { LightUIProvider } from 'lightui/provider'
import { Button } from 'lightui/button'
import { Tooltip } from 'lightui/tooltip'

export default function Example() {
  return (
    <LightUIProvider>
      <div className="flex gap-3">
        <Tooltip content="Save your work">
          <Button variant="outline">Save</Button>
        </Tooltip>
        <Tooltip content="Cmd+Z" placement="bottom">
          <Button variant="ghost">Undo</Button>
        </Tooltip>
      </div>
    </LightUIProvider>
  )
}
