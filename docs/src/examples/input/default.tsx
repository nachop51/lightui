import { Input } from 'lightui/input'
import { Label } from 'lightui/label'

export default function Example() {
  return (
    <div className="flex w-72 flex-col gap-4">
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="email">Email</Label>
        <Input id="email" type="email" placeholder="you@example.com" />
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="name">Full name</Label>
        <Input id="name" placeholder="Ada Lovelace" />
      </div>
      <Input placeholder="Disabled" isDisabled />
      <Input placeholder="Invalid" isInvalid />
    </div>
  )
}
