import { Label } from 'lightui/label'
import { Input } from 'lightui/input'

export default function Example() {
  return (
    <div className="flex w-72 flex-col gap-1.5">
      <Label htmlFor="username">Username</Label>
      <Input id="username" placeholder="ada" />
    </div>
  )
}
