"use client"

import { useEffect, useState } from "react"
import Link from "next/link"
import { FileSearch, Search } from "lucide-react"
import { CommandPalette } from "@/components/command-palette"

const nav = [
  { href: "/", label: "Archive" },
  { href: "/graph", label: "Knowledge Graph" },
  { href: "/methodology", label: "Methodology" },
]

export function SiteHeader() {
  const [open, setOpen] = useState(false)

  useEffect(() => {
    function onKey(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault()
        setOpen((o) => !o)
      }
    }
    window.addEventListener("keydown", onKey)
    return () => window.removeEventListener("keydown", onKey)
  }, [])

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-border bg-background/85 backdrop-blur">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex h-8 w-8 items-center justify-center rounded-sm border border-primary/50 bg-primary/10">
              <FileSearch className="h-4 w-4 text-primary" />
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-mono text-sm font-semibold tracking-tight">VERA·ARCHIVE</span>
              <span className="hidden font-mono text-[10px] uppercase tracking-[0.2em] text-muted-foreground sm:block">
                evidence over noise
              </span>
            </span>
          </Link>

          <div className="flex items-center gap-1 sm:gap-2">
            <button
              onClick={() => setOpen(true)}
              className="flex items-center gap-2 rounded-sm border border-border bg-card px-3 py-2 text-muted-foreground transition-colors hover:border-primary/50 hover:text-foreground"
              aria-label="Search the archive"
            >
              <Search className="h-3.5 w-3.5" />
              <span className="hidden font-mono text-[11px] uppercase tracking-wider md:inline">Search</span>
              <kbd className="hidden rounded border border-border px-1 py-0.5 font-mono text-[10px] md:inline">⌘K</kbd>
            </button>

            <nav className="hidden items-center gap-1 sm:flex">
              {nav.map((item) => (
                <Link
                  key={item.href}
                  href={item.href}
                  className="rounded-sm px-3 py-2 font-mono text-xs uppercase tracking-wider text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground"
                >
                  {item.label}
                </Link>
              ))}
            </nav>
          </div>
        </div>
      </header>

      <CommandPalette open={open} onClose={() => setOpen(false)} />
    </>
  )
}
