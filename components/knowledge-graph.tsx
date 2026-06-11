"use client"

import { useState } from "react"
import type { GraphNode, GraphEdge } from "@/lib/data"

const kindColor: Record<GraphNode["kind"], string> = {
  topic: "var(--primary)",
  person: "var(--chart-2)",
  org: "var(--accent)",
  place: "var(--chart-2)",
  concept: "var(--muted-foreground)",
}

// Deterministic radial layout so server & client agree.
function layout(nodes: GraphNode[], width: number, height: number) {
  const cx = width / 2
  const cy = height / 2
  const radius = Math.min(width, height) * 0.36
  return nodes.map((n, i) => {
    if (i === 0) return { ...n, x: cx, y: cy }
    const angle = ((i - 1) / Math.max(1, nodes.length - 1)) * Math.PI * 2
    return { ...n, x: cx + radius * Math.cos(angle), y: cy + radius * Math.sin(angle) }
  })
}

export function KnowledgeGraph({
  nodes,
  edges,
  height = 360,
}: {
  nodes: GraphNode[]
  edges: GraphEdge[]
  height?: number
}) {
  const width = 640
  const positioned = layout(nodes, width, height)
  const byId = Object.fromEntries(positioned.map((n) => [n.id, n]))
  const [hover, setHover] = useState<string | null>(null)

  return (
    <div className="overflow-hidden rounded-md border border-border bg-card">
      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="h-auto w-full"
        role="img"
        aria-label="Knowledge graph of related entities"
      >
        {edges.map((e, i) => {
          const a = byId[e.from]
          const b = byId[e.to]
          if (!a || !b) return null
          const active = hover === e.from || hover === e.to
          const mx = (a.x + b.x) / 2
          const my = (a.y + b.y) / 2
          return (
            <g key={i}>
              <line
                x1={a.x}
                y1={a.y}
                x2={b.x}
                y2={b.y}
                stroke={active ? "var(--primary)" : "var(--border)"}
                strokeWidth={active ? 1.5 : 1}
              />
              <text
                x={mx}
                y={my - 4}
                textAnchor="middle"
                className="fill-muted-foreground font-mono"
                fontSize="8"
                opacity={active ? 1 : 0.5}
              >
                {e.relation}
              </text>
            </g>
          )
        })}

        {positioned.map((n) => {
          const active = hover === n.id
          return (
            <g
              key={n.id}
              onMouseEnter={() => setHover(n.id)}
              onMouseLeave={() => setHover(null)}
              className="cursor-pointer"
            >
              <circle
                cx={n.x}
                cy={n.y}
                r={active ? 8 : 6}
                fill={kindColor[n.kind]}
                stroke="var(--background)"
                strokeWidth={2}
              />
              <text
                x={n.x}
                y={n.y - 12}
                textAnchor="middle"
                className="fill-foreground font-mono"
                fontSize="10"
                fontWeight={active ? 700 : 400}
              >
                {n.label}
              </text>
            </g>
          )
        })}
      </svg>

      <div className="flex flex-wrap items-center gap-3 border-t border-border px-4 py-3 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
        {Object.entries(kindColor).map(([kind, color]) => (
          <span key={kind} className="flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: color }} />
            {kind}
          </span>
        ))}
      </div>
    </div>
  )
}
