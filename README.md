# BrowseFlix 🍿

**An infinite streaming service that streams nothing.**

BrowseFlix is the experience of browsing Netflix without the burden of anything
to watch. It's all thumbnails, descriptions, match percentages, fake cast lists,
and episode guides for shows that don't exist and never will. Scroll forever
through plausible-but-imaginary prestige dramas, mind-bending sci-fi, true-crime
docs, and soapy teen romances. Hit **Play** and discover the punchline: there is
no TV. There was only ever the idea of one.

Inspired by [this tweet](https://x.com/thestalwart/status/2069773012157485339) —
the joy of discovery, minus the obligation of viewing.

## What it does

- **Netflix-style browsing UI** — billboard hero, genre rows with horizontal
  scroll, hover-to-preview cards, and a full detail modal.
- **Procedurally generated catalog** — every show (title, tagline, description,
  cast, creator, seasons, episode titles + synopses, match %, maturity rating,
  tags) is generated on the fly from a seeded RNG. No two browses are alike.
- **Generated poster art** — every "thumbnail" is rendered from CSS gradients and
  typography keyed to the show's genre and seed. Nothing is fetched, so nothing
  ever breaks or 404s, and the catalog can be truly infinite.
- **Infinite scroll** — keep scrolling and more genre rows keep generating.
- **Search** — type any vibe ("horror", "heist", "cozy") and it conjures a grid
  of plausible matches themed to your query. It always finds something.
- **Shuffle** — reshuffle the entire catalog into a fresh nothing with one click.
- **The Play gag** — hitting Play buffers, then gently admits the truth.

## Tech

Vite + React + TypeScript. No backend, no API keys, no external assets — the
entire catalog lives in a deterministic generator (`src/lib/`).

## Run it

```bash
npm install
npm run dev      # start the dev server
npm run build    # type-check + production build
npm run preview  # preview the production build
```

## How it's built

| Path | Role |
| --- | --- |
| `src/lib/rng.ts` | Seeded `mulberry32` PRNG + string hashing for determinism |
| `src/lib/data.ts` | Genre flavor: word banks, place/name lists, row definitions |
| `src/lib/generator.ts` | Builds shows, rows, "more like this", and search results |
| `src/components/Poster.tsx` | Renders gradient poster art from a show's seed |
| `src/components/*` | Navbar, Billboard, Row, Card, DetailModal, PlayGag, SearchResults |
| `src/App.tsx` | Catalog state, infinite scroll, modal + player orchestration |

Because generation is seeded, each catalog has a stable id (shown in the footer),
and every show's details stay consistent as you open and close it.

---

*Every title is fictional. Any resemblance to real shows is the whole joke.*
