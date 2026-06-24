import { useEffect, useState } from 'react'
import type { Show } from '../types'

interface Props {
  show: Show
  onClose: () => void
}

// Clicking "Play" is the punchline: there is no TV. We fake a buffering spinner,
// then admit the bit.
const LINES = [
  'There is no TV. There is only the idea of one.',
  'This title is not available because it does not exist.',
  'You have reached the end of streaming. The end was here all along.',
  'Buffering forever. The show was the shows we scrolled past along the way.',
  'Nothing is on. Nothing has ever been on. Isn’t it peaceful?',
]

export default function PlayGag({ show, onClose }: Props) {
  const [phase, setPhase] = useState<'loading' | 'message'>('loading')
  const line = LINES[show.seed % LINES.length]

  useEffect(() => {
    setPhase('loading')
    const t = setTimeout(() => setPhase('message'), 1900)
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      clearTimeout(t)
      window.removeEventListener('keydown', onKey)
    }
  }, [show, onClose])

  return (
    <div className="player" onClick={onClose}>
      {phase === 'loading' ? (
        <div className="player__loading">
          <div className="player__title">{show.title}</div>
          <div className="player__spinner" />
          <div className="player__pct">Loading… {show.matchPct}%</div>
        </div>
      ) : (
        <div className="player__message" onClick={(e) => e.stopPropagation()}>
          <div className="player__glyph">∅</div>
          <p className="player__line">{line}</p>
          <button className="btn btn--info" onClick={onClose}>
            ← Back to browsing
          </button>
        </div>
      )}
    </div>
  )
}
