"use client"

import { useEffect, useMemo, useRef, useState } from "react"
import { useRouter } from "next/navigation"
import { catalog, verdictMeta } from "@/lib/data"
import { Search, CornerDownLeft, FileClock, FileText } from "lucide-react"

export function CommandPalette({
  open,
  onClose,
}: {
  open: boolean
  onClose: () => void
}) {
  const router = useRouter()
  const [query, setQuery] = useState("")
  const [active, setActive] = useState(0)
  const inputRef = useRef<HTMLInputElement>(null)

  const results = useMemo(() => {
    const q = query.trim().toLowerCase()
    const list = !q
      ? [...catalog].sort((a, b) => b.obscurity - a.obscurity)
      : catalog.filter(
          (c) =>
            c.title.toLowerCase().includes(q) ||
            c.subtitle.toLowerCase().includes(q) ||
            c.category.toLowerCase().includes(q) ||
            c.summary.toLowerCase().includes(q) ||
            c.tags.some((t) => t.includes(q)),
        )
    return list.slice(0, 8)
  }, [query])

  useEffect(() => {
    if (open) {
      setQuery("")
      setActive(0)
      // focus after paint
      requestAnimationFrame(() => inputRef.current?.focus())
    }
  }, [open])

  useEffect(() => {
    setActive(0)
  }, [query])

  function go(slug: string) {
    onClose()
    router.push(`/investigation/${slug}`)
  }

  function onKeyDown(e: React.KeyboardEvent) {
    if (e.key === "ArrowDown") {
      e.preventDefault()
      setActive((a) => Math.min(a + 1, results.length - 1))
    } else if (e.key === "ArrowUp") {
      e.preventDefault()
      setActive((a) => Math.max(a - 1, 0))
    } else if (e.key === "Enter" && results[active]) {
      e.preventDefault()
      go(results[active].slug)
    } else if (e.key === "Escape") {
      onClose()
    }
  }

  if (!open) return null

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-background/70 p-4 pt-[12vh] backdrop-blur-sm"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-label="Search the archive"
    >
      <div
        className="w-full max-w-xl overflow-hidden rounded-lg border border-border bg-card shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center gap-3 border-b border-border px-4">
          <Search className="h-4 w-4 shrink-0 text-muted-foreground" />
          <input
            ref={inputRef}
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            onKeyDown={onKeyDown}
            placeholder="Search 60+ topics — Area 51, dicyanin glasses, ciphers…"
            className="w-full bg-transparent py-4 text-sm outline-none placeholder:text-muted-foreground"
          />
          <kbd className="hidden shrink-0 rounded border border-border px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground sm:block">
            ESC
          </kbd>
        </div>

        <div className="max-h-[52vh] overflow-y-auto p-2">
          {results.length === 0 ? (
            <div className="px-3 py-8 text-center text-sm text-muted-foreground">
              {"No records match \u201C"}
              {query}
              {"\u201D. Try a broader term."}
            </div>
          ) : (
            results.map((r, i) => (
              <button
                key={r.slug}
                onMouseEnter={() => setActive(i)}
                onClick={() => go(r.slug)}
                className={`flex w-full items-center gap-3 rounded-sm px-3 py-2.5 text-left transition-colors ${
                  i === active ? "bg-secondary" : ""
                }`}
              >
                <span className="h-7 w-1 shrink-0 rounded-full" style={{ backgroundColor: r.coverColor }} />
                <span className="min-w-0 flex-1">
                  <span className="flex items-center gap-2">
                    <span className="truncate text-sm font-medium">{r.title}</span>
                    <span
                      className="shrink-0 font-mono text-[10px] uppercase tracking-wider"
                      style={{ color: verdictMeta[r.verdict].tone }}
                    >
                      {verdictMeta[r.verdict].label}
                    </span>
                  </span>
                  <span className="block truncate font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
                    {r.category}
                  </span>
                </span>
                <span className="flex shrink-0 items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
                  {r.status === "full" ? (
                    <>
                      <FileText className="h-3 w-3" /> Dossier
                    </>
                  ) : (
                    <>
                      <FileClock className="h-3 w-3 text-chart-2" /> Indexed
                    </>
                  )}
                </span>
                {i === active && <CornerDownLeft className="h-3.5 w-3.5 shrink-0 text-muted-foreground" />}
              </button>
            ))
          )}
        </div>

        <div className="flex items-center justify-between border-t border-border px-4 py-2.5 font-mono text-[10px] uppercase tracking-wider text-muted-foreground">
          <span>{results.length} shown</span>
          <span className="flex items-center gap-2">
            <kbd className="rounded border border-border px-1 py-0.5">↑↓</kbd> navigate
            <kbd className="rounded border border-border px-1 py-0.5">↵</kbd> open
          </span>
        </div>
      </div>
    </div>
  )
}
