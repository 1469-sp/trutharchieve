// -----------------------------------------------------------------------------
// Truth Archive data layer
// -----------------------------------------------------------------------------
// This module is intentionally shaped like a relational schema. Each exported
// type maps to a future Postgres table, and the query helpers at the bottom
// mirror the API we'd expose once Neon is connected. Swapping the in-memory
// arrays for SQL queries later is a drop-in change.
// -----------------------------------------------------------------------------

export type ClaimType = "fact" | "claim" | "opinion" | "disputed" | "debunked"

export type SourceReliability = "primary" | "corroborated" | "single" | "anonymous" | "unverified"

export type Verdict =
  | "documented"
  | "plausible"
  | "inconclusive"
  | "unsupported"
  | "myth"

export interface Source {
  id: string
  title: string
  publisher: string
  year: number
  type: "document" | "interview" | "academic" | "press" | "archive" | "patent" | "foia"
  reliability: SourceReliability
  url?: string
  note?: string
}

export interface Claim {
  id: string
  text: string
  type: ClaimType
  confidence: number // 0-100
  sourceIds: string[]
}

export interface TimelineEvent {
  id: string
  date: string // ISO or year
  label: string
  detail: string
  sourceIds: string[]
}

export interface GraphNode {
  id: string
  label: string
  kind: "topic" | "person" | "org" | "place" | "concept"
}

export interface GraphEdge {
  from: string
  to: string
  relation: string
}

export interface Revision {
  id: string
  version: number
  date: string
  editor: string
  summary: string
}

export interface Investigation {
  slug: string
  title: string
  subtitle: string
  category: string
  era: string
  verdict: Verdict
  obscurity: number // 1-100, how little-known
  evidenceScore: number // 0-100 aggregate
  summary: string
  background: string
  coverColor: string
  tags: string[]
  claims: Claim[]
  sources: Source[]
  timeline: TimelineEvent[]
  graph: { nodes: GraphNode[]; edges: GraphEdge[] }
  revisions: Revision[]
  contributors: number
  lastUpdated: string
}

// -----------------------------------------------------------------------------
// Seed dataset — curated obscure controversies & internet rabbit holes
// -----------------------------------------------------------------------------

export const investigations: Investigation[] = [
  {
    slug: "dicyanin-glasses",
    title: "Dicyanin Glasses",
    subtitle: "The dye that supposedly let you see the human aura",
    category: "Fringe Science",
    era: "1908–1940s",
    verdict: "myth",
    obscurity: 91,
    evidenceScore: 18,
    summary:
      "A blue synthetic dye, dicyanin, was promoted in the early 20th century as letting wearers perceive a 'human aura' or etheric body. The claims trace almost entirely to one physician and never survived controlled testing.",
    background:
      "Dicyanin (a cyanine-family dye) was real and used as a photographic sensitizer. The leap from chemistry to clairvoyance came from Dr. Walter John Kilner at St. Thomas' Hospital in London, who published 'The Human Atmosphere' in 1911 describing screens of dicyanin solution through which he claimed to observe a luminous envelope around the body.",
    coverColor: "oklch(0.55 0.13 250)",
    tags: ["aura", "kilner-screen", "cyanine-dye", "occult-revival", "edwardian"],
    contributors: 7,
    lastUpdated: "2025-11-02",
    claims: [
      {
        id: "c1",
        text: "Dicyanin is a genuine cyanine-class dye used historically as a photographic sensitizer.",
        type: "fact",
        confidence: 97,
        sourceIds: ["s2", "s4"],
      },
      {
        id: "c2",
        text: "Walter Kilner published clinical claims that dicyanin screens revealed a human aura.",
        type: "fact",
        confidence: 93,
        sourceIds: ["s1"],
      },
      {
        id: "c3",
        text: "The 'aura' seen through the screens was a perceptual after-image effect, not an external field.",
        type: "claim",
        confidence: 64,
        sourceIds: ["s3"],
      },
      {
        id: "c4",
        text: "Wearing dicyanin glasses grants permanent clairvoyant sight of etheric bodies.",
        type: "debunked",
        confidence: 8,
        sourceIds: ["s5"],
      },
    ],
    sources: [
      { id: "s1", title: "The Human Atmosphere", publisher: "Walter J. Kilner", year: 1911, type: "academic", reliability: "primary", note: "Original source of the aura claim." },
      { id: "s2", title: "Cyanine Dyes and Photographic Sensitization", publisher: "Journal of Chemical Education", year: 1955, type: "academic", reliability: "corroborated" },
      { id: "s3", title: "Perceptual after-images and the 'aura' literature", publisher: "Skeptical Inquirer", year: 1989, type: "press", reliability: "single" },
      { id: "s4", title: "Historical dye catalogues (Meister Lucius & Brüning)", publisher: "Industrial archive", year: 1908, type: "archive", reliability: "primary" },
      { id: "s5", title: "Mail-order 'aura goggles' advertisements", publisher: "Occult periodicals", year: 1930, type: "archive", reliability: "unverified" },
    ],
    timeline: [
      { id: "t1", date: "1908", label: "Dicyanin synthesized", detail: "The dye is in industrial use as a photographic sensitizer.", sourceIds: ["s4"] },
      { id: "t2", date: "1911", label: "'The Human Atmosphere' published", detail: "Kilner formalizes the aura-screen method.", sourceIds: ["s1"] },
      { id: "t3", date: "1920s", label: "Theosophical adoption", detail: "Occult revival movements popularize 'aura goggles'.", sourceIds: ["s5"] },
      { id: "t4", date: "1989", label: "Skeptical re-analysis", detail: "Effect attributed to retinal after-images.", sourceIds: ["s3"] },
    ],
    graph: {
      nodes: [
        { id: "n1", label: "Dicyanin", kind: "topic" },
        { id: "n2", label: "Walter Kilner", kind: "person" },
        { id: "n3", label: "St. Thomas' Hospital", kind: "org" },
        { id: "n4", label: "Human Aura", kind: "concept" },
        { id: "n5", label: "Theosophy", kind: "concept" },
      ],
      edges: [
        { from: "n2", to: "n1", relation: "studied" },
        { from: "n2", to: "n3", relation: "worked at" },
        { from: "n1", to: "n4", relation: "claimed to reveal" },
        { from: "n4", to: "n5", relation: "adopted by" },
      ],
    },
    revisions: [
      { id: "r1", version: 3, date: "2025-11-02", editor: "archivist_04", summary: "Added 1908 dye catalogue source; downgraded clairvoyance claim." },
      { id: "r2", version: 2, date: "2025-09-18", editor: "m.reyes", summary: "Linked Skeptical Inquirer after-image analysis." },
      { id: "r3", version: 1, date: "2025-07-01", editor: "system", summary: "Initial dossier created." },
    ],
  },
  {
    slug: "area-51-groom-lake",
    title: "Area 51 / Groom Lake",
    subtitle: "From denied airspace to declassified test site",
    category: "Government Secrecy",
    era: "1955–present",
    verdict: "documented",
    obscurity: 38,
    evidenceScore: 86,
    summary:
      "A real, long-denied U.S. Air Force facility at Groom Lake, Nevada. Declassified CIA documents confirm it as a flight-test site for the U-2, A-12 OXCART and stealth programs — distinct from the extraterrestrial folklore attached to it.",
    background:
      "The base was established in 1955 to flight-test the Lockheed U-2. Its existence was officially unacknowledged for decades. A 1992 FOIA effort and later CIA declassifications in 2013 confirmed operations, while the alien narrative largely stems from 1989 claims by Bob Lazar.",
    coverColor: "oklch(0.6 0.13 145)",
    tags: ["foia", "u-2", "oxcart", "bob-lazar", "cold-war", "declassified"],
    contributors: 23,
    lastUpdated: "2025-10-28",
    claims: [
      { id: "c1", text: "Groom Lake is a real USAF flight-test facility.", type: "fact", confidence: 99, sourceIds: ["s1", "s2"] },
      { id: "c2", text: "The site tested the U-2 and A-12 OXCART reconnaissance aircraft.", type: "fact", confidence: 96, sourceIds: ["s1"] },
      { id: "c3", text: "The U.S. government denied the base's existence for decades.", type: "fact", confidence: 94, sourceIds: ["s2"] },
      { id: "c4", text: "Recovered extraterrestrial craft are reverse-engineered at the site.", type: "disputed", confidence: 11, sourceIds: ["s4"] },
      { id: "c5", text: "Bob Lazar worked on alien propulsion at 'S-4' near Area 51.", type: "claim", confidence: 22, sourceIds: ["s4"] },
    ],
    sources: [
      { id: "s1", title: "The Central Intelligence Agency and Overhead Reconnaissance: The U-2 and OXCART Programs", publisher: "CIA (declassified 2013)", year: 2013, type: "foia", reliability: "primary" },
      { id: "s2", title: "Groom Lake environmental lawsuit filings", publisher: "U.S. District Court", year: 1994, type: "document", reliability: "primary" },
      { id: "s3", title: "Annie Jacobsen, 'Area 51: An Uncensored History'", publisher: "Little, Brown", year: 2011, type: "press", reliability: "corroborated" },
      { id: "s4", title: "Bob Lazar television interviews", publisher: "KLAS-TV", year: 1989, type: "interview", reliability: "single" },
    ],
    timeline: [
      { id: "t1", date: "1955", label: "Base established", detail: "Site selected for U-2 flight testing.", sourceIds: ["s1"] },
      { id: "t2", date: "1989", label: "Lazar claims surface", detail: "Bob Lazar describes alien craft on local TV.", sourceIds: ["s4"] },
      { id: "t3", date: "1994", label: "Environmental lawsuit", detail: "Workers sue over hazardous burn pits, forcing partial acknowledgement.", sourceIds: ["s2"] },
      { id: "t4", date: "2013", label: "CIA declassification", detail: "Documents formally confirm the base and its programs.", sourceIds: ["s1"] },
    ],
    graph: {
      nodes: [
        { id: "n1", label: "Groom Lake", kind: "place" },
        { id: "n2", label: "CIA", kind: "org" },
        { id: "n3", label: "Lockheed U-2", kind: "concept" },
        { id: "n4", label: "Bob Lazar", kind: "person" },
        { id: "n5", label: "OXCART", kind: "concept" },
      ],
      edges: [
        { from: "n2", to: "n1", relation: "operated" },
        { from: "n1", to: "n3", relation: "tested" },
        { from: "n1", to: "n5", relation: "tested" },
        { from: "n4", to: "n1", relation: "alleged work near" },
      ],
    },
    revisions: [
      { id: "r1", version: 5, date: "2025-10-28", editor: "archivist_01", summary: "Integrated 2013 CIA declassification primary source." },
      { id: "r2", version: 4, date: "2025-08-12", editor: "j.okoro", summary: "Separated documented programs from Lazar claims." },
      { id: "r3", version: 1, date: "2025-05-20", editor: "system", summary: "Initial dossier created." },
    ],
  },
  {
    slug: "havana-syndrome",
    title: "Havana Syndrome",
    subtitle: "Anomalous health incidents among diplomats",
    category: "Unexplained",
    era: "2016–present",
    verdict: "inconclusive",
    obscurity: 44,
    evidenceScore: 52,
    summary:
      "Beginning in 2016, U.S. and Canadian personnel in Havana reported sudden sensory and cognitive symptoms. The cause remains officially undetermined; hypotheses range from directed energy to recordable but mundane explanations.",
    background:
      "Reports spread to other embassies worldwide. A 2020 National Academies report considered directed radiofrequency energy 'plausible', while a 2023 U.S. intelligence assessment found it 'very unlikely' a foreign adversary was responsible.",
    coverColor: "oklch(0.6 0.13 25)",
    tags: ["anomalous-health", "directed-energy", "intelligence", "ncl", "diplomats"],
    contributors: 15,
    lastUpdated: "2025-11-10",
    claims: [
      { id: "c1", text: "Personnel reported genuine, documented symptoms.", type: "fact", confidence: 90, sourceIds: ["s1"] },
      { id: "c2", text: "A 2020 NAS report called pulsed RF energy a plausible mechanism.", type: "fact", confidence: 88, sourceIds: ["s2"] },
      { id: "c3", text: "A 2023 ODNI assessment found foreign-adversary involvement 'very unlikely'.", type: "fact", confidence: 85, sourceIds: ["s3"] },
      { id: "c4", text: "The incidents were caused by a deliberate directed-energy weapon.", type: "disputed", confidence: 33, sourceIds: ["s2", "s3"] },
    ],
    sources: [
      { id: "s1", title: "JAMA: Neurological manifestations among US government personnel", publisher: "JAMA", year: 2018, type: "academic", reliability: "corroborated" },
      { id: "s2", title: "An Assessment of Illness in U.S. Government Employees and Their Families at Overseas Embassies", publisher: "National Academies of Sciences", year: 2020, type: "academic", reliability: "primary" },
      { id: "s3", title: "ODNI assessment of Anomalous Health Incidents", publisher: "Office of the DNI", year: 2023, type: "document", reliability: "primary" },
    ],
    timeline: [
      { id: "t1", date: "2016", label: "First Havana reports", detail: "Diplomats report acute symptoms.", sourceIds: ["s1"] },
      { id: "t2", date: "2020", label: "NAS report", detail: "Pulsed RF energy deemed plausible.", sourceIds: ["s2"] },
      { id: "t3", date: "2023", label: "ODNI assessment", detail: "Adversary involvement judged 'very unlikely'.", sourceIds: ["s3"] },
    ],
    graph: {
      nodes: [
        { id: "n1", label: "Havana Syndrome", kind: "topic" },
        { id: "n2", label: "U.S. State Dept.", kind: "org" },
        { id: "n3", label: "Directed Energy", kind: "concept" },
        { id: "n4", label: "National Academies", kind: "org" },
      ],
      edges: [
        { from: "n2", to: "n1", relation: "reported" },
        { from: "n1", to: "n3", relation: "hypothesized cause" },
        { from: "n4", to: "n3", relation: "assessed plausible" },
      ],
    },
    revisions: [
      { id: "r1", version: 4, date: "2025-11-10", editor: "archivist_02", summary: "Added 2023 ODNI assessment; reweighted directed-energy claim." },
      { id: "r2", version: 2, date: "2025-06-30", editor: "system", summary: "Initial dossier created." },
    ],
  },
  {
    slug: "the-montauk-project",
    title: "The Montauk Project",
    subtitle: "Alleged secret experiments at Camp Hero",
    category: "Conspiracy Lore",
    era: "1980s–1990s",
    verdict: "unsupported",
    obscurity: 72,
    evidenceScore: 14,
    summary:
      "A body of claims alleging time-travel and mind-control experiments at the decommissioned Montauk Air Force Station. The narrative originates almost entirely from a single book series with no corroborating documentation.",
    background:
      "Camp Hero / Montauk AFS is a real, decommissioned radar station with a distinctive AN/FPS-35 antenna. The 'Montauk Project' claims were popularized by Preston Nichols and Peter Moon beginning in 1992 and later influenced fiction such as 'Stranger Things'.",
    coverColor: "oklch(0.55 0.1 300)",
    tags: ["camp-hero", "an-fps-35", "preston-nichols", "philadelphia-experiment", "pop-culture"],
    contributors: 9,
    lastUpdated: "2025-09-05",
    claims: [
      { id: "c1", text: "Montauk AFS / Camp Hero is a real decommissioned radar station.", type: "fact", confidence: 98, sourceIds: ["s1"] },
      { id: "c2", text: "Time-travel and teleportation experiments were conducted there.", type: "debunked", confidence: 6, sourceIds: ["s2"] },
      { id: "c3", text: "The claims trace to the Nichols/Moon book series with no documents.", type: "fact", confidence: 81, sourceIds: ["s2"] },
      { id: "c4", text: "The lore inspired later science-fiction media.", type: "fact", confidence: 87, sourceIds: ["s3"] },
    ],
    sources: [
      { id: "s1", title: "Camp Hero State Park / NY State Parks historical record", publisher: "NY State Parks", year: 2002, type: "archive", reliability: "primary" },
      { id: "s2", title: "'The Montauk Project: Experiments in Time'", publisher: "Preston Nichols & Peter Moon", year: 1992, type: "press", reliability: "single" },
      { id: "s3", title: "Coverage of Montauk lore in popular media", publisher: "Various press", year: 2016, type: "press", reliability: "corroborated" },
    ],
    timeline: [
      { id: "t1", date: "1957", label: "Radar station active", detail: "Camp Hero operates AN/FPS-35 radar.", sourceIds: ["s1"] },
      { id: "t2", date: "1992", label: "Book series published", detail: "Nichols & Moon introduce the 'project'.", sourceIds: ["s2"] },
      { id: "t3", date: "2016", label: "Pop-culture revival", detail: "Lore resurfaces via streaming fiction.", sourceIds: ["s3"] },
    ],
    graph: {
      nodes: [
        { id: "n1", label: "Montauk Project", kind: "topic" },
        { id: "n2", label: "Camp Hero", kind: "place" },
        { id: "n3", label: "Preston Nichols", kind: "person" },
        { id: "n4", label: "Philadelphia Experiment", kind: "concept" },
      ],
      edges: [
        { from: "n1", to: "n2", relation: "set at" },
        { from: "n3", to: "n1", relation: "authored" },
        { from: "n1", to: "n4", relation: "linked to" },
      ],
    },
    revisions: [
      { id: "r1", version: 2, date: "2025-09-05", editor: "archivist_03", summary: "Clarified real radar station vs. unsupported claims." },
      { id: "r2", version: 1, date: "2025-04-11", editor: "system", summary: "Initial dossier created." },
    ],
  },
  {
    slug: "the-dyatlov-pass-incident",
    title: "Dyatlov Pass Incident",
    subtitle: "Nine hikers, one unexplained night, 1959",
    category: "Unexplained",
    era: "1959",
    verdict: "plausible",
    obscurity: 49,
    evidenceScore: 61,
    summary:
      "Nine experienced Soviet hikers died under strange circumstances in the northern Urals. Decades of speculation were narrowed by a 2021 study modeling a delayed slab avalanche as the probable trigger.",
    background:
      "The group cut their way out of their tent at night and died of hypothermia and trauma. The 1959 Soviet inquiry cited a 'compelling natural force'. A 2021 paper in Communications Earth & Environment used avalanche and anatomical modeling to support a slab-avalanche hypothesis.",
    coverColor: "oklch(0.6 0.09 230)",
    tags: ["ural-mountains", "slab-avalanche", "soviet", "1959", "cold-case"],
    contributors: 18,
    lastUpdated: "2025-10-15",
    claims: [
      { id: "c1", text: "Nine hikers died near Kholat Syakhl in February 1959.", type: "fact", confidence: 99, sourceIds: ["s1"] },
      { id: "c2", text: "The original inquiry cited an unknown 'compelling natural force'.", type: "fact", confidence: 90, sourceIds: ["s1"] },
      { id: "c3", text: "A delayed slab avalanche is a physically plausible trigger.", type: "claim", confidence: 70, sourceIds: ["s2"] },
      { id: "c4", text: "The deaths were caused by a secret weapons test.", type: "disputed", confidence: 20, sourceIds: ["s3"] },
    ],
    sources: [
      { id: "s1", title: "1959 Soviet criminal investigation case file", publisher: "USSR Prosecutor's Office", year: 1959, type: "document", reliability: "primary" },
      { id: "s2", title: "Mechanisms of slab avalanche release (Dyatlov)", publisher: "Communications Earth & Environment", year: 2021, type: "academic", reliability: "corroborated" },
      { id: "s3", title: "Alternative-theory compilations", publisher: "Various", year: 2019, type: "press", reliability: "unverified" },
    ],
    timeline: [
      { id: "t1", date: "1959-02-01", label: "Night of the incident", detail: "Hikers cut out of the tent and flee downhill.", sourceIds: ["s1"] },
      { id: "t2", date: "1959-05", label: "Final bodies found", detail: "Investigation cites unknown natural force.", sourceIds: ["s1"] },
      { id: "t3", date: "2021", label: "Avalanche modeling", detail: "Study supports slab-avalanche hypothesis.", sourceIds: ["s2"] },
    ],
    graph: {
      nodes: [
        { id: "n1", label: "Dyatlov Pass", kind: "place" },
        { id: "n2", label: "Igor Dyatlov", kind: "person" },
        { id: "n3", label: "Slab Avalanche", kind: "concept" },
        { id: "n4", label: "Soviet Inquiry", kind: "org" },
      ],
      edges: [
        { from: "n2", to: "n1", relation: "led group to" },
        { from: "n1", to: "n3", relation: "possible cause" },
        { from: "n4", to: "n1", relation: "investigated" },
      ],
    },
    revisions: [
      { id: "r1", version: 3, date: "2025-10-15", editor: "archivist_02", summary: "Added 2021 avalanche modeling paper." },
      { id: "r2", version: 1, date: "2025-03-22", editor: "system", summary: "Initial dossier created." },
    ],
  },
  {
    slug: "operation-mockingbird",
    title: "Operation Mockingbird",
    subtitle: "CIA influence on media, sorting fact from legend",
    category: "Government Secrecy",
    era: "1950s–1970s",
    verdict: "plausible",
    obscurity: 58,
    evidenceScore: 57,
    summary:
      "An alleged CIA program to influence domestic and foreign media. The Church Committee documented real CIA relationships with journalists, but the specific codename and its most expansive claims remain poorly sourced.",
    background:
      "The 1975–76 Church Committee confirmed the CIA maintained relationships with journalists and media organizations. The popular 'Operation Mockingbird' framing blends documented findings with later embellishments by authors like Deborah Davis.",
    coverColor: "oklch(0.62 0.11 75)",
    tags: ["church-committee", "cia", "media", "cold-war", "propaganda"],
    contributors: 12,
    lastUpdated: "2025-08-30",
    claims: [
      { id: "c1", text: "The Church Committee documented CIA-journalist relationships.", type: "fact", confidence: 88, sourceIds: ["s1"] },
      { id: "c2", text: "A specific program literally codenamed 'Mockingbird' is well documented.", type: "disputed", confidence: 35, sourceIds: ["s2"] },
      { id: "c3", text: "The CIA secretly controlled all major U.S. newsrooms.", type: "debunked", confidence: 12, sourceIds: ["s1"] },
    ],
    sources: [
      { id: "s1", title: "Church Committee Final Report, Book I", publisher: "U.S. Senate", year: 1976, type: "document", reliability: "primary" },
      { id: "s2", title: "'Katharine the Great'", publisher: "Deborah Davis", year: 1979, type: "press", reliability: "single" },
    ],
    timeline: [
      { id: "t1", date: "1948", label: "Covert media efforts begin", detail: "Early CIA psychological operations.", sourceIds: ["s1"] },
      { id: "t2", date: "1976", label: "Church Committee report", detail: "Documents CIA-media ties.", sourceIds: ["s1"] },
      { id: "t3", date: "1979", label: "'Mockingbird' framing popularized", detail: "Codename enters public lexicon.", sourceIds: ["s2"] },
    ],
    graph: {
      nodes: [
        { id: "n1", label: "Operation Mockingbird", kind: "topic" },
        { id: "n2", label: "CIA", kind: "org" },
        { id: "n3", label: "Church Committee", kind: "org" },
        { id: "n4", label: "Frank Wisner", kind: "person" },
      ],
      edges: [
        { from: "n2", to: "n1", relation: "alleged operator" },
        { from: "n3", to: "n2", relation: "investigated" },
        { from: "n4", to: "n1", relation: "associated with" },
      ],
    },
    revisions: [
      { id: "r1", version: 2, date: "2025-08-30", editor: "archivist_01", summary: "Separated Church Committee findings from codename claims." },
      { id: "r2", version: 1, date: "2025-02-14", editor: "system", summary: "Initial dossier created." },
    ],
  },
]

// -----------------------------------------------------------------------------
// Catalog layer — lightweight index entries (future `topics` table)
// -----------------------------------------------------------------------------
// Full dossiers above are the deeply-researched records. The catalog below is
// the broad index: 50+ obscure topics & people that are searchable. Entries
// marked "stub" are indexed but not yet fully documented — opening one routes
// the reader to a "dossier pending" view rather than a dead end.
// -----------------------------------------------------------------------------

export interface CatalogEntry {
  slug: string
  title: string
  subtitle: string
  category: string
  era: string
  verdict: Verdict
  obscurity: number
  evidenceScore: number
  tags: string[]
  status: "full" | "stub"
  summary: string
  coverColor: string
  sourceCount: number
  claimCount: number
  contributors: number
}

// Deterministic pseudo-color from a string so each stub gets a stable cover.
function colorFor(seed: string): string {
  let h = 0
  for (let i = 0; i < seed.length; i++) h = (h * 31 + seed.charCodeAt(i)) % 360
  return `oklch(0.58 0.11 ${h})`
}

interface StubSeed {
  slug: string
  title: string
  subtitle: string
  category: string
  era: string
  verdict: Verdict
  obscurity: number
  evidenceScore: number
  tags: string[]
  summary: string
}

const stubSeeds: StubSeed[] = [
  { slug: "the-voynich-manuscript", title: "The Voynich Manuscript", subtitle: "An illustrated codex in an unknown script", category: "Lost History", era: "c. 1404–1438", verdict: "inconclusive", obscurity: 41, evidenceScore: 55, tags: ["cipher", "manuscript", "undeciphered"], summary: "A carbon-dated 15th-century vellum codex written in an unidentified writing system that has resisted all attempts at decipherment." },
  { slug: "the-wow-signal", title: "The Wow! Signal", subtitle: "A 72-second narrowband radio burst, 1977", category: "Unexplained", era: "1977", verdict: "inconclusive", obscurity: 47, evidenceScore: 58, tags: ["seti", "radio", "big-ear"], summary: "A strong narrowband radio signal detected by the Big Ear telescope, never re-observed despite repeated searches." },
  { slug: "numbers-stations", title: "Numbers Stations", subtitle: "Shortwave broadcasts of spoken digit sequences", category: "Government Secrecy", era: "1950s–present", verdict: "documented", obscurity: 63, evidenceScore: 74, tags: ["shortwave", "espionage", "one-time-pad"], summary: "Shortwave radio stations broadcasting formatted number sequences widely attributed to intelligence agencies using one-time-pad ciphers." },
  { slug: "project-mkultra", title: "Project MKUltra", subtitle: "CIA mind-control experiments, declassified", category: "Government Secrecy", era: "1953–1973", verdict: "documented", obscurity: 29, evidenceScore: 89, tags: ["cia", "loch", "declassified"], summary: "A documented CIA program of human experimentation into behavioral modification, confirmed by surviving financial records after most files were destroyed." },
  { slug: "the-tunguska-event", title: "The Tunguska Event", subtitle: "A massive 1908 Siberian air burst", category: "Unexplained", era: "1908", verdict: "documented", obscurity: 35, evidenceScore: 82, tags: ["airburst", "siberia", "meteor"], summary: "An enormous explosion over the Podkamennaya Tunguska River flattened ~2,000 km² of forest, most likely an asteroid or comet air burst." },
  { slug: "the-mary-celeste", title: "The Mary Celeste", subtitle: "A seaworthy ship found abandoned, 1872", category: "Unexplained", era: "1872", verdict: "inconclusive", obscurity: 44, evidenceScore: 49, tags: ["maritime", "abandoned", "atlantic"], summary: "An American merchant brigantine discovered adrift and crewless in the Atlantic, fully provisioned, with no trace of those aboard." },
  { slug: "the-dancing-plague-of-1518", title: "The Dancing Plague of 1518", subtitle: "Compulsive dancing in Strasbourg", category: "Unexplained", era: "1518", verdict: "documented", obscurity: 57, evidenceScore: 66, tags: ["mass-hysteria", "strasbourg", "medieval"], summary: "A well-documented outbreak in which dozens of people danced for days without rest, some reportedly to death." },
  { slug: "the-max-headroom-incident", title: "The Max Headroom Incident", subtitle: "A TV signal hijack in Chicago, 1987", category: "Internet Mystery", era: "1987", verdict: "documented", obscurity: 52, evidenceScore: 78, tags: ["broadcast-intrusion", "chicago", "unsolved"], summary: "Two Chicago television stations were hijacked by an unidentified person in a Max Headroom mask; the perpetrators were never identified." },
  { slug: "cicada-3301", title: "Cicada 3301", subtitle: "An elaborate online recruitment puzzle", category: "Internet Mystery", era: "2012–2014", verdict: "inconclusive", obscurity: 48, evidenceScore: 53, tags: ["cryptography", "arg", "recruitment"], summary: "A series of complex global puzzles posted online, widely speculated to be a recruitment tool by an unknown organization." },
  { slug: "the-toynbee-tiles", title: "The Toynbee Tiles", subtitle: "Cryptic messages embedded in streets", category: "Internet Mystery", era: "1980s–present", verdict: "plausible", obscurity: 66, evidenceScore: 47, tags: ["street-art", "philadelphia", "anonymous"], summary: "Hundreds of mysterious tiles embedded in road surfaces across North and South America bearing a recurring cryptic message." },
  { slug: "the-bloop", title: "The Bloop", subtitle: "An ultra-low-frequency ocean sound, 1997", category: "Unexplained", era: "1997", verdict: "documented", obscurity: 58, evidenceScore: 71, tags: ["hydrophone", "noaa", "icequake"], summary: "An extremely powerful underwater sound recorded by NOAA, later attributed to large-scale icequakes from fracturing ice shelves." },
  { slug: "the-black-knight-satellite", title: "The Black Knight Satellite", subtitle: "An alleged ancient object in polar orbit", category: "Conspiracy Lore", era: "1950s–present", verdict: "myth", obscurity: 61, evidenceScore: 16, tags: ["orbit", "space-debris", "misidentification"], summary: "A conspiracy narrative stitching together unrelated events into a story of an ancient alien satellite; explained by space debris and old radio echoes." },
  { slug: "the-taos-hum", title: "The Taos Hum", subtitle: "A persistent low-frequency drone", category: "Unexplained", era: "1990s–present", verdict: "inconclusive", obscurity: 64, evidenceScore: 44, tags: ["acoustics", "new-mexico", "tinnitus"], summary: "A faint, persistent humming heard by a minority of residents in Taos, New Mexico, with no confirmed external acoustic source." },
  { slug: "the-roswell-incident", title: "The Roswell Incident", subtitle: "A 1947 crash and a balloon program", category: "Government Secrecy", era: "1947", verdict: "documented", obscurity: 22, evidenceScore: 79, tags: ["project-mogul", "balloon", "ufo"], summary: "Debris recovered near Roswell was later confirmed to be from Project Mogul, a classified high-altitude balloon surveillance program." },
  { slug: "the-phoenix-lights", title: "The Phoenix Lights", subtitle: "Mass UFO sighting over Arizona, 1997", category: "Unexplained", era: "1997", verdict: "inconclusive", obscurity: 39, evidenceScore: 46, tags: ["arizona", "flares", "mass-sighting"], summary: "Thousands reported lights over Phoenix; some are attributed to military flares while a distinct earlier formation remains debated." },
  { slug: "the-rendlesham-forest-incident", title: "Rendlesham Forest Incident", subtitle: "Alleged UFO landing near a UK airbase, 1980", category: "Unexplained", era: "1980", verdict: "inconclusive", obscurity: 53, evidenceScore: 48, tags: ["uk", "raf", "memo"], summary: "U.S. servicemen near RAF Woodbridge reported unexplained lights; explanations range from a lighthouse and bright stars to unresolved anomalies." },
  { slug: "the-bermuda-triangle", title: "The Bermuda Triangle", subtitle: "A region with an outsized reputation", category: "Conspiracy Lore", era: "20th century", verdict: "myth", obscurity: 18, evidenceScore: 21, tags: ["maritime", "statistics", "atlantic"], summary: "Statistical analyses find no anomalous disappearance rate in the region compared to other heavily-traveled waters." },
  { slug: "operation-paperclip", title: "Operation Paperclip", subtitle: "Recruitment of German scientists post-WWII", category: "Government Secrecy", era: "1945–1959", verdict: "documented", obscurity: 33, evidenceScore: 90, tags: ["wwii", "rocketry", "declassified"], summary: "A documented U.S. program that recruited German scientists and engineers, including former Nazi party members, after World War II." },
  { slug: "the-hessdalen-lights", title: "The Hessdalen Lights", subtitle: "Recurring luminous phenomena in Norway", category: "Unexplained", era: "1981–present", verdict: "inconclusive", obscurity: 71, evidenceScore: 51, tags: ["norway", "plasma", "instrumented"], summary: "Repeated, instrument-recorded light phenomena in a Norwegian valley that remain only partly explained by ionization and mineral processes." },
  { slug: "the-marfa-lights", title: "The Marfa Lights", subtitle: "Unexplained glows near Marfa, Texas", category: "Unexplained", era: "1880s–present", verdict: "plausible", obscurity: 60, evidenceScore: 54, tags: ["texas", "mirage", "headlights"], summary: "Glowing orbs reported near Marfa; controlled observation links many sightings to atmospheric refraction of distant car headlights." },
  { slug: "the-somerton-man", title: "The Somerton Man", subtitle: "The Tamam Shud case, 1948", category: "Unexplained", era: "1948", verdict: "plausible", obscurity: 55, evidenceScore: 62, tags: ["australia", "cipher", "identification"], summary: "An unidentified man found dead on an Australian beach with a scrap reading 'Tamám Shud'; recent DNA work has proposed an identity." },
  { slug: "the-zodiac-ciphers", title: "The Zodiac Ciphers", subtitle: "Coded messages from an unidentified killer", category: "Lost History", era: "1969–1974", verdict: "documented", obscurity: 40, evidenceScore: 72, tags: ["cipher", "california", "cold-case"], summary: "A series of ciphers sent to newspapers by the Zodiac killer; the 340-character cipher was solved by codebreakers in 2020." },
  { slug: "the-beale-ciphers", title: "The Beale Ciphers", subtitle: "Three texts said to locate buried treasure", category: "Lost History", era: "1885", verdict: "unsupported", obscurity: 69, evidenceScore: 28, tags: ["cipher", "treasure", "virginia"], summary: "Three ciphertexts said to reveal a hidden fortune; only one is solved, and many scholars consider the story a likely hoax." },
  { slug: "kryptos", title: "Kryptos", subtitle: "An encrypted sculpture at CIA headquarters", category: "Lost History", era: "1990–present", verdict: "documented", obscurity: 56, evidenceScore: 68, tags: ["cipher", "cia", "sanborn"], summary: "A sculpture by Jim Sanborn at CIA headquarters bearing four encrypted passages; three are solved and the fourth remains unbroken." },
  { slug: "the-lead-masks-case", title: "The Lead Masks Case", subtitle: "Two men found dead in Brazil, 1966", category: "Unexplained", era: "1966", verdict: "inconclusive", obscurity: 74, evidenceScore: 38, tags: ["brazil", "notes", "unsolved"], summary: "Two electronics technicians found dead on a hillside wearing lead eye masks, beside cryptic notes; the cause was never determined." },
  { slug: "the-hinterkaifeck-murders", title: "The Hinterkaifeck Murders", subtitle: "An unsolved farmstead killing, 1922", category: "Unexplained", era: "1922", verdict: "inconclusive", obscurity: 70, evidenceScore: 43, tags: ["germany", "cold-case", "unsolved"], summary: "Six people were killed at a remote Bavarian farmstead where someone had apparently been living unseen days before; never solved." },
  { slug: "the-sodder-children", title: "The Sodder Children", subtitle: "Five children vanish in a 1945 house fire", category: "Unexplained", era: "1945", verdict: "inconclusive", obscurity: 67, evidenceScore: 41, tags: ["west-virginia", "fire", "missing"], summary: "Five children disappeared during a Christmas Eve house fire with no recovered remains, prompting decades of search by their family." },
  { slug: "the-flannan-isles-lighthouse", title: "The Flannan Isles Mystery", subtitle: "Three lighthouse keepers vanish, 1900", category: "Unexplained", era: "1900", verdict: "plausible", obscurity: 68, evidenceScore: 50, tags: ["scotland", "lighthouse", "storm"], summary: "Three keepers disappeared from a remote Scottish lighthouse; evidence suggests they were swept away during severe weather." },
  { slug: "the-green-children-of-woolpit", title: "The Green Children of Woolpit", subtitle: "A 12th-century English folk account", category: "Lost History", era: "12th century", verdict: "unsupported", obscurity: 76, evidenceScore: 24, tags: ["medieval", "folklore", "england"], summary: "Two medieval chronicles describe green-skinned children appearing in a Suffolk village; likely folklore with possible mundane roots." },
  { slug: "the-antikythera-mechanism", title: "The Antikythera Mechanism", subtitle: "An ancient Greek analog computer", category: "Lost History", era: "c. 150–100 BCE", verdict: "documented", obscurity: 45, evidenceScore: 88, tags: ["archaeology", "astronomy", "greece"], summary: "A corroded bronze geared device recovered from a Roman-era shipwreck, confirmed to model astronomical cycles centuries ahead of its time." },
  { slug: "the-baghdad-battery", title: "The Baghdad Battery", subtitle: "Clay jars proposed as ancient cells", category: "Fringe Science", era: "c. 250 BCE–650 CE", verdict: "unsupported", obscurity: 72, evidenceScore: 32, tags: ["archaeology", "electrochemistry", "iraq"], summary: "Parthian-era jars sometimes claimed to be batteries; most scholars regard them as storage vessels with no evidence of electrical use." },
  { slug: "the-nazca-lines", title: "The Nazca Lines", subtitle: "Vast geoglyphs on the Peruvian desert", category: "Lost History", era: "c. 500 BCE–500 CE", verdict: "documented", obscurity: 31, evidenceScore: 84, tags: ["geoglyph", "peru", "archaeology"], summary: "Large-scale figures and lines etched into the desert floor, made by the Nazca culture and studied as ritual and astronomical features." },
  { slug: "the-piri-reis-map", title: "The Piri Reis Map", subtitle: "A 1513 Ottoman world map fragment", category: "Lost History", era: "1513", verdict: "documented", obscurity: 62, evidenceScore: 70, tags: ["cartography", "ottoman", "exploration"], summary: "A surviving fragment of an Ottoman admiral's map compiled from older sources; fringe claims about Antarctica are unsupported by analysis." },
  { slug: "the-phaistos-disc", title: "The Phaistos Disc", subtitle: "A stamped clay disc of unknown meaning", category: "Lost History", era: "c. 1700 BCE", verdict: "inconclusive", obscurity: 73, evidenceScore: 45, tags: ["minoan", "crete", "undeciphered"], summary: "A fired clay disc bearing a spiral of stamped symbols from Bronze Age Crete, with no agreed decipherment or even confirmed language." },
  { slug: "the-codex-gigas", title: "The Codex Gigas", subtitle: "The medieval 'Devil's Bible'", category: "Lost History", era: "13th century", verdict: "documented", obscurity: 65, evidenceScore: 73, tags: ["manuscript", "bohemia", "illumination"], summary: "The largest surviving medieval manuscript, famous for a full-page devil illustration and a legend that it was written in a single night." },
  { slug: "the-georgia-guidestones", title: "The Georgia Guidestones", subtitle: "An anonymous granite monument", category: "Conspiracy Lore", era: "1980–2022", verdict: "documented", obscurity: 54, evidenceScore: 64, tags: ["monument", "georgia", "anonymous"], summary: "A granite monument commissioned anonymously bearing multilingual inscriptions; destroyed by a bombing in 2022 and then demolished." },
  { slug: "haarp", title: "HAARP", subtitle: "An ionospheric research facility", category: "Government Secrecy", era: "1993–present", verdict: "documented", obscurity: 42, evidenceScore: 80, tags: ["ionosphere", "alaska", "research"], summary: "A real high-frequency ionospheric research program in Alaska, frequently and incorrectly blamed for weather and mind-control conspiracies." },
  { slug: "the-stargate-project", title: "The Stargate Project", subtitle: "U.S. government remote-viewing research", category: "Parapsychology", era: "1978–1995", verdict: "documented", obscurity: 50, evidenceScore: 60, tags: ["remote-viewing", "cia", "declassified"], summary: "A declassified U.S. program that investigated psychic 'remote viewing' for intelligence; an external review found no useful operational value." },
  { slug: "the-philip-experiment", title: "The Philip Experiment", subtitle: "A group attempt to 'create' a ghost", category: "Parapsychology", era: "1972", verdict: "inconclusive", obscurity: 78, evidenceScore: 30, tags: ["toronto", "psychokinesis", "seance"], summary: "A Canadian group invented a fictional ghost and reported table-rapping responses, presented as a study of expectation and group dynamics." },
  { slug: "the-ganzfeld-experiments", title: "The Ganzfeld Experiments", subtitle: "Sensory-deprivation telepathy trials", category: "Parapsychology", era: "1970s–present", verdict: "inconclusive", obscurity: 75, evidenceScore: 36, tags: ["telepathy", "meta-analysis", "replication"], summary: "A class of parapsychology experiments whose modest reported effects remain contested due to methodological and replication concerns." },
  { slug: "orgone-energy", title: "Orgone Energy", subtitle: "Wilhelm Reich's proposed life force", category: "Fringe Science", era: "1930s–1957", verdict: "myth", obscurity: 77, evidenceScore: 14, tags: ["reich", "pseudoscience", "fda"], summary: "A hypothesized universal life energy promoted by Wilhelm Reich; no scientific evidence supports it and his devices were banned by the FDA." },
  { slug: "the-hollow-earth-theory", title: "The Hollow Earth Theory", subtitle: "The idea of a habitable inner Earth", category: "Conspiracy Lore", era: "17th century–present", verdict: "myth", obscurity: 59, evidenceScore: 8, tags: ["geology", "pseudoscience", "folklore"], summary: "The long-discredited notion that Earth is hollow with an inhabitable interior, contradicted by seismology and gravimetry." },
  { slug: "tartaria", title: "The Tartaria Hypothesis", subtitle: "A modern 'lost empire' internet theory", category: "Internet Mystery", era: "2010s–present", verdict: "myth", obscurity: 51, evidenceScore: 9, tags: ["pseudohistory", "architecture", "internet"], summary: "An online pseudo-historical narrative claiming a suppressed advanced empire built the world's grand architecture; unsupported by any record." },
  { slug: "the-mandela-effect", title: "The Mandela Effect", subtitle: "Shared false memories at scale", category: "Internet Mystery", era: "2009–present", verdict: "documented", obscurity: 36, evidenceScore: 67, tags: ["memory", "psychology", "confabulation"], summary: "The phenomenon of large groups sharing the same incorrect memory, well explained by known mechanisms of memory and suggestion." },
  { slug: "the-dead-internet-theory", title: "The Dead Internet Theory", subtitle: "The claim the web is mostly bots", category: "Internet Mystery", era: "2021–present", verdict: "unsupported", obscurity: 46, evidenceScore: 34, tags: ["bots", "automation", "internet"], summary: "An online theory that most internet activity is automated and manipulated; bot activity is real but the strong version lacks support." },
  { slug: "webdriver-torso", title: "Webdriver Torso", subtitle: "A YouTube channel of strange test videos", category: "Internet Mystery", era: "2013–2015", verdict: "documented", obscurity: 79, evidenceScore: 75, tags: ["youtube", "testing", "google"], summary: "A channel that uploaded tens of thousands of cryptic test patterns, later confirmed by Google to be an internal video-quality test account." },
  { slug: "unfavorable-semicircle", title: "Unfavorable Semicircle", subtitle: "A vast, cryptic YouTube upload network", category: "Internet Mystery", era: "2015–2016", verdict: "inconclusive", obscurity: 84, evidenceScore: 31, tags: ["youtube", "arg", "anonymous"], summary: "A YouTube account that posted hundreds of thousands of cryptic videos with shifting access controls; its purpose was never confirmed." },
  { slug: "markovian-parallax-denigrate", title: "Markovian Parallax Denigrate", subtitle: "Early-internet gibberish messages", category: "Internet Mystery", era: "1996", verdict: "inconclusive", obscurity: 86, evidenceScore: 27, tags: ["usenet", "spam", "cipher"], summary: "A flood of nonsensical Usenet posts from 1996 sometimes called the internet's first mystery; likely early spam, but never fully explained." },
  { slug: "the-publius-enigma", title: "The Publius Enigma", subtitle: "A 1994 puzzle tied to a music release", category: "Internet Mystery", era: "1994–present", verdict: "inconclusive", obscurity: 82, evidenceScore: 33, tags: ["usenet", "puzzle", "music"], summary: "An anonymous poster promised a prize for solving a puzzle linked to an album; the solution and the poster's identity remain unknown." },
  { slug: "lake-city-quiet-pills", title: "Lake City Quiet Pills", subtitle: "A cryptic comment thread on Reddit", category: "Internet Mystery", era: "2011", verdict: "unsupported", obscurity: 88, evidenceScore: 22, tags: ["reddit", "cryptic", "hoax"], summary: "An eerie exchange in a Reddit comment section interpreted as a coded message; widely believed to be fiction or roleplay." },
  { slug: "the-stoned-ape-theory", title: "The Stoned Ape Theory", subtitle: "A hypothesis on human cognitive evolution", category: "Fringe Science", era: "1992", verdict: "unsupported", obscurity: 80, evidenceScore: 19, tags: ["mckenna", "evolution", "psilocybin"], summary: "Terence McKenna's proposal that psilocybin drove a leap in human cognition; intriguing but lacking supporting evidence in the record." },
  { slug: "acoustic-kitty", title: "Acoustic Kitty", subtitle: "A CIA plan to wire cats for surveillance", category: "Government Secrecy", era: "1960s", verdict: "documented", obscurity: 81, evidenceScore: 69, tags: ["cia", "surveillance", "declassified"], summary: "A declassified CIA effort to surgically implant listening devices in cats for eavesdropping; abandoned as impractical." },
  { slug: "project-pigeon", title: "Project Pigeon", subtitle: "B.F. Skinner's pigeon-guided missile", category: "Lost History", era: "1940s", verdict: "documented", obscurity: 83, evidenceScore: 76, tags: ["skinner", "wwii", "behaviorism"], summary: "A real WWII-era program in which trained pigeons were to steer missiles by pecking at targets; technically promising but never deployed." },
  { slug: "project-iceworm", title: "Project Iceworm", subtitle: "A secret U.S. base under Greenland's ice", category: "Government Secrecy", era: "1959–1966", verdict: "documented", obscurity: 85, evidenceScore: 77, tags: ["cold-war", "greenland", "declassified"], summary: "A declassified U.S. Army plan to deploy mobile nuclear missiles beneath the Greenland ice sheet, hidden within 'Camp Century'." },
  { slug: "the-bristol-hum", title: "The Bristol Hum", subtitle: "A documented urban low-frequency hum", category: "Unexplained", era: "1970s–present", verdict: "inconclusive", obscurity: 87, evidenceScore: 42, tags: ["acoustics", "uk", "industrial"], summary: "A persistent low-frequency hum reported in Bristol, England; some cases linked to industrial sources, others remain unexplained." },
  { slug: "the-mad-gasser-of-mattoon", title: "The Mad Gasser of Mattoon", subtitle: "A 1944 'gas attack' panic in Illinois", category: "Unexplained", era: "1944", verdict: "plausible", obscurity: 89, evidenceScore: 40, tags: ["mass-hysteria", "illinois", "panic"], summary: "A wave of reported gas attacks in Mattoon, Illinois, widely analyzed as a case of collective anxiety rather than a real assailant." },
  { slug: "the-shugborough-inscription", title: "The Shugborough Inscription", subtitle: "Eight cryptic letters on an English monument", category: "Lost History", era: "18th century", verdict: "inconclusive", obscurity: 90, evidenceScore: 35, tags: ["cipher", "england", "undeciphered"], summary: "A sequence of letters carved on an 18th-century monument that has never been conclusively decoded despite many proposed solutions." },
]

const catalogFromInvestigations: CatalogEntry[] = investigations.map((i) => ({
  slug: i.slug,
  title: i.title,
  subtitle: i.subtitle,
  category: i.category,
  era: i.era,
  verdict: i.verdict,
  obscurity: i.obscurity,
  evidenceScore: i.evidenceScore,
  tags: i.tags,
  status: "full",
  summary: i.summary,
  coverColor: i.coverColor,
  sourceCount: i.sources.length,
  claimCount: i.claims.length,
  contributors: i.contributors,
}))

const catalogFromStubs: CatalogEntry[] = stubSeeds.map((s) => ({
  ...s,
  status: "stub",
  coverColor: colorFor(s.slug),
  sourceCount: 0,
  claimCount: 0,
  contributors: 0,
}))

export const catalog: CatalogEntry[] = [...catalogFromInvestigations, ...catalogFromStubs]

// -----------------------------------------------------------------------------
// Query helpers (future Neon query surface)
// -----------------------------------------------------------------------------

export function getAllInvestigations(): Investigation[] {
  return investigations
}

export function getInvestigation(slug: string): Investigation | undefined {
  return investigations.find((i) => i.slug === slug)
}

export function getCatalog(): CatalogEntry[] {
  return catalog
}

export function getCatalogEntry(slug: string): CatalogEntry | undefined {
  return catalog.find((c) => c.slug === slug)
}

export function getCategories(): string[] {
  return Array.from(new Set(catalog.map((c) => c.category))).sort()
}

export function searchCatalog(query: string): CatalogEntry[] {
  const q = query.trim().toLowerCase()
  if (!q) return catalog
  return catalog.filter(
    (c) =>
      c.title.toLowerCase().includes(q) ||
      c.subtitle.toLowerCase().includes(q) ||
      c.category.toLowerCase().includes(q) ||
      c.summary.toLowerCase().includes(q) ||
      c.tags.some((t) => t.includes(q)),
  )
}

export const verdictMeta: Record<Verdict, { label: string; tone: string; desc: string }> = {
  documented: { label: "Documented", tone: "var(--accent)", desc: "Confirmed by primary sources." },
  plausible: { label: "Plausible", tone: "var(--chart-2)", desc: "Supported but not conclusive." },
  inconclusive: { label: "Inconclusive", tone: "var(--primary)", desc: "Evidence is mixed or insufficient." },
  unsupported: { label: "Unsupported", tone: "var(--muted-foreground)", desc: "Lacks credible evidence." },
  myth: { label: "Myth", tone: "var(--destructive)", desc: "Contradicted by evidence." },
}

export const claimTypeMeta: Record<ClaimType, { label: string; tone: string }> = {
  fact: { label: "Fact", tone: "var(--accent)" },
  claim: { label: "Claim", tone: "var(--primary)" },
  opinion: { label: "Opinion", tone: "var(--muted-foreground)" },
  disputed: { label: "Disputed", tone: "var(--chart-2)" },
  debunked: { label: "Debunked", tone: "var(--destructive)" },
}

export const reliabilityMeta: Record<SourceReliability, { label: string; rank: number }> = {
  primary: { label: "Primary", rank: 5 },
  corroborated: { label: "Corroborated", rank: 4 },
  single: { label: "Single source", rank: 3 },
  anonymous: { label: "Anonymous", rank: 2 },
  unverified: { label: "Unverified", rank: 1 },
}
