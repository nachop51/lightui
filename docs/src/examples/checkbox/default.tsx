import { Checkbox } from 'lightui/checkbox'

export default function Example() {
  return (
    <div className="flex flex-col gap-3">
      <label className="flex items-center gap-2 text-sm">
        <Checkbox defaultChecked />
        Accept terms and conditions
      </label>
      <label className="flex items-center gap-2 text-sm">
        <Checkbox />
        Send me marketing emails
      </label>
      <label className="flex items-center gap-2 text-sm text-muted-foreground">
        <Checkbox isDisabled />
        Disabled option
      </label>
    </div>
  )
}
