"use client"

import { useState, useEffect, useMemo, useCallback } from "react"
import Link from "next/link"
import { Maximize2, X, ChevronLeft, ChevronRight, ArrowRight, FileCheck2 } from "lucide-react"
import {
  artifacts,
  artifactCategories,
  lakehouseCaseStudy,
  type ArtifactCategory,
  type ArtifactItem,
} from "@/lib/portfolio-data"
import { ArtifactVisual } from "@/components/artifact-visuals"
import { cn } from "@/lib/utils"

export function ArtifactsSection() {
  const [selectedCategory, setSelectedCategory] = useState<ArtifactCategory>("All")
  const [activeArtifact, setActiveArtifact] = useState<ArtifactItem | null>(null)

  const filteredArtifacts = useMemo(() => {
    return artifacts.filter(
      (item) => selectedCategory === "All" || item.category === selectedCategory
    )
  }, [selectedCategory])

  const activeIndex = activeArtifact
    ? filteredArtifacts.findIndex((a) => a.id === activeArtifact.id)
    : -1

  const handlePrev = useCallback(() => {
    if (filteredArtifacts.length === 0 || activeIndex === -1) return
    const prevIdx = (activeIndex - 1 + filteredArtifacts.length) % filteredArtifacts.length
    setActiveArtifact(filteredArtifacts[prevIdx])
  }, [filteredArtifacts, activeIndex])

  const handleNext = useCallback(() => {
    if (filteredArtifacts.length === 0 || activeIndex === -1) return
    const nextIdx = (activeIndex + 1) % filteredArtifacts.length
    setActiveArtifact(filteredArtifacts[nextIdx])
  }, [filteredArtifacts, activeIndex])

  useEffect(() => {
    if (!activeArtifact) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setActiveArtifact(null)
      if (e.key === "ArrowLeft") handlePrev()
      if (e.key === "ArrowRight") handleNext()
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [activeArtifact, handlePrev, handleNext])

  return (
    <section id="artifacts" className="editorial-section scroll-mt-16 bg-secondary/35">
      <div className="editorial-container">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
          <div>
            <p className="editorial-eyebrow mb-2">04 / Thesis Artifacts</p>
            <h2 className="editorial-h2">System Analysis &amp; Implementation Artifacts</h2>
          </div>
          <div className="inline-flex items-start gap-2 max-w-md px-3.5 py-2.5 bg-card border border-border rounded-sm text-xs text-muted-foreground">
            <FileCheck2 className="h-4 w-4 text-accent shrink-0 mt-0.5" />
            <span>
              Original diagrams, tables, and UI screenshots extracted directly from the{" "}
              <strong className="text-foreground font-medium">
                Multi-tenant Lakehouse Platform
              </strong>{" "}
              SRS/FRS &amp; architecture documentation.
            </span>
          </div>
        </div>

        {/* Category Filter Bar */}
        <div className="bg-card border border-border rounded-sm p-3.5 mb-8 flex flex-wrap items-center gap-1.5">
          {artifactCategories.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={cn(
                "px-3 py-1.5 text-xs rounded-sm transition-colors",
                selectedCategory === cat
                  ? "bg-primary text-primary-foreground font-medium"
                  : "text-muted-foreground hover:text-foreground hover:bg-secondary/60"
              )}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredArtifacts.map((artifact) => (
            <article
              key={artifact.id}
              className="bg-card border border-border rounded-sm flex flex-col justify-between overflow-hidden hover:border-accent/60 transition-colors"
            >
              <div>
                <button
                  type="button"
                  onClick={() => setActiveArtifact(artifact)}
                  className="w-full text-left block border-b border-border bg-secondary/20 relative group focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  aria-label={`Inspect ${artifact.title}`}
                >
                  <div className="h-52 overflow-hidden pointer-events-none">
                    <ArtifactVisual artifact={artifact} compact />
                  </div>
                  <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/5 transition-colors flex items-end justify-end p-2.5">
                    <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-sm bg-background/95 border border-border text-[11px] font-mono text-foreground shadow-sm">
                      <Maximize2 className="h-3 w-3 text-accent" />
                      Inspect
                    </span>
                  </div>
                </button>

                <div className="p-5">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                    <span className="font-mono text-[11px] uppercase tracking-wider text-accent">
                      {artifact.category}
                    </span>
                    <span className="font-mono text-[10px] px-1.5 py-0.5 rounded-sm bg-secondary text-muted-foreground border border-border">
                      {artifact.sourceTag}
                    </span>
                  </div>

                  <h3 className="font-serif text-lg font-semibold text-foreground leading-snug mb-2">
                    {artifact.title}
                  </h3>

                  <p className="text-xs text-muted-foreground leading-relaxed">{artifact.purpose}</p>
                </div>
              </div>

              <div className="px-5 py-3 border-t border-border bg-secondary/25 flex items-center justify-between gap-2 text-xs">
                <Link
                  href={`/case-studies/${lakehouseCaseStudy.slug}`}
                  className="text-muted-foreground hover:text-foreground truncate"
                >
                  Lakehouse Thesis Case Study
                </Link>
                <button
                  type="button"
                  onClick={() => setActiveArtifact(artifact)}
                  className="font-mono text-accent hover:underline shrink-0"
                >
                  Open →
                </button>
              </div>
            </article>
          ))}
        </div>
      </div>

      {/* Modal Viewer */}
      {activeArtifact && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="artifact-modal-title"
          className="fixed inset-0 z-50 bg-foreground/65 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setActiveArtifact(null)}
        >
          <div
            className="bg-card border border-border rounded-sm w-full max-w-5xl max-h-[92vh] flex flex-col overflow-hidden shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-5 py-4 border-b border-border flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="font-mono text-xs uppercase tracking-wider text-accent">
                    {activeArtifact.category}
                  </span>
                  <span className="text-border">·</span>
                  <span className="font-mono text-[11px] px-2 py-0.5 rounded-sm bg-secondary border border-border text-muted-foreground">
                    {activeArtifact.sourceTag}
                  </span>
                </div>
                <h3
                  id="artifact-modal-title"
                  className="font-serif text-xl sm:text-2xl font-semibold text-foreground"
                >
                  {activeArtifact.title}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setActiveArtifact(null)}
                aria-label="Close artifact viewer"
                className="p-2 rounded-sm border border-border text-muted-foreground hover:text-foreground hover:bg-secondary transition-colors"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="overflow-y-auto p-5 sm:p-6 space-y-6">
              <div className="border border-border rounded-sm overflow-hidden bg-background">
                <ArtifactVisual artifact={activeArtifact} compact={false} />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-accent mb-2">
                    Purpose &amp; Role in System
                  </p>
                  <p className="text-sm text-foreground/90 leading-relaxed">
                    {activeArtifact.purpose}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-accent mb-2">
                    Key Details
                  </p>
                  <ul className="space-y-1.5 text-sm text-muted-foreground">
                    {activeArtifact.highlights.map((h) => (
                      <li key={h} className="flex items-start gap-2">
                        <span className="font-mono text-accent mt-0.5">—</span>
                        <span>{h}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="px-5 py-3.5 border-t border-border bg-secondary/40 flex flex-wrap items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={handlePrev}
                  className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-mono border border-border rounded-sm bg-card hover:bg-secondary transition-colors"
                >
                  <ChevronLeft className="h-3.5 w-3.5" />
                  Previous
                </button>
                <button
                  type="button"
                  onClick={handleNext}
                  className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-mono border border-border rounded-sm bg-card hover:bg-secondary transition-colors"
                >
                  Next
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
                <span className="font-mono text-xs text-muted-foreground ml-1">
                  {activeIndex + 1} / {filteredArtifacts.length}
                </span>
              </div>

              <Link
                href={`/case-studies/${lakehouseCaseStudy.slug}`}
                onClick={() => setActiveArtifact(null)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:text-accent transition-colors"
              >
                Read Full Lakehouse Case Study
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
