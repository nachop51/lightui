import { CopyButton } from 'lightui/copy-button'

export default function Example() {
  return (
    <div className="flex flex-col gap-3">
      <CopyButton value="bun add lightui" />
      <CopyButton value="hello world" copyLabel="Copy text" />
      <CopyButton value="" isDisabled />
    </div>
  )
}
