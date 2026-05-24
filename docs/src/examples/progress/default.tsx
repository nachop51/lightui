import { Progress } from 'lightui/progress'

export default function Example() {
  return (
    <div className="flex w-80 flex-col gap-4">
      <Progress value={33} aria-label="33%" />
      <Progress value={66} aria-label="66%" />
      <Progress value={100} aria-label="Complete" />
      <Progress aria-label="Loading" />
    </div>
  )
}
