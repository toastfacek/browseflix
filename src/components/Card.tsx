import { useState } from 'react'
import type { Show } from '../types'
import Poster from './Poster'

interface Props {
  show: Show
  onOpen: (show: Show) => void
}

export default function Card({ show, onOpen }: Props) {
  const [hovered, setHovered] = useState(false)

  return (
    <div
      className={`card ${hovered ? 'card--hovered' : ''}`}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      onClick={() => onOpen(show)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          onOpen(show)
        }
      }}
    >
      <div className="card__art">
        <Poster show={show} />
        {show.badge && <span className="card__badge">{show.badge}</span>}
      </div>

      <div className="card__hovercard">
        <div className="card__hovercard-art">
          <Poster show={show} variant="wide" />
        </div>
        <div className="card__hovercard-body">
          <div className="card__actions">
            <button className="iconbtn iconbtn--play" title="Play" onClick={(e) => { e.stopPropagation(); onOpen(show) }}>▶</button>
            <button className="iconbtn" title="Add to My List" onClick={(e) => e.stopPropagation()}>+</button>
            <button className="iconbtn" title="Rate" onClick={(e) => e.stopPropagation()}>👍</button>
            <button className="iconbtn iconbtn--more" title="More info" onClick={(e) => { e.stopPropagation(); onOpen(show) }}>⌄</button>
          </div>
          <div className="card__meta">
            <span className="match">{show.matchPct}% Match</span>
            <span className="rating-pill">{show.maturity}</span>
            <span>{show.kind === 'series' ? `${show.seasons.length} Season${show.seasons.length > 1 ? 's' : ''}` : `${show.filmRuntime}m`}</span>
            <span className="hd">HD</span>
          </div>
          <div className="card__tags">
            {show.tags.map((t, i) => (
              <span key={t}>
                {i > 0 && <span className="dot">•</span>}
                {t}
              </span>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
