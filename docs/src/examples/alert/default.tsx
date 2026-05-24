import { Alert } from 'lightui/alert'

export default function Example() {
  return (
    <div className="flex w-96 flex-col gap-3">
      <Alert variant="note" title="Note">
        Informational tone — pale blue tint, saturated blue text.
      </Alert>
      <Alert variant="tip" title="Tip">
        Pair tabular numerals with mono font in data tables.
      </Alert>
      <Alert variant="warning" title="Heads up">
        This action affects 3 records.
      </Alert>
      <Alert variant="destructive" title="Something went wrong">
        Server unreachable — check connection.
      </Alert>
    </div>
  )
}
