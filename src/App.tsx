import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import type { Show } from './types'
import { generateRow, generateShow, search, totalRowCount } from './lib/generator'
import { hashString } from './lib/rng'
import Navbar from './components/Navbar'
import Billboard from './components/Billboard'
import Row from './components/Row'
import DetailModal from './components/DetailModal'
import PlayGag from './components/PlayGag'
import SearchResults from './components/SearchResults'

const ROWS_PER_PAGE = 4

export default function App() {
  const [catalogSeed, setCatalogSeed] = useState(() => (Math.random() * 1e9) | 0)
  const [visibleRows, setVisibleRows] = useState(ROWS_PER_PAGE)
  const [detail, setDetail] = useState<Show | null>(null)
  const [playing, setPlaying] = useState<Show | null>(null)
  const [query, setQuery] = useState('')
  const sentinelRef = useRef<HTMLDivElement>(null)

  const featured = useMemo<Show>(() => {
    return generateShow(hashString(`billboard:${catalogSeed}`))
  }, [catalogSeed])

  const rows = useMemo(() => {
    const out = []
    const max = Math.min(visibleRows, totalRowCount() * 3)
    for (let i = 0; i < max; i++) {
      out.push(generateRow(catalogSeed, i))
    }
    return out
  }, [catalogSeed, visibleRows])

  const results = useMemo(() => (query.trim() ? search(query) : []), [query])

  // Infinite scroll: load more rows as the sentinel nears the viewport.
  useEffect(() => {
    if (query) return
    const el = sentinelRef.current
    if (!el) return
    const io = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          setVisibleRows((v) => Math.min(v + ROWS_PER_PAGE, totalRowCount() * 3))
        }
      },
      { rootMargin: '600px' },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [query])

  const shuffle = useCallback(() => {
    setCatalogSeed((Math.random() * 1e9) | 0)
    setVisibleRows(ROWS_PER_PAGE)
    setDetail(null)
    setQuery('')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }, [])

  const openDetail = useCallback((s: Show) => {
    setDetail(s)
    window.scrollTo({ top: 0 })
  }, [])

  const play = useCallback((s: Show) => setPlaying(s), [])

  const browsing = !query.trim()

  return (
    <div className="app">
      <Navbar query={query} onQuery={setQuery} onShuffle={shuffle} />

      {browsing ? (
        <>
          <Billboard show={featured} onOpen={openDetail} onPlay={play} />
          <main className="rows">
            {rows.map((row) => (
              <Row key={`${catalogSeed}-${row.id}`} row={row} onOpen={openDetail} />
            ))}
            <div ref={sentinelRef} className="rows__sentinel" />
            {visibleRows >= totalRowCount() * 3 && (
              <p className="rows__end">
                You’ve reached the end of an endless service. None of it was ever on. ⟳ Shuffle for a fresh nothing.
              </p>
            )}
          </main>
        </>
      ) : (
        <main className="rows rows--search">
          <SearchResults query={query} results={results} onOpen={openDetail} />
        </main>
      )}

      <footer className="footer">
        <p>BrowseFlix — every title is procedurally generated and entirely fictional. There is nothing to watch, and that's the point.</p>
        <p className="footer__seed">catalog #{catalogSeed.toString(36)}</p>
      </footer>

      {detail && (
        <DetailModal
          show={detail}
          onClose={() => setDetail(null)}
          onOpen={openDetail}
          onPlay={play}
        />
      )}
      {playing && <PlayGag show={playing} onClose={() => setPlaying(null)} />}
    </div>
  )
}
