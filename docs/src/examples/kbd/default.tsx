import { Kbd } from 'lightui/kbd'

export default function Example() {
  return (
    <div className="flex flex-col gap-3 text-sm">
      <div className="flex items-center gap-2">
        Press <Kbd>?</Kbd> for help
      </div>
      <div className="flex items-center gap-2">
        Open palette: <Kbd keys={['⌘', 'K']} />
      </div>
      <div className="flex items-center gap-2">
        Save: <Kbd keys={['Ctrl', 'Shift', 'S']} size="md" />
      </div>
    </div>
  )
}
