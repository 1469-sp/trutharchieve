import type { Verdict, ClaimType } from "@/lib/data"
import { verdictMeta, claimTypeMeta } from "@/lib/data"
import { cn } from "@/lib/utils"

export function VerdictBadge({
  verdict,
  className,
}: {
  verdict: Verdict
  className?: string
}) {
  const meta = verdictMeta[verdict]
  return (
    <span
      className={cn(
        "inline-flex items-center gap-1.5 rounded-sm border px-2 py-0.5 font-mono text-[11px] uppercase tracking-wider",
        className,
      )}
      style={{ borderColor: meta.tone, color: meta.tone }}
    >
      <span className="h-1.5 w-1.5 rounded-full" style={{ backgroundColor: meta.tone }} />
      {meta.label}
    </span>
  )
}

export function ClaimBadge({ type }: { type: ClaimType }) {
  const meta = claimTypeMeta[type]
  return (
    <span
      className="inline-flex items-center rounded-sm px-1.5 py-0.5 font-mono text-[10px] uppercase tracking-wider"
      style={{ color: meta.tone, backgroundColor: "color-mix(in oklch, " + meta.tone + " 14%, transparent)" }}
    >
      {meta.label}
    </span>
  )
}

export function MetricBar({ value, tone }: { value: number; tone?: string }) {
  return (
    <div className="h-1.5 w-full overflow-hidden rounded-full bg-secondary">
      <div
        className="h-full rounded-full transition-all"
        style={{ width: `${value}%`, backgroundColor: tone ?? "var(--primary)" }}
      />
    </div>
  )
}
