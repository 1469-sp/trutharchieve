import Link from "next/link"
import type { CatalogEntry } from "@/lib/data"
import { getCatalog, verdictMeta } from "@/lib/data"
import { SiteHeader } from "@/components/site-header"
import { VerdictBadge } from "@/components/badges"
import { ArrowLeft, FileClock, Search, ArrowUpRight } from "lucide-react"

export function DossierPending({ entry }: { entry: CatalogEntry }) {
  const meta = verdictMeta[entry.verdict]

  // Surface a few related indexed topics that share a category or tag.
  const related = getCatalog()
    .filter(
      (c) =>
        c.slug !== entry.slug &&
        (c.category === entry.category || c.tags.some((t) => entry.tags.includes(t))),
    )
    .sort((a, b) => (b.status === "full" ? 1 : 0) - (a.status === "full" ? 1 : 0))
    .slice(0, 4)

  return (
    <main className="min-h-screen">
      <SiteHeader />

      <section className="relative border-b border-border">
        <div className="absolute inset-x-0 top-0 h-1.5" style={{ backgroundColor: entry.coverColor }} aria-hidden />
        <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to archive
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
              {entry.category} · {entry.era}
            </span>
            <VerdictBadge verdict={entry.verdict} />
            <span className="inline-flex items-center gap-1.5 rounded-sm border border-chart-2/40 bg-chart-2/10 px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider text-chart-2">
              <FileClock className="h-3 w-3" /> Dossier pending
            </span>
          </div>

          <h1 className="mt-4 text-balance text-3xl font-semibold leading-tight tracking-tight sm:text-4xl">
            {entry.title}
          </h1>
          <p className="mt-3 text-pretty text-lg text-muted-foreground">{entry.subtitle}</p>
        </div>
      </section>

      <div className="mx-auto max-w-3xl space-y-10 px-4 py-12 sm:px-6">
        <section className="rounded-md border border-dashed border-border bg-card/50 p-6">
          <div className="flex items-start gap-4">
            <span className="mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-sm border border-chart-2/40 bg-chart-2/10">
              <FileClock className="h-4 w-4 text-chart-2" />
            </span>
            <div className="space-y-2">
              <h2 className="text-base font-semibold">This topic is indexed, but not yet fully documented.</h2>
              <p className="text-pretty text-sm leading-relaxed text-muted-foreground">
                {"It's in the archive's catalog, but our researchers haven't completed a full evidence dossier — with"}{" "}
                scored sources, a claim ledger, a timeline, and an entity graph — for it yet. The summary below is a
                provisional abstract pending verification.
              </p>
            </div>
          </div>
        </section>

        <section>
          <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
            Provisional abstract
          </h3>
          <p className="mt-3 text-pretty leading-relaxed">{entry.summary}</p>
          <div className="mt-5 flex flex-wrap gap-2">
            {entry.tags.map((t) => (
              <span
                key={t}
                className="rounded-sm border border-border px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
              >
                #{t}
              </span>
            ))}
          </div>
          <p className="mt-5 font-mono text-[11px] uppercase tracking-wider" style={{ color: meta.tone }}>
            Provisional verdict: {meta.label} — {meta.desc}
          </p>
        </section>

        {related.length > 0 && (
          <section>
            <h3 className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
              Related records you can explore now
            </h3>
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              {related.map((r) => (
                <Link
                  key={r.slug}
                  href={`/investigation/${r.slug}`}
                  className="group flex items-center justify-between gap-3 rounded-md border border-border bg-card p-4 transition-colors hover:border-primary/50"
                >
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium transition-colors group-hover:text-primary">
                      {r.title}
                    </p>
                    <p className="truncate font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                      {r.category}
                      {r.status === "full" ? " · full dossier" : " · indexed"}
                    </p>
                  </div>
                  <ArrowUpRight className="h-4 w-4 shrink-0 text-muted-foreground transition-colors group-hover:text-primary" />
                </Link>
              ))}
            </div>
          </section>
        )}

        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-sm border border-border px-4 py-2.5 font-mono text-xs uppercase tracking-wider text-muted-foreground transition-colors hover:border-primary/60 hover:text-foreground"
        >
          <Search className="h-4 w-4" /> Search the full archive
        </Link>
      </div>
    </main>
  )
}
