import { CodeBlock } from 'lightui/code-block'

export default function Example() {
  return (
    <div className="w-full">
      <CodeBlock
        language="tsx"
        filename="hello.tsx"
        code={`import { Button } from 'lightui/button'

export default function App() {
  return <Button>Hello</Button>
}`}
      />
    </div>
  )
}
