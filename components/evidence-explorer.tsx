"use client"

import { useState } from "react"
import type { Claim, Source } from "@/lib/data"
import { reliabilityMeta } from "@/lib/data"
import { ClaimBadge, MetricBar } from "@/components/badges"
import { FileText, Link2, X } from "lucide-react"

export function EvidenceExplorer({ claims, sources }: { claims: Claim[]; sources: Source[] }) {
  const [activeSource, setActiveSource] = useState<string | null>(null)
  const sourceById = Object.fromEntries(sources.map((s) => [s.id, s]))

  const highlightedClaims = activeSource
    ? new Set(claims.filter((c) => c.sourceIds.includes(activeSource)).map((c) => c.id))
    : null

  return (
    <div className="grid gap-6 lg:grid-cols-[1.4fr_1fr]">
      {/* Claims */}
      <div className="space-y-3">
        <SectionLabel>Claim ledger</SectionLabel>
        {claims.map((c) => {
          const dimmed = highlightedClaims && !highlightedClaims.has(c.id)
          return (
            <div
              key={c.id}
              className={`rounded-md border bg-card p-4 transition-opacity ${
                dimmed ? "border-border opacity-40" : "border-border"
              }`}
            >
              <div className="flex items-start justify-between gap-3">
                <p className="text-pretty text-sm leading-relaxed">{c.text}</p>
                <ClaimBadge type={c.type} />
              </div>
              <div className="mt-3 space-y-1.5">
                <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  <span>Confidence</span>
                  <span className="text-foreground">{c.confidence}%</span>
                </div>
                <MetricBar value={c.confidence} />
              </div>
              <div className="mt-3 flex flex-wrap items-center gap-1.5">
                {c.sourceIds.map((sid) => (
                  <button
                    key={sid}
                    onMouseEnter={() => setActiveSource(sid)}
                    onMouseLeave={() => setActiveSource(null)}
                    onClick={() => setActiveSource(activeSource === sid ? null : sid)}
                    className="inline-flex items-center gap-1 rounded-sm border border-border px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground transition-colors hover:border-primary/60 hover:text-primary"
                  >
                    <Link2 className="h-3 w-3" />
                    {sourceById[sid]?.publisher ?? sid}
                  </button>
                ))}
              </div>
            </div>
          )
        })}
      </div>

      {/* Sources */}
      <div className="space-y-3">
        <SectionLabel>Source register</SectionLabel>
        {sources.map((s) => {
          const active = activeSource === s.id
          const rel = reliabilityMeta[s.reliability]
          return (
            <div
              key={s.id}
              onMouseEnter={() => setActiveSource(s.id)}
              onMouseLeave={() => setActiveSource(null)}
              className={`rounded-md border bg-card p-4 transition-colors ${
                active ? "border-primary/60" : "border-border"
              }`}
            >
              <div className="flex items-start gap-3">
                <FileText className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                <div className="flex-1 space-y-1">
                  <p className="text-pretty text-sm font-medium leading-snug">{s.title}</p>
                  <p className="font-mono text-[11px] text-muted-foreground">
                    {s.publisher} · {s.year} · {s.type}
                  </p>
                  {s.note ? <p className="text-xs leading-relaxed text-muted-foreground">{s.note}</p> : null}
                </div>
              </div>
              <div className="mt-3 flex items-center gap-2">
                <div className="flex items-center gap-0.5" aria-label={`Reliability ${rel.label}`}>
                  {Array.from({ length: 5 }).map((_, i) => (
                    <span
                      key={i}
                      className="h-1.5 w-4 rounded-full"
                      style={{ backgroundColor: i < rel.rank ? "var(--primary)" : "var(--secondary)" }}
                    />
                  ))}
                </div>
                <span className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  {rel.label}
                </span>
              </div>
            </div>
          )
        })}
        {activeSource ? (
          <button
            onClick={() => setActiveSource(null)}
            className="inline-flex items-center gap-1 font-mono text-[11px] uppercase tracking-wider text-muted-foreground hover:text-foreground"
          >
            <X className="h-3 w-3" /> Clear link
          </button>
        ) : (
          <p className="font-mono text-[11px] leading-relaxed text-muted-foreground">
            Hover a source to highlight the claims it supports.
          </p>
        )}
      </div>
    </div>
  )
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return (
    <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">{children}</h2>
  )
}
