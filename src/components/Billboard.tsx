import type { Show } from '../types'
import Poster from './Poster'

interface Props {
  show: Show
  onOpen: (show: Show) => void
  onPlay: (show: Show) => void
}

export default function Billboard({ show, onOpen, onPlay }: Props) {
  return (
    <header className="billboard">
      <div className="billboard__art">
        <Poster show={show} variant="wide" />
      </div>
      <div className="billboard__scrim" />
      <div className="billboard__bottom-fade" />

      <div className="billboard__content">
        <div className="billboard__flag">
          <span className="billboard__b">B</span> SERIES
        </div>
        <h1 className="billboard__title">{show.title}</h1>
        <div className="billboard__badges">
          <span className="match">{show.matchPct}% Match</span>
          <span>{show.year}</span>
          <span className="rating-pill">{show.maturity}</span>
          <span>{show.kind === 'series' ? `${show.seasons.length} Season${show.seasons.length > 1 ? 's' : ''}` : `${show.filmRuntime}m`}</span>
        </div>
        <p className="billboard__desc">{show.description}</p>
        <div className="billboard__buttons">
          <button className="btn btn--play" onClick={() => onPlay(show)}>
            <span className="btn__icon">▶</span> Play
          </button>
          <button className="btn btn--info" onClick={() => onOpen(show)}>
            <span className="btn__icon">ⓘ</span> More Info
          </button>
        </div>
      </div>
    </header>
  )
}
