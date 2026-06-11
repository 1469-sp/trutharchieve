import { SiteHeader } from "@/components/site-header"
import { claimTypeMeta, verdictMeta, reliabilityMeta } from "@/lib/data"
import { ClaimBadge, VerdictBadge } from "@/components/badges"
import { Scale, Database, GitCompare, ShieldAlert } from "lucide-react"
import type { ClaimType, Verdict } from "@/lib/data"

const principles = [
  {
    icon: Scale,
    title: "Separate fact, claim, and myth",
    body: "Every statement is labeled by epistemic status. A documented fact and an unsupported claim never share the same visual weight.",
  },
  {
    icon: Database,
    title: "Score every source",
    body: "Sources are ranked from primary documents down to anonymous or unverified material, so readers can weigh evidence directly.",
  },
  {
    icon: GitCompare,
    title: "Track every revision",
    body: "Conclusions change as evidence emerges. Each dossier keeps a versioned history of what changed, when, and why.",
  },
  {
    icon: ShieldAlert,
    title: "Default to uncertainty",
    body: "When evidence is thin, the verdict says so. We would rather mark something inconclusive than overstate a conclusion.",
  },
]

export default function MethodologyPage() {
  return (
    <main className="min-h-screen">
      <SiteHeader />
      <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
          How the archive works
        </span>
        <h1 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">Methodology</h1>
        <p className="mt-3 text-pretty leading-relaxed text-muted-foreground">
          Vera Archive documents obscure controversies the way a careful researcher would. These are the rules that keep
          the record honest.
        </p>

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          {principles.map((p) => (
            <div key={p.title} className="rounded-md border border-border bg-card p-5">
              <p.icon className="h-5 w-5 text-primary" />
              <h2 className="mt-4 text-base font-semibold">{p.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{p.body}</p>
            </div>
          ))}
        </div>

        <section className="mt-12">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">Claim labels</h2>
          <div className="mt-4 space-y-2">
            {(Object.keys(claimTypeMeta) as ClaimType[]).map((t) => (
              <div key={t} className="flex items-center gap-3 rounded-md border border-border bg-card px-4 py-3">
                <ClaimBadge type={t} />
                <span className="text-sm text-muted-foreground">{describeClaim(t)}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-10">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">Verdict scale</h2>
          <div className="mt-4 space-y-2">
            {(Object.keys(verdictMeta) as Verdict[]).map((v) => (
              <div key={v} className="flex items-center gap-3 rounded-md border border-border bg-card px-4 py-3">
                <VerdictBadge verdict={v} />
                <span className="text-sm text-muted-foreground">{verdictMeta[v].desc}</span>
              </div>
            ))}
          </div>
        </section>

        <section className="mt-10">
          <h2 className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
            Source reliability ranks
          </h2>
          <div className="mt-4 space-y-2">
            {Object.entries(reliabilityMeta)
              .sort((a, b) => b[1].rank - a[1].rank)
              .map(([key, val]) => (
                <div key={key} className="flex items-center gap-3 rounded-md border border-border bg-card px-4 py-3">
                  <div className="flex items-center gap-0.5">
                    {Array.from({ length: 5 }).map((_, i) => (
                      <span
                        key={i}
                        className="h-1.5 w-4 rounded-full"
                        style={{ backgroundColor: i < val.rank ? "var(--primary)" : "var(--secondary)" }}
                      />
                    ))}
                  </div>
                  <span className="font-mono text-xs uppercase tracking-wider">{val.label}</span>
                </div>
              ))}
          </div>
        </section>

        <p className="mt-12 rounded-md border border-dashed border-border p-4 font-mono text-[11px] leading-relaxed text-muted-foreground">
          Note: this build seeds the archive with curated, summarized examples to demonstrate the platform. Always
          consult the cited primary documents before relying on any conclusion.
        </p>
      </div>
    </main>
  )
}

function describeClaim(t: ClaimType): string {
  switch (t) {
    case "fact":
      return "Supported by primary or corroborated sources."
    case "claim":
      return "Asserted but not yet conclusively established."
    case "opinion":
      return "Interpretation or analysis, not a factual assertion."
    case "disputed":
      return "Credible sources disagree."
    case "debunked":
      return "Contradicted by the available evidence."
  }
}
