export type Kind = 'series' | 'film'

export interface Episode {
  number: number
  title: string
  synopsis: string
  runtime: number // minutes
}

export interface Season {
  number: number
  episodes: Episode[]
}

export interface Show {
  id: string
  seed: number
  title: string
  kind: Kind
  genre: string
  genres: string[]
  tagline: string
  description: string
  year: number
  maturity: string
  matchPct: number
  ratingStars: number // 0-5, one decimal
  tags: string[]
  creator: string
  cast: string[]
  seasons: Season[]
  filmRuntime: number // minutes, for films
  hue: number // primary hue for poster art
  hue2: number // secondary hue
  badge: string | null // e.g. "New Episodes", "Top 10"
}

export interface Row {
  id: string
  title: string
  shows: Show[]
}
