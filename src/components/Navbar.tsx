import { useEffect, useState } from 'react'

interface Props {
  query: string
  onQuery: (q: string) => void
  onShuffle: () => void
}

const LINKS = ['Home', 'Series', 'Films', 'New & Popular', 'My List', 'Browse by Genre']

export default function Navbar({ query, onQuery, onShuffle }: Props) {
  const [scrolled, setScrolled] = useState(false)
  const [searchOpen, setSearchOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    if (query) setSearchOpen(true)
  }, [query])

  return (
    <nav className={`nav ${scrolled ? 'nav--solid' : ''}`}>
      <div className="nav__left">
        <a className="nav__logo" href="#" onClick={(e) => e.preventDefault()}>
          BROWSEFLIX
        </a>
        <ul className="nav__links">
          {LINKS.map((l) => (
            <li key={l}>
              <a href="#" onClick={(e) => e.preventDefault()}>
                {l}
              </a>
            </li>
          ))}
        </ul>
      </div>

      <div className="nav__right">
        <div className={`nav__search ${searchOpen ? 'nav__search--open' : ''}`}>
          <button
            className="nav__search-icon"
            onClick={() => setSearchOpen((o) => !o)}
            aria-label="Search"
          >
            🔍
          </button>
          <input
            className="nav__search-input"
            placeholder="Titles, genres, vibes…"
            value={query}
            onChange={(e) => onQuery(e.target.value)}
            onBlur={() => { if (!query) setSearchOpen(false) }}
          />
          {query && (
            <button className="nav__search-clear" onClick={() => onQuery('')} aria-label="Clear search">
              ✕
            </button>
          )}
        </div>
        <button className="nav__shuffle" onClick={onShuffle} title="Reshuffle the catalog">
          ⟳ Shuffle
        </button>
        <div className="nav__avatar" title="Profile" />
      </div>
    </nav>
  )
}
