import { Separator } from 'lightui/separator'

export default function Example() {
  return (
    <div className="flex w-80 flex-col gap-3">
      <div>
        <h4 className="font-mono text-sm font-semibold">Settings</h4>
        <p className="text-xs text-muted-foreground">Manage your account preferences.</p>
      </div>
      <Separator />
      <div className="flex items-center gap-4 text-sm text-muted-foreground">
        <span>Profile</span>
        <Separator orientation="vertical" />
        <span>Billing</span>
        <Separator orientation="vertical" />
        <span>Team</span>
      </div>
    </div>
  )
}
