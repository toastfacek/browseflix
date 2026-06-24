import { useRef } from 'react'
import type { Row as RowType, Show } from '../types'
import Card from './Card'

interface Props {
  row: RowType
  onOpen: (show: Show) => void
}

export default function Row({ row, onOpen }: Props) {
  const trackRef = useRef<HTMLDivElement>(null)

  const scrollBy = (dir: 1 | -1) => {
    const el = trackRef.current
    if (!el) return
    el.scrollBy({ left: dir * el.clientWidth * 0.86, behavior: 'smooth' })
  }

  return (
    <section className="row">
      <h2 className="row__title">{row.title}</h2>
      <div className="row__viewport">
        <button className="row__arrow row__arrow--left" onClick={() => scrollBy(-1)} aria-label="Scroll left">
          ‹
        </button>
        <div className="row__track" ref={trackRef}>
          {row.shows.map((show) => (
            <Card key={show.id} show={show} onOpen={onOpen} />
          ))}
        </div>
        <button className="row__arrow row__arrow--right" onClick={() => scrollBy(1)} aria-label="Scroll right">
          ›
        </button>
      </div>
    </section>
  )
}
