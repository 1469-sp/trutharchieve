import Link from "next/link"
import type { CatalogEntry } from "@/lib/data"
import { verdictMeta } from "@/lib/data"
import { VerdictBadge, MetricBar } from "@/components/badges"
import { Users, GitBranch, FileText, FileClock } from "lucide-react"

export function InvestigationCard({ item }: { item: CatalogEntry }) {
  const isStub = item.status === "stub"
  return (
    <Link
      href={`/investigation/${item.slug}`}
      className="group relative flex flex-col overflow-hidden rounded-md border border-border bg-card transition-colors hover:border-primary/50"
    >
      <div className="relative h-1.5 w-full" style={{ backgroundColor: item.coverColor }} />
      <div className="flex flex-1 flex-col gap-4 p-5">
        <div className="flex items-center justify-between gap-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground">
            {item.category}
          </span>
          <VerdictBadge verdict={item.verdict} />
        </div>

        <div className="space-y-1.5">
          <h3 className="text-pretty text-lg font-semibold leading-tight transition-colors group-hover:text-primary">
            {item.title}
          </h3>
          <p className="text-pretty text-sm leading-relaxed text-muted-foreground line-clamp-2">{item.subtitle}</p>
        </div>

        <div className="mt-auto space-y-3 pt-2">
          <div className="space-y-1.5">
            <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
              <span>Evidence score</span>
              <span className="text-foreground">{item.evidenceScore}/100</span>
            </div>
            <MetricBar value={item.evidenceScore} tone={verdictMeta[item.verdict].tone} />
          </div>

          <div className="flex items-center gap-4 border-t border-border pt-3 font-mono text-[11px] text-muted-foreground">
            {isStub ? (
              <span className="flex items-center gap-1.5 text-chart-2">
                <FileClock className="h-3.5 w-3.5" /> Indexed
              </span>
            ) : (
              <>
                <span className="flex items-center gap-1.5">
                  <FileText className="h-3.5 w-3.5" /> {item.sourceCount}
                </span>
                <span className="flex items-center gap-1.5">
                  <GitBranch className="h-3.5 w-3.5" /> {item.claimCount}
                </span>
                <span className="flex items-center gap-1.5">
                  <Users className="h-3.5 w-3.5" /> {item.contributors}
                </span>
              </>
            )}
            <span className="ml-auto">{item.era}</span>
          </div>
        </div>
      </div>
    </Link>
  )
}
