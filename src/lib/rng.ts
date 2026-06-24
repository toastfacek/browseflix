// Deterministic, seedable RNG so any given seed reproduces the same catalog.
// This is what makes a "share this seed" feature possible and keeps a show's
// details stable between renders without persisting anything.

export function hashString(str: string): number {
  let h = 2166136261 >>> 0
  for (let i = 0; i < str.length; i++) {
    h ^= str.charCodeAt(i)
    h = Math.imul(h, 16777619)
  }
  return h >>> 0
}

// mulberry32 — small, fast, good-enough PRNG.
export function mulberry32(seed: number) {
  let a = seed >>> 0
  return function (): number {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export class Rng {
  private next: () => number
  constructor(seed: number) {
    this.next = mulberry32(seed)
  }
  float(): number {
    return this.next()
  }
  int(min: number, max: number): number {
    return Math.floor(this.next() * (max - min + 1)) + min
  }
  chance(p: number): boolean {
    return this.next() < p
  }
  pick<T>(arr: readonly T[]): T {
    return arr[Math.floor(this.next() * arr.length)]
  }
  // Pick `count` distinct items (or as many as available).
  sample<T>(arr: readonly T[], count: number): T[] {
    const pool = [...arr]
    const out: T[] = []
    const n = Math.min(count, pool.length)
    for (let i = 0; i < n; i++) {
      const idx = Math.floor(this.next() * pool.length)
      out.push(pool.splice(idx, 1)[0])
    }
    return out
  }
  shuffle<T>(arr: T[]): T[] {
    const a = [...arr]
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(this.next() * (i + 1))
      ;[a[i], a[j]] = [a[j], a[i]]
    }
    return a
  }
}
