import { Select, SelectItem, SelectSeparator } from 'lightui/select'

export default function Example() {
  return (
    <div className="w-64">
      <Select placeholder="Pick a framework" aria-label="Framework">
        <SelectItem value="react">React</SelectItem>
        <SelectItem value="solid">Solid</SelectItem>
        <SelectItem value="svelte">Svelte</SelectItem>
        <SelectSeparator />
        <SelectItem value="vue">Vue</SelectItem>
        <SelectItem value="angular">Angular</SelectItem>
      </Select>
    </div>
  )
}
