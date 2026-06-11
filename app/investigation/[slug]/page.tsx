import { notFound } from "next/navigation"
import Link from "next/link"
import { getAllInvestigations, getCatalogEntry, getInvestigation, verdictMeta } from "@/lib/data"
import { SiteHeader } from "@/components/site-header"
import { VerdictBadge, MetricBar } from "@/components/badges"
import { EvidenceExplorer } from "@/components/evidence-explorer"
import { KnowledgeGraph } from "@/components/knowledge-graph"
import { DossierPending } from "@/components/dossier-pending"
import { ArrowLeft, History, Users } from "lucide-react"

export function generateStaticParams() {
  return getAllInvestigations().map((i) => ({ slug: i.slug }))
}

export default async function InvestigationPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const item = getInvestigation(slug)

  // Topic is indexed in the catalog but not yet fully documented → pending view
  if (!item) {
    const entry = getCatalogEntry(slug)
    if (!entry) notFound()
    return <DossierPending entry={entry} />
  }

  const meta = verdictMeta[item.verdict]

  return (
    <main className="min-h-screen">
      <SiteHeader />

      {/* Dossier header */}
      <section className="relative border-b border-border">
        <div className="absolute inset-x-0 top-0 h-1.5" style={{ backgroundColor: item.coverColor }} aria-hidden />
        <div className="mx-auto max-w-5xl px-4 py-10 sm:px-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-3.5 w-3.5" /> Back to archive
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
              {item.category} · {item.era}
            </span>
            <VerdictBadge verdict={item.verdict} />
          </div>

          <h1 className="mt-4 text-balance text-3xl font-semibold leading-tight tracking-tight sm:text-5xl">
            {item.title}
          </h1>
          <p className="mt-3 max-w-2xl text-pretty text-lg text-muted-foreground">{item.subtitle}</p>

          <div className="mt-8 grid gap-4 sm:grid-cols-3">
            <ScorePanel label="Evidence score" value={`${item.evidenceScore}/100`} tone={meta.tone} bar={item.evidenceScore} />
            <ScorePanel label="Obscurity index" value={`${item.obscurity}/100`} bar={item.obscurity} />
            <div className="rounded-md border border-border bg-card p-4">
              <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">Current verdict</p>
              <p className="mt-2 text-sm font-medium" style={{ color: meta.tone }}>
                {meta.label}
              </p>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">{meta.desc}</p>
            </div>
          </div>
        </div>
      </section>

      <div className="mx-auto max-w-5xl space-y-14 px-4 py-12 sm:px-6">
        {/* Summary + background */}
        <section className="grid gap-8 md:grid-cols-2">
          <div>
            <SectionLabel>Summary</SectionLabel>
            <p className="mt-3 text-pretty leading-relaxed">{item.summary}</p>
          </div>
          <div>
            <SectionLabel>Background</SectionLabel>
            <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">{item.background}</p>
          </div>
        </section>

        {/* Evidence */}
        <section>
          <EvidenceExplorer claims={item.claims} sources={item.sources} />
        </section>

        {/* Timeline */}
        <section>
          <SectionLabel>Timeline</SectionLabel>
          <ol className="mt-5 space-y-0">
            {item.timeline.map((ev, idx) => (
              <li key={ev.id} className="relative grid grid-cols-[88px_1fr] gap-4 pb-6">
                <span className="pt-0.5 text-right font-mono text-xs text-primary tabular-nums">{ev.date}</span>
                <div className="relative border-l border-border pl-5">
                  <span className="absolute -left-[5px] top-1.5 h-2.5 w-2.5 rounded-full border-2 border-background bg-primary" />
                  <p className="text-sm font-medium leading-snug">{ev.label}</p>
                  <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{ev.detail}</p>
                  {idx === item.timeline.length - 1 ? null : null}
                </div>
              </li>
            ))}
          </ol>
        </section>

        {/* Graph */}
        <section>
          <SectionLabel>Entity graph</SectionLabel>
          <p className="mb-4 mt-1 text-sm text-muted-foreground">
            People, organizations, places, and concepts connected to this dossier.
          </p>
          <KnowledgeGraph nodes={item.graph.nodes} edges={item.graph.edges} />
        </section>

        {/* Revisions */}
        <section>
          <SectionLabel>Revision history</SectionLabel>
          <div className="mt-4 overflow-hidden rounded-md border border-border">
            {item.revisions.map((r) => (
              <div
                key={r.id}
                className="flex flex-col gap-1 border-b border-border bg-card px-4 py-3 last:border-b-0 sm:flex-row sm:items-center sm:gap-4"
              >
                <span className="flex items-center gap-2 font-mono text-xs text-primary">
                  <History className="h-3.5 w-3.5" /> v{r.version}
                </span>
                <span className="font-mono text-xs text-muted-foreground">{r.date}</span>
                <span className="font-mono text-xs text-muted-foreground">@{r.editor}</span>
                <span className="text-sm text-muted-foreground sm:ml-2">{r.summary}</span>
              </div>
            ))}
          </div>
          <p className="mt-3 flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
            <Users className="h-3.5 w-3.5" /> {item.contributors} contributors · last updated {item.lastUpdated}
          </p>
        </section>
      </div>
    </main>
  )
}

function SectionLabel({ children }: { children: React.ReactNode }) {
  return <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">{children}</h2>
}

function ScorePanel({
  label,
  value,
  bar,
  tone,
}: {
  label: string
  value: string
  bar: number
  tone?: string
}) {
  return (
    <div className="rounded-md border border-border bg-card p-4">
      <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground">{label}</p>
      <p className="mt-2 font-mono text-2xl font-semibold tabular-nums">{value}</p>
      <div className="mt-3">
        <MetricBar value={bar} tone={tone} />
      </div>
    </div>
  )
}
