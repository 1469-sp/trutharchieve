import { SiteHeader } from "@/components/site-header"
import { ArchiveFeed } from "@/components/archive-feed"
import { getAllInvestigations, getCatalog, getCategories } from "@/lib/data"
import { ShieldCheck, Layers, ScrollText, FileClock } from "lucide-react"

export default function HomePage() {
  const dossiers = getAllInvestigations()
  const catalog = getCatalog()
  const categories = getCategories()

  const fullCount = catalog.filter((c) => c.status === "full").length
  const totalSources = dossiers.reduce((n, i) => n + i.sources.length, 0)
  const totalClaims = dossiers.reduce((n, i) => n + i.claims.length, 0)

  return (
    <main className="min-h-screen">
      <SiteHeader />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-border">
        <div className="absolute inset-0 grain opacity-60" aria-hidden />
        <div className="relative mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24">
          <span className="inline-flex items-center gap-2 rounded-sm border border-border px-3 py-1 font-mono text-[11px] uppercase tracking-[0.2em] text-muted-foreground">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-primary" />
            Open evidence archive · v0 build
          </span>
          <h1 className="mt-6 max-w-3xl text-balance text-4xl font-semibold leading-[1.05] tracking-tight sm:text-6xl">
            A forensic record of the internet&apos;s strangest unanswered questions.
          </h1>
          <p className="mt-5 max-w-2xl text-pretty text-base leading-relaxed text-muted-foreground sm:text-lg">
            We document obscure controversies the way an archivist would — separating documented facts from claims and
            myths, scoring every source, and tracking how each conclusion changed over time.
          </p>

          <div className="mt-10 grid max-w-2xl grid-cols-2 gap-4 sm:grid-cols-4">
            <Stat icon={Layers} label="Topics indexed" value={catalog.length} />
            <Stat icon={ScrollText} label="Full dossiers" value={fullCount} />
            <Stat icon={ShieldCheck} label="Claims tracked" value={totalClaims} />
            <Stat icon={FileClock} label="Sources cited" value={totalSources} />
          </div>
        </div>
      </section>

      {/* Feed */}
      <section className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <ArchiveFeed items={catalog} categories={categories} />
      </section>

      <footer className="border-t border-border">
        <div className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
          <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
            VERA·ARCHIVE — evidence over noise. Sources are summarized for demonstration; verify primary documents
            before citing.
          </p>
        </div>
      </footer>
    </main>
  )
}

function Stat({
  icon: Icon,
  label,
  value,
}: {
  icon: React.ComponentType<{ className?: string }>
  label: string
  value: string | number
}) {
  return (
    <div className="rounded-md border border-border bg-card/60 p-4">
      <Icon className="h-4 w-4 text-muted-foreground" />
      <p className="mt-3 font-mono text-2xl font-semibold tabular-nums">{value}</p>
      <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">{label}</p>
    </div>
  )
}
