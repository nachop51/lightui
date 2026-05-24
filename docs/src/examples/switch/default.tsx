import { Switch } from 'lightui/switch'

export default function Example() {
  return (
    <div className="flex flex-col gap-3">
      <label className="flex items-center justify-between gap-3 text-sm">
        Push notifications <Switch defaultChecked />
      </label>
      <label className="flex items-center justify-between gap-3 text-sm">
        Marketing emails <Switch />
      </label>
      <label className="flex items-center justify-between gap-3 text-sm text-muted-foreground">
        Beta features <Switch isDisabled />
      </label>
    </div>
  )
}
