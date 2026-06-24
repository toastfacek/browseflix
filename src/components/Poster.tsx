import type { Show } from '../types'

// A deterministic "poster" rendered entirely from the show's hues + title.
// No external images means nothing ever 404s and the catalog can be infinite.
// `variant` controls layout: portrait card art vs. wide billboard/backdrop art.

interface Props {
  show: Show
  variant?: 'portrait' | 'wide'
}

function motifFor(show: Show): string {
  // A handful of subtle geometric backdrops keyed off the seed.
  const m = show.seed % 4
  const c1 = `hsla(${show.hue2}, 70%, 60%, 0.22)`
  const c2 = `hsla(${show.hue}, 80%, 70%, 0.16)`
  switch (m) {
    case 0:
      return `radial-gradient(circle at 78% 18%, ${c1}, transparent 45%), radial-gradient(circle at 12% 88%, ${c2}, transparent 50%)`
    case 1:
      return `repeating-linear-gradient(115deg, ${c2} 0 2px, transparent 2px 26px)`
    case 2:
      return `radial-gradient(circle at 50% 120%, ${c1}, transparent 60%)`
    default:
      return `conic-gradient(from 200deg at 30% 30%, ${c1}, transparent 40%, ${c2} 70%, transparent)`
  }
}

export default function Poster({ show, variant = 'portrait' }: Props) {
  const bg = `linear-gradient(150deg, hsl(${show.hue}, 58%, 22%) 0%, hsl(${show.hue}, 62%, 9%) 60%, hsl(${(show.hue + 18) % 360}, 50%, 6%) 100%)`
  const wide = variant === 'wide'

  return (
    <div
      className={`poster ${wide ? 'poster--wide' : 'poster--portrait'}`}
      style={{ backgroundImage: bg }}
      aria-hidden="true"
    >
      <div className="poster__motif" style={{ backgroundImage: motifFor(show) }} />
      <div className="poster__vignette" />
      <div className="poster__content">
        <div className="poster__kicker" style={{ color: `hsl(${show.hue2}, 80%, 78%)` }}>
          {show.genre.toUpperCase()}
        </div>
        <div className="poster__title" data-len={show.title.length}>
          {show.title}
        </div>
        <div className="poster__rule" style={{ background: `hsl(${show.hue2}, 80%, 62%)` }} />
        {wide && <div className="poster__tagline">{show.tagline}</div>}
      </div>
      <div className="poster__brandmark">B</div>
    </div>
  )
}
