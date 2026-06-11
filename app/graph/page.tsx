import { SiteHeader } from "@/components/site-header"
import { KnowledgeGraph } from "@/components/knowledge-graph"
import { getCatalog, getCategories } from "@/lib/data"
import type { GraphNode, GraphEdge } from "@/lib/data"
import Link from "next/link"

export default function GraphPage() {
  const items = getCatalog()
  const categories = getCategories()

  // Build a cross-archive graph: a hub per category, each topic linked to its hub.
  const nodes: GraphNode[] = []
  const edges: GraphEdge[] = []

  categories.forEach((cat) => {
    nodes.push({ id: `cat-${cat}`, label: cat, kind: "concept" })
  })
  // Cap topic nodes so the map stays legible; full list is below.
  items.slice(0, 28).forEach((item) => {
    const topicId = `topic-${item.slug}`
    nodes.push({ id: topicId, label: item.title, kind: "topic" })
    edges.push({ from: `cat-${item.category}`, to: topicId, relation: "contains" })
  })

  return (
    <main className="min-h-screen">
      <SiteHeader />
      <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6">
        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted-foreground">
          Cross-archive map
        </span>
        <h1 className="mt-3 text-balance text-3xl font-semibold tracking-tight sm:text-4xl">Knowledge Graph</h1>
        <p className="mt-3 max-w-2xl text-pretty leading-relaxed text-muted-foreground">
          The archive&apos;s {items.length} indexed topics, clustered by category. Hover a node to trace its
          connections, then open any topic for its full entity graph.
        </p>

        <div className="mt-8">
          <KnowledgeGraph nodes={nodes} edges={edges} height={460} />
        </div>

        <div className="mt-10 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {items.map((item) => (
            <Link
              key={item.slug}
              href={`/investigation/${item.slug}`}
              className="rounded-md border border-border bg-card p-4 transition-colors hover:border-primary/50"
            >
              <span className="h-1.5 w-8 rounded-full" style={{ display: "block", backgroundColor: item.coverColor }} />
              <p className="mt-3 text-sm font-medium">{item.title}</p>
              <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                {item.category}
                {item.status === "full" ? " · full dossier" : " · indexed"}
              </p>
            </Link>
          ))}
        </div>
      </div>
    </main>
  )
}
