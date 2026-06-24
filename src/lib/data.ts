// Word banks and genre flavor used by the generator. The goal is "plausible
// Netflix catalog" — titles and loglines that feel real enough to scroll past
// without questioning, even though none of these shows exist.

export interface Genre {
  name: string
  hue: number // base hue for poster art
  // Title-building vocab
  nouns: string[]
  adjectives: string[]
  // Logline vocab
  protagonists: string[]
  inciting: string[]
  complications: string[]
  // Single-word evocative titles, genre-flavored
  monoTitles: string[]
  tags: string[]
}

export const PLACES = [
  'Ashgrove', 'Pinecrest', 'Vermillion Falls', 'Black Harbor', 'Saltmarsh',
  'Crowley', 'Hollow Creek', 'Northgate', 'Drury', 'Camber', 'Wolf Pine',
  'Ostend', 'Granite Bay', 'Mercy', 'Cold Spring', 'Bishop', 'Halloway',
  'Cardinal', 'Thornwood', 'Briarcliff', 'Dunmore', 'Estabrook', 'Selby',
  'Coral Heights', 'Verona Park', 'Kestrel', 'Marrow', 'Pembrook', 'Vance',
]

export const FIRST_NAMES = [
  'Mara', 'Elias', 'Priya', 'Diego', 'Naomi', 'Theo', 'Imani', 'Soren',
  'Lena', 'Caleb', 'Yuki', 'Ravi', 'Cassian', 'Dahlia', 'Marcus', 'Esme',
  'Jonah', 'Anika', 'Felix', 'Rosa', 'Damien', 'Cleo', 'Tobias', 'Iris',
  'Magnus', 'June', 'Amara', 'Wendell', 'Sloane', 'Bastian', 'Noor', 'Reyes',
  'Ottoline', 'Hugo', 'Saoirse', 'Kwame', 'Mei', 'Lucian', 'Tamsin', 'Idris',
]

export const LAST_NAMES = [
  'Vance', 'Okonkwo', 'Sorrentino', 'Halloran', 'Petrov', 'Castellanos',
  'Mbeki', 'Frost', 'Nakamura', 'Delacroix', 'Brandt', 'Oyelaran', 'Quill',
  'Marsh', 'Abara', 'Voss', 'Calloway', 'Reyes', 'Sterling', 'Aldous',
  'Whitlock', 'Ferreira', 'Bauer', 'Sokolov', 'Mercer', 'Ng', 'Dubois',
  'Hawthorne', 'Okafor', 'Lindqvist', 'Ramaswamy', 'Beaumont', 'Cross',
]

// Tags applied across all genres (mixed in with genre-specific ones).
export const COMMON_TAGS = [
  'Bingeworthy', 'Critically Acclaimed', 'Emotional', 'Cerebral', 'Slow Burn',
  'Visually Striking', 'Award-Winning', 'Dark', 'Offbeat', 'Suspenseful',
  'Character-Driven', 'Twist Ending', 'Underrated',
]

export const MATURITY = ['TV-PG', 'TV-14', 'TV-MA', 'PG-13', 'R']

export const GENRES: Genre[] = [
  {
    name: 'Crime Drama',
    hue: 8,
    nouns: ['Reckoning', 'Undertow', 'Verdict', 'Confession', 'Debt', 'Vigil', 'Ledger', 'Witness', 'Cartel', 'Precinct', 'Alibi', 'Manhunt'],
    adjectives: ['Cold', 'Crooked', 'Silent', 'Broken', 'Buried', 'Guilty', 'Dirty'],
    protagonists: ['a disgraced detective', 'a small-town prosecutor', 'a retired hitman', 'a rookie cop', 'a defense attorney', 'a forensic accountant', 'a former informant'],
    inciting: ['a body surfaces in', 'a cold case reopens in', 'a fortune goes missing from', 'a witness vanishes from', 'a kingpin is released back into'],
    complications: ['everyone they trust is lying', 'the evidence points home', 'the law is the enemy', 'the clock runs out', 'no one is who they claim'],
    monoTitles: ['Hollowpoint', 'Graft', 'Smolder', 'Kingmaker', 'Underbelly', 'Racket', 'Lockup'],
    tags: ['Gritty', 'Tense', 'Procedural'],
  },
  {
    name: 'Sci-Fi',
    hue: 205,
    nouns: ['Protocol', 'Horizon', 'Signal', 'Drift', 'Threshold', 'Singularity', 'Orbit', 'Vector', 'Anomaly', 'Continuum', 'Relay', 'Eclipse'],
    adjectives: ['Quantum', 'Hollow', 'Distant', 'Synthetic', 'Pale', 'Infinite', 'Last'],
    protagonists: ['a memory engineer', 'a deep-space salvager', 'a rogue AI ethicist', 'the last colonist', 'a temporal cartographer', 'a clone with no original'],
    inciting: ['a signal arrives from', 'the simulation glitches inside', 'a wormhole opens above', 'the colony loses contact with', 'time begins folding over'],
    complications: ['reality is negotiable', 'the future already happened', 'the machine is dreaming', 'no one remembers Earth', 'the countdown cannot stop'],
    monoTitles: ['Vellum', 'Aperture', 'Substrate', 'Halcyon', 'Iridium', 'Nullspace', 'Tessellate'],
    tags: ['Mind-Bending', 'Dystopian', 'Visually Striking'],
  },
  {
    name: 'Thriller',
    hue: 280,
    nouns: ['Hostage', 'Countdown', 'Pursuit', 'Fracture', 'Snare', 'Asset', 'Sleeper', 'Breach', 'Cipher', 'Fallout', 'Tripwire'],
    adjectives: ['Deadly', 'Final', 'Unseen', 'Razor', 'Quiet', 'Hidden', 'Burning'],
    protagonists: ['a burned-out spy', 'an investigative reporter', 'a witness in protection', 'an off-grid hacker', 'a private security expert', 'a translator who knew too much'],
    inciting: ['a conspiracy unravels in', 'a stranger leaves a warning in', 'a flight goes dark over', 'a whistleblower disappears in', 'a single phone call changes'],
    complications: ['trust is a liability', 'the deadline is tonight', 'they are already being watched', 'the truth is fatal', 'there is no backup coming'],
    monoTitles: ['Tripwire', 'Blindspot', 'Deadbolt', 'Crosswind', 'Redline', 'Nightshade', 'Misfire'],
    tags: ['Edge-of-Seat', 'Twist Ending', 'Pulse-Pounding'],
  },
  {
    name: 'Comedy',
    hue: 42,
    nouns: ['Roommates', 'Brunch', 'Group Chat', 'Sublet', 'Reunion', 'Open House', 'Side Hustle', 'Book Club', 'Wedding', 'Cul-de-Sac'],
    adjectives: ['Awkward', 'Messy', 'Petty', 'Chaotic', 'Tiny', 'Loud', 'Unhinged'],
    protagonists: ['four broke roommates', 'a failing wedding planner', 'a small-town podcaster', 'two rival food trucks', 'a family of overachievers', 'a reluctant influencer'],
    inciting: ['everything falls apart at', 'a viral disaster strikes', 'an ex moves in next door to', 'a inheritance comes with strings in', 'a group chat goes nuclear over'],
    complications: ['nobody is an adult', 'the stakes are deeply low', 'feelings are involved now', 'it gets worse before brunch', 'the lie keeps growing'],
    monoTitles: ['Overdue', 'Plus-One', 'Househusbands', 'Layovers', 'Side Quest', 'Neighbors', 'Caterwaul'],
    tags: ['Witty', 'Feel-Good', 'Heartfelt', 'Cringe'],
  },
  {
    name: 'Fantasy',
    hue: 265,
    nouns: ['Throne', 'Covenant', 'Bloodline', 'Hollow', 'Veil', 'Ember', 'Oath', 'Crown', 'Tide', 'Wilds', 'Hex', 'Reliquary'],
    adjectives: ['Gilded', 'Forgotten', 'Crimson', 'Wandering', 'Hollow', 'Ninth', 'Iron'],
    protagonists: ['a reluctant heir', 'a hedge witch', 'a disgraced knight', 'a thief with a prophecy', 'the last of a bloodline', 'a god in exile'],
    inciting: ['an ancient pact breaks across', 'a dead king returns to', 'magic drains out of', 'a comet falls on', 'the borders blur between worlds in'],
    complications: ['the prophecy was wrong', 'power demands a price', 'the crown is cursed', 'old gods are waking', 'loyalty cuts both ways'],
    monoTitles: ['Wyrmwood', 'Saltbound', 'Greythorn', 'Emberfall', 'Ashkeeper', 'Hollowmere', 'Ravenmark'],
    tags: ['Epic', 'Lush', 'Mythic'],
  },
  {
    name: 'Romance',
    hue: 335,
    nouns: ['Letters', 'Summer', 'Vineyard', 'Encore', 'Tideline', 'Detour', 'Almost', 'Afterglow', 'Slow Dance', 'Last Call'],
    adjectives: ['Gentle', 'Golden', 'Second', 'Sweet', 'Stolen', 'Late', 'Endless'],
    protagonists: ['two rival bakers', 'a heartbroken architect', 'a touring cellist', 'a cynical wedding singer', 'a long-lost pen pal', 'a city planner on sabbatical'],
    inciting: ['fate keeps colliding in', 'an old love reappears in', 'a chance booking strands two strangers in', 'a bet about love goes sideways in', 'one perfect summer begins in'],
    complications: ['timing is everything', 'they want different lives', 'the past is not done', 'distance is the enemy', 'someone has to stay'],
    monoTitles: ['Afterglow', 'Honeymoon', 'Slowburn', 'Mixtape', 'Lovelock', 'Margate', 'Seabright'],
    tags: ['Swoony', 'Heartfelt', 'Feel-Good', 'Cozy'],
  },
  {
    name: 'Horror',
    hue: 0,
    nouns: ['Dwelling', 'Harvest', 'Hush', 'Rot', 'Hollow', 'Threshold', 'Brood', 'Wake', 'Marrow', 'Lullaby', 'Husk'],
    adjectives: ['Pale', 'Hungry', 'Quiet', 'Crawling', 'Buried', 'Wrong', 'Hollow'],
    protagonists: ['a grieving family', 'a true-crime podcaster', 'a night-shift nurse', 'a pair of estate cleaners', 'a folklore researcher', 'the new tenants'],
    inciting: ['something old wakes beneath', 'the neighbors stop aging in', 'a ritual goes unfinished in', 'the woods start moving toward', 'a child returns wrong to'],
    complications: ['the house keeps them', 'it wears familiar faces', 'no one believes them', 'the dark is patient', 'leaving was never an option'],
    monoTitles: ['Gristle', 'Nightcrawl', 'Hushland', 'Maggot', 'Pallor', 'Deadfall', 'Sallow'],
    tags: ['Terrifying', 'Atmospheric', 'Slow Burn', 'Unsettling'],
  },
  {
    name: 'Documentary',
    hue: 30,
    nouns: ['Empire', 'Scandal', 'Heist', 'Cult', 'Collapse', 'Fortune', 'Reckoning', 'Machine', 'Con', 'Dynasty', 'Frenzy'],
    adjectives: ['American', 'Untold', 'Last', 'Hidden', 'Forgotten', 'Final', 'Secret'],
    protagonists: ['the founder everyone believed', 'a whistleblower who vanished', 'the investigators who never quit', 'a town that kept a secret', 'the family at the center of it'],
    inciting: ['it all began with', 'no one questioned', 'the money flowed through', 'the cameras kept rolling on', 'the cracks first showed in'],
    complications: ['the truth was buried', 'everyone profited', 'the system looked away', 'the victims were never counted', 'it could happen again'],
    monoTitles: ['Overdrawn', 'Whitewash', 'Goldrush', 'Doomsayers', 'Markup', 'Snake Oil', 'Pyramid'],
    tags: ['Eye-Opening', 'Investigative', 'Disturbing', 'Gripping'],
  },
  {
    name: 'Action',
    hue: 22,
    nouns: ['Strike', 'Vendetta', 'Override', 'Convoy', 'Rampart', 'Payload', 'Last Stand', 'Extraction', 'Warpath', 'Crossfire'],
    adjectives: ['Iron', 'Final', 'Rogue', 'Lethal', 'Hard', 'Last', 'Burning'],
    protagonists: ['a retired operative', 'a getaway driver', 'a disavowed marine', 'a bodyguard with a past', 'a courier carrying everything'],
    inciting: ['a job goes wrong in', 'a debt comes due in', 'an ambush splits a convoy in', 'a city goes dark across', 'a betrayal detonates in'],
    complications: ['there is no backup', 'one last job becomes many', 'the target is family', 'the city is the battlefield', 'survival is the only plan'],
    monoTitles: ['Hardline', 'Blacktop', 'Ironclad', 'Knockdown', 'Overkill', 'Ricochet', 'Scorched'],
    tags: ['High-Octane', 'Explosive', 'Relentless'],
  },
  {
    name: 'Teen Drama',
    hue: 320,
    nouns: ['Seniors', 'Bonfire', 'Varsity', 'Class Of', 'Homecoming', 'Lakehouse', 'Curfew', 'Detention', 'Prom', 'After Hours'],
    adjectives: ['Reckless', 'Golden', 'Wild', 'Secret', 'Last', 'Sweet', 'Burning'],
    protagonists: ['a tight friend group', 'the new kid in town', 'two estranged twins', 'a scholarship outsider', 'the perfect family next door'],
    inciting: ['a secret surfaces senior year in', 'one party changes everything in', 'a newcomer upends the social order of', 'a tragedy binds a friend group in', 'a viral rumor ignites'],
    complications: ['everyone is hiding something', 'first love is a weapon', 'the parents are worse', 'one night defines them', 'growing up is the real horror'],
    monoTitles: ['Riptide', 'Goldenrod', 'Crushproof', 'Sophomore', 'Wildflower', 'Backseat', 'Homeroom'],
    tags: ['Addictive', 'Soapy', 'Emotional', 'Stylish'],
  },
]

export function genreByName(name: string): Genre {
  return GENRES.find((g) => g.name === name) ?? GENRES[0]
}

// Row definitions. `genres` empty means "mixed / any".
export interface RowDef {
  title: string
  genres: string[]
  count: number
}

export const ROW_DEFS: RowDef[] = [
  { title: 'Trending Now', genres: [], count: 16 },
  { title: 'Critically Acclaimed TV Dramas', genres: ['Crime Drama', 'Teen Drama'], count: 14 },
  { title: 'Sci-Fi & Fantasy', genres: ['Sci-Fi', 'Fantasy'], count: 14 },
  { title: 'True Crime & Documentaries', genres: ['Documentary', 'Crime Drama'], count: 14 },
  { title: 'Comedies to Binge', genres: ['Comedy'], count: 14 },
  { title: 'Mind-Bending Thrillers', genres: ['Thriller', 'Sci-Fi'], count: 14 },
  { title: 'Watch in One Sitting: Horror', genres: ['Horror'], count: 14 },
  { title: 'Swoonworthy Romance', genres: ['Romance'], count: 14 },
  { title: 'Adrenaline Rush', genres: ['Action', 'Thriller'], count: 14 },
  { title: 'Teen Dramas Trending in Your Area', genres: ['Teen Drama', 'Romance'], count: 14 },
  { title: 'Award-Worthy Films', genres: [], count: 14 },
  { title: 'New on BrowseFlix This Week', genres: [], count: 16 },
  { title: 'Hidden Gems You Might Have Missed', genres: [], count: 14 },
]
