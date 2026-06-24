import { Rng, hashString } from './rng'
import {
  GENRES,
  ROW_DEFS,
  PLACES,
  FIRST_NAMES,
  LAST_NAMES,
  COMMON_TAGS,
  MATURITY,
  genreByName,
  type Genre,
} from './data'
import type { Show, Row, Episode, Season } from '../types'

function fullName(rng: Rng): string {
  return `${rng.pick(FIRST_NAMES)} ${rng.pick(LAST_NAMES)}`
}

function titleCase(s: string): string {
  return s.replace(/\b\w/g, (c) => c.toUpperCase())
}

// Build a plausible title using one of several grammars, weighted so no single
// pattern dominates a row.
function makeTitle(rng: Rng, g: Genre): string {
  const roll = rng.int(1, 100)
  if (roll <= 22) {
    // Single evocative word
    return rng.pick(g.monoTitles)
  } else if (roll <= 40) {
    // "The <Noun>"
    return `The ${rng.pick(g.nouns)}`
  } else if (roll <= 56) {
    // Adjective + Noun
    return `${rng.pick(g.adjectives)} ${rng.pick(g.nouns)}`
  } else if (roll <= 70) {
    // Invented place
    return rng.pick(PLACES)
  } else if (roll <= 82) {
    // Place + descriptor compound
    return `${rng.pick(PLACES)}`.split(' ')[0] + ` ${rng.pick(['County', 'Falls', 'Heights', 'Station', 'After Dark', 'Confidential', 'P.D.'])}`
  } else if (roll <= 91) {
    // Subtitle / numbered
    const base = rng.chance(0.5) ? rng.pick(g.monoTitles) : rng.pick(g.nouns)
    const sub = rng.pick(['Year Zero', 'Origins', 'Aftermath', 'No Mercy', 'The Reckoning', `Chapter ${rng.int(2, 4)}`, 'Endgame'])
    return `${base}: ${sub}`
  } else {
    // Possessive name
    return `${rng.pick(FIRST_NAMES)}'s ${rng.pick(g.nouns)}`
  }
}

function makeTagline(rng: Rng, g: Genre): string {
  const templates = [
    `Everyone has something to hide.`,
    `The truth doesn't stay buried.`,
    `Some doors should stay closed.`,
    `Nothing here is what it seems.`,
    `One choice changes everything.`,
    `You can't outrun the past.`,
    `Trust no one. Especially them.`,
    `The end was only the beginning.`,
    `Welcome to ${rng.pick(PLACES)}.`,
    `Not all who wander come back.`,
    `${g.name}, reimagined.`,
    `It starts with a single ${rng.pick(g.nouns).toLowerCase()}.`,
  ]
  return rng.pick(templates)
}

function makeDescription(rng: Rng, g: Genre, kind: 'series' | 'film'): string {
  const place = rng.pick(PLACES)
  const protagonist = rng.pick(g.protagonists)
  const inciting = rng.pick(g.inciting)
  const complication = rng.pick(g.complications)
  const lead = titleCase(protagonist.split(' ')[0] === 'a' || protagonist.split(' ')[0] === 'the' ? protagonist : protagonist)

  const openers = [
    `When ${inciting} ${place}, ${protagonist} discovers that ${complication}.`,
    `In ${place}, ${inciting.replace(/^a |^an |^the /, '')} forces ${protagonist} to confront a world where ${complication}.`,
    `${titleCase(lead)} thought they were done — until ${inciting} ${place} and proved that ${complication}.`,
  ]
  const closers = kind === 'series'
    ? [
        `Each episode tightens the knot a little further.`,
        `A slow-burn saga about loyalty, loss, and the cost of the truth.`,
        `What begins as one mystery becomes a town's undoing.`,
        `Equal parts tender and merciless, it never lets you look away.`,
      ]
    : [
        `A taut, unforgettable descent told in a single sitting.`,
        `Beautiful, brutal, and impossible to shake.`,
        `A story about how far anyone will go when there's nothing left to lose.`,
        `By the final frame, nothing is where it started.`,
      ]
  return `${rng.pick(openers)} ${rng.pick(closers)}`
}

function makeEpisodeTitle(rng: Rng, g: Genre): string {
  const patterns = [
    () => `The ${rng.pick(g.nouns)}`,
    () => rng.pick(g.monoTitles),
    () => `${rng.pick(g.adjectives)} ${rng.pick(g.nouns)}`,
    () => rng.pick(['Pilot', 'Aftershock', 'No Way Out', 'Bloodlines', 'Fault Lines', 'Last Light', 'The Long Night', 'Ground Truth', 'Free Fall', 'Endgame', 'Reckoning Day', 'Point of No Return']),
    () => `Part ${rng.int(1, 3)}`,
  ]
  return rng.pick(patterns)()
}

function makeSeasons(rng: Rng, g: Genre): Season[] {
  const seasonCount = rng.int(1, 5)
  const seasons: Season[] = []
  for (let s = 1; s <= seasonCount; s++) {
    const epCount = rng.int(6, 12)
    const episodes: Episode[] = []
    for (let e = 1; e <= epCount; e++) {
      episodes.push({
        number: e,
        title: makeEpisodeTitle(rng, g),
        synopsis: makeDescription(rng, g, 'series'),
        runtime: rng.int(38, 62),
      })
    }
    seasons.push({ number: s, episodes })
  }
  return seasons
}

export function generateShow(seed: number, forcedGenre?: string): Show {
  const rng = new Rng(seed)
  const g = forcedGenre ? genreByName(forcedGenre) : rng.pick(GENRES)
  const kind: 'series' | 'film' = rng.chance(g.name === 'Documentary' ? 0.4 : 0.72) ? 'series' : 'film'

  const title = makeTitle(rng, g)
  const extraGenres = rng.sample(
    GENRES.filter((x) => x.name !== g.name).map((x) => x.name),
    rng.int(1, 2),
  )
  const tagPool = [...g.tags, ...COMMON_TAGS]
  const tags = rng.sample(tagPool, rng.int(2, 3))

  const castCount = rng.int(3, 5)
  const cast: string[] = []
  for (let i = 0; i < castCount; i++) cast.push(fullName(rng))

  const hueJitter = rng.int(-14, 14)
  const hue = (g.hue + hueJitter + 360) % 360
  const hue2 = (hue + rng.int(20, 60)) % 360

  let badge: string | null = null
  const badgeRoll = rng.int(1, 100)
  if (badgeRoll <= 10) badge = 'Top 10'
  else if (badgeRoll <= 22) badge = kind === 'series' ? 'New Episodes' : 'New'
  else if (badgeRoll <= 30) badge = 'Recently Added'

  const seasons = kind === 'series' ? makeSeasons(rng, g) : []

  return {
    id: `s${seed}`,
    seed,
    title,
    kind,
    genre: g.name,
    genres: [g.name, ...extraGenres],
    tagline: makeTagline(rng, g),
    description: makeDescription(rng, g, kind),
    year: rng.int(2014, 2026),
    maturity: rng.pick(MATURITY),
    matchPct: rng.int(72, 99),
    ratingStars: Math.round((3.4 + rng.float() * 1.6) * 10) / 10,
    tags,
    creator: fullName(rng),
    cast,
    seasons,
    filmRuntime: rng.int(94, 158),
    hue,
    hue2,
    badge,
  }
}

// A row's shows derive from a stable per-row seed so re-renders are consistent,
// but the global `catalogSeed` lets us reshuffle the entire catalog on demand.
export function generateRow(catalogSeed: number, rowIndex: number): Row {
  const def = ROW_DEFS[rowIndex % ROW_DEFS.length]
  const rowSeed = hashString(`${catalogSeed}:${rowIndex}:${def.title}`)
  const rng = new Rng(rowSeed)
  const shows: Show[] = []
  const used = new Set<string>()
  let attempts = 0
  while (shows.length < def.count && attempts < def.count * 4) {
    attempts++
    const forced = def.genres.length ? rng.pick(def.genres) : undefined
    const showSeed = hashString(`${rowSeed}:${shows.length}:${attempts}`)
    const show = generateShow(showSeed, forced)
    if (used.has(show.title)) continue
    used.add(show.title)
    shows.push(show)
  }
  return { id: `row-${rowIndex}`, title: def.title, shows }
}

export function totalRowCount(): number {
  return ROW_DEFS.length
}

// "More Like This" — fresh shows sharing the source's primary genre.
export function generateSimilar(source: Show, count = 8): Show[] {
  const out: Show[] = []
  const used = new Set<string>([source.title])
  let i = 0
  while (out.length < count && i < count * 5) {
    const s = generateShow(hashString(`sim:${source.seed}:${i++}`), source.genre)
    if (used.has(s.title)) continue
    used.add(s.title)
    out.push(s)
  }
  return out
}

// Search generates results themed to the query so it always "finds" something —
// the joke being the service is infinite but empty.
export function search(query: string, count = 18): Show[] {
  const q = query.trim().toLowerCase()
  if (!q) return []
  const rng = new Rng(hashString(`search:${q}`))
  // Bias genres if the query hints at one.
  const hinted = GENRES.filter((g) =>
    g.name.toLowerCase().includes(q) ||
    g.tags.some((t) => t.toLowerCase().includes(q)) ||
    q.includes(g.name.toLowerCase().split(' ')[0]),
  )
  const out: Show[] = []
  const used = new Set<string>()
  let i = 0
  while (out.length < count && i < count * 5) {
    const forced = hinted.length && rng.chance(0.7) ? rng.pick(hinted).name : undefined
    const s = generateShow(hashString(`search:${q}:${i++}`), forced)
    if (used.has(s.title)) continue
    used.add(s.title)
    out.push(s)
  }
  return out
}
