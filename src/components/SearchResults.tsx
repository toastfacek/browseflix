import type { Show } from '../types'
import Card from './Card'

interface Props {
  query: string
  results: Show[]
  onOpen: (show: Show) => void
}

export default function SearchResults({ query, results, onOpen }: Props) {
  return (
    <div className="results">
      <p className="results__heading">
        Plausible matches for <span className="results__q">“{query}”</span>
      </p>
      <div className="results__grid">
        {results.map((show) => (
          <Card key={show.id} show={show} onOpen={onOpen} />
        ))}
      </div>
    </div>
  )
}
