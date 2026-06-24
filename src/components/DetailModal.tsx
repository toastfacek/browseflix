import { useEffect, useState } from 'react'
import type { Show } from '../types'
import Poster from './Poster'
import { generateSimilar } from '../lib/generator'

interface Props {
  show: Show
  onClose: () => void
  onOpen: (show: Show) => void
  onPlay: (show: Show) => void
}

export default function DetailModal({ show, onClose, onOpen, onPlay }: Props) {
  const [seasonIdx, setSeasonIdx] = useState(0)
  const similar = generateSimilar(show, 9)

  useEffect(() => {
    setSeasonIdx(0)
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [show, onClose])

  const season = show.seasons[seasonIdx]

  return (
    <div className="modal__backdrop" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <button className="modal__close" onClick={onClose} aria-label="Close">
          ✕
        </button>

        <div className="modal__hero">
          <Poster show={show} variant="wide" />
          <div className="modal__hero-fade" />
          <div className="modal__hero-content">
            <h1 className="modal__title">{show.title}</h1>
            <div className="modal__hero-buttons">
              <button className="btn btn--play" onClick={() => onPlay(show)}>
                <span className="btn__icon">▶</span> Play
              </button>
              <button className="circlebtn" title="Add to My List">+</button>
              <button className="circlebtn" title="Rate">👍</button>
            </div>
          </div>
        </div>

        <div className="modal__body">
          <div className="modal__main">
            <div className="modal__meta">
              <span className="match">{show.matchPct}% Match</span>
              <span>{show.year}</span>
              <span className="rating-pill">{show.maturity}</span>
              <span>
                {show.kind === 'series'
                  ? `${show.seasons.length} Season${show.seasons.length > 1 ? 's' : ''}`
                  : `${show.filmRuntime}m`}
              </span>
              <span className="hd">HD</span>
              <span className="stars">★ {show.ratingStars.toFixed(1)}</span>
            </div>
            <p className="modal__tagline">{show.tagline}</p>
            <p className="modal__desc">{show.description}</p>
          </div>

          <aside className="modal__side">
            <p>
              <span className="modal__label">Cast:</span> {show.cast.join(', ')}
            </p>
            <p>
              <span className="modal__label">Genres:</span> {show.genres.join(', ')}
            </p>
            <p>
              <span className="modal__label">Created by:</span> {show.creator}
            </p>
            <p>
              <span className="modal__label">This show is:</span> {show.tags.join(', ')}
            </p>
          </aside>
        </div>

        {show.kind === 'series' && season && (
          <div className="modal__episodes">
            <div className="modal__episodes-head">
              <h2>Episodes</h2>
              {show.seasons.length > 1 && (
                <select
                  className="modal__season-select"
                  value={seasonIdx}
                  onChange={(e) => setSeasonIdx(Number(e.target.value))}
                >
                  {show.seasons.map((s, i) => (
                    <option key={s.number} value={i}>
                      Season {s.number}
                    </option>
                  ))}
                </select>
              )}
            </div>
            <ul className="eplist">
              {season.episodes.map((ep) => (
                <li className="eplist__item" key={ep.number}>
                  <div className="eplist__num">{ep.number}</div>
                  <div className="eplist__thumb">
                    <Poster show={{ ...show, title: ep.title, seed: show.seed + ep.number * 97 }} variant="wide" />
                  </div>
                  <div className="eplist__info">
                    <div className="eplist__row">
                      <span className="eplist__title">{ep.title}</span>
                      <span className="eplist__runtime">{ep.runtime}m</span>
                    </div>
                    <p className="eplist__synopsis">{ep.synopsis}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        )}

        <div className="modal__similar">
          <h2>More Like This</h2>
          <div className="modal__similar-grid">
            {similar.map((s) => (
              <button key={s.id} className="simcard" onClick={() => onOpen(s)}>
                <div className="simcard__art">
                  <Poster show={s} variant="wide" />
                  {s.badge && <span className="card__badge">{s.badge}</span>}
                </div>
                <div className="simcard__body">
                  <div className="simcard__meta">
                    <span className="rating-pill">{s.maturity}</span>
                    <span className="match">{s.matchPct}% Match</span>
                  </div>
                  <p className="simcard__desc">{s.description}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}
