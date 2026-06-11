"use client"

import { useMemo, useState } from "react"
import type { CatalogEntry, Verdict } from "@/lib/data"
import { verdictMeta } from "@/lib/data"
import { InvestigationCard } from "@/components/investigation-card"
import { Search } from "lucide-react"

const verdictFilters: Verdict[] = ["documented", "plausible", "inconclusive", "unsupported", "myth"]

export function ArchiveFeed({
  items,
  categories,
}: {
  items: CatalogEntry[]
  categories: string[]
}) {
  const [query, setQuery] = useState("")
  const [category, setCategory] = useState<string | null>(null)
  const [verdict, setVerdict] = useState<Verdict | null>(null)
  const [depth, setDepth] = useState<"all" | "full">("all")
  const [sort, setSort] = useState<"obscurity" | "evidence" | "title">("obscurity")

  const filtered = useMemo(() => {
    let list = items.filter((i) => {
      const q = query.trim().toLowerCase()
      const matchesQuery =
        !q ||
        i.title.toLowerCase().includes(q) ||
        i.subtitle.toLowerCase().includes(q) ||
        i.summary.toLowerCase().includes(q) ||
        i.tags.some((t) => t.includes(q))
      const matchesCategory = !category || i.category === category
      const matchesVerdict = !verdict || i.verdict === verdict
      const matchesDepth = depth === "all" || i.status === "full"
      return matchesQuery && matchesCategory && matchesVerdict && matchesDepth
    })
    list = [...list].sort((a, b) => {
      if (sort === "obscurity") return b.obscurity - a.obscurity
      if (sort === "evidence") return b.evidenceScore - a.evidenceScore
      return a.title.localeCompare(b.title)
    })
    return list
  }, [items, query, category, verdict, depth, sort])

  return (
    <div className="space-y-6">
      {/* Search + sort */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search the archive — topics, people, sources, tags…"
            className="w-full rounded-sm border border-border bg-card py-2.5 pl-10 pr-3 text-sm outline-none transition-colors placeholder:text-muted-foreground focus:border-primary/60"
          />
        </div>
        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider">
          {(["obscurity", "evidence", "title"] as const).map((s) => (
            <button
              key={s}
              onClick={() => setSort(s)}
              className={`rounded-sm border px-2.5 py-2 transition-colors ${
                sort === s
                  ? "border-primary/60 bg-primary/10 text-primary"
                  : "border-border text-muted-foreground hover:text-foreground"
              }`}
            >
              {s}
            </button>
          ))}
        </div>
      </div>

      {/* Filters */}
      <div className="flex flex-wrap items-center gap-2">
        <FilterChip active={!category && !verdict} onClick={() => { setCategory(null); setVerdict(null) }}>
          All
        </FilterChip>
        {categories.map((c) => (
          <FilterChip key={c} active={category === c} onClick={() => setCategory(category === c ? null : c)}>
            {c}
          </FilterChip>
        ))}
        <span className="mx-1 h-4 w-px bg-border" />
        {verdictFilters.map((v) => (
          <FilterChip
            key={v}
            active={verdict === v}
            tone={verdictMeta[v].tone}
            onClick={() => setVerdict(verdict === v ? null : v)}
          >
            {verdictMeta[v].label}
          </FilterChip>
        ))}
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
          {filtered.length} {filtered.length === 1 ? "record" : "records"} indexed
        </p>
        <div className="flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider">
          <button
            onClick={() => setDepth("all")}
            className={`rounded-sm border px-2.5 py-1.5 transition-colors ${
              depth === "all" ? "border-primary/60 bg-primary/10 text-primary" : "border-border text-muted-foreground hover:text-foreground"
            }`}
          >
            All records
          </button>
          <button
            onClick={() => setDepth("full")}
            className={`rounded-sm border px-2.5 py-1.5 transition-colors ${
              depth === "full" ? "border-primary/60 bg-primary/10 text-primary" : "border-border text-muted-foreground hover:text-foreground"
            }`}
          >
            Full dossiers only
          </button>
        </div>
      </div>

      {filtered.length === 0 ? (
        <div className="rounded-md border border-dashed border-border p-12 text-center text-sm text-muted-foreground">
          No records match your filters.
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {filtered.map((item) => (
            <InvestigationCard key={item.slug} item={item} />
          ))}
        </div>
      )}
    </div>
  )
}

function FilterChip({
  children,
  active,
  onClick,
  tone,
}: {
  children: React.ReactNode
  active: boolean
  onClick: () => void
  tone?: string
}) {
  return (
    <button
      onClick={onClick}
      className={`rounded-sm border px-3 py-1.5 font-mono text-[11px] uppercase tracking-wider transition-colors ${
        active ? "border-transparent text-background" : "border-border text-muted-foreground hover:text-foreground"
      }`}
      style={active ? { backgroundColor: tone ?? "var(--foreground)" } : undefined}
    >
      {children}
    </button>
  )
}
