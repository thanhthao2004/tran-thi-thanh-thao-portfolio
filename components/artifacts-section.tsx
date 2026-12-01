"use client"

import { useState, useEffect, useMemo, useCallback } from "react"
import Link from "next/link"
import {
  Maximize2,
  X,
  ChevronLeft,
  ChevronRight,
  ArrowRight,
  FolderKanban,
  ShieldAlert,
} from "lucide-react"
import {
  artifacts,
  artifactCategories,
  caseStudies,
  type ArtifactCategory,
  type ArtifactItem,
} from "@/lib/portfolio-data"
import { ArtifactVisual } from "@/components/artifact-visuals"
import { cn } from "@/lib/utils"

export function ArtifactsSection() {
  const [selectedCategory, setSelectedCategory] = useState<ArtifactCategory>("All")
  const [selectedProject, setSelectedProject] = useState<string>("all")
  const [activeArtifact, setActiveArtifact] = useState<ArtifactItem | null>(null)

  const filteredArtifacts = useMemo(() => {
    return artifacts.filter((item) => {
      const matchesCat = selectedCategory === "All" || item.category === selectedCategory
      const matchesProj = selectedProject === "all" || item.projectSlug === selectedProject
      return matchesCat && matchesProj
    })
  }, [selectedCategory, selectedProject])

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
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-4 mb-8">
          <div>
            <p className="editorial-eyebrow mb-2">04 / BA Artifact Showcase</p>
            <h2 className="editorial-h2">Tangible Business Analysis Deliverables</h2>
          </div>
          <div className="inline-flex items-start gap-2 max-w-md px-3.5 py-2.5 bg-card border border-border rounded-sm text-xs text-muted-foreground">
            <ShieldAlert className="h-4 w-4 text-accent shrink-0 mt-0.5" />
            <span>
              Original company and client documents are confidential. Samples below are{" "}
              <strong className="text-foreground font-medium">
                anonymized illustrative representations
              </strong>{" "}
              of how I structure deliverables.
            </span>
          </div>
        </div>

        {/* Filter Bar: Project + Category */}
        <div className="bg-card border border-border rounded-sm p-4 mb-8 space-y-4">
          {/* Project filter */}
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1.5 font-mono text-[11px] uppercase tracking-wider text-muted-foreground mr-2">
              <FolderKanban className="h-3.5 w-3.5 text-accent" />
              Project:
            </span>
            <button
              type="button"
              onClick={() => setSelectedProject("all")}
              className={cn(
                "px-3 py-1 text-xs rounded-sm border transition-colors",
                selectedProject === "all"
                  ? "bg-primary text-primary-foreground border-primary"
                  : "bg-background text-muted-foreground border-border hover:text-foreground"
              )}
            >
              All Projects ({artifacts.length})
            </button>
            {caseStudies.map((cs) => (
              <button
                key={cs.slug}
                type="button"
                onClick={() => setSelectedProject(cs.slug)}
                className={cn(
                  "px-3 py-1 text-xs rounded-sm border transition-colors",
                  selectedProject === cs.slug
                    ? "bg-primary text-primary-foreground border-primary"
                    : "bg-background text-muted-foreground border-border hover:text-foreground"
                )}
              >
                {cs.code}: {cs.title}
              </button>
            ))}
          </div>

          {/* Category filter */}
          <div className="flex flex-wrap items-center gap-1.5 pt-3 border-t border-border">
            {artifactCategories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={cn(
                  "px-2.5 py-1 text-xs rounded-sm transition-colors",
                  selectedCategory === cat
                    ? "bg-secondary text-foreground font-medium border border-accent/50"
                    : "text-muted-foreground hover:text-foreground hover:bg-secondary/60 border border-transparent"
                )}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* Empty State */}
        {filteredArtifacts.length === 0 ? (
          <div className="bg-card border border-border rounded-sm p-10 text-center">
            <p className="text-sm text-muted-foreground mb-3">
              No artifacts match that specific project and category combination.
            </p>
            <button
              type="button"
              onClick={() => {
                setSelectedCategory("All")
                setSelectedProject("all")
              }}
              className="px-4 py-2 text-xs font-medium rounded-sm bg-primary text-primary-foreground"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredArtifacts.map((artifact) => (
              <article
                key={artifact.id}
                className="bg-card border border-border rounded-sm flex flex-col justify-between overflow-hidden hover:border-accent/60 transition-colors"
              >
                <div>
                  {/* Visual Preview Thumbnail */}
                  <button
                    type="button"
                    onClick={() => setActiveArtifact(artifact)}
                    className="w-full text-left block border-b border-border bg-secondary/20 relative group focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                    aria-label={`Inspect ${artifact.title}`}
                  >
                    <div className="h-52 overflow-hidden pointer-events-none">
                      <ArtifactVisual type={artifact.visualType} compact />
                    </div>
                    <div className="absolute inset-0 bg-foreground/0 group-hover:bg-foreground/5 transition-colors flex items-end justify-end p-2.5">
                      <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-sm bg-background/95 border border-border text-[11px] font-mono text-foreground shadow-sm">
                        <Maximize2 className="h-3 w-3 text-accent" />
                        Inspect
                      </span>
                    </div>
                  </button>

                  {/* Metadata & Description */}
                  <div className="p-5">
                    <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-accent">
                        {artifact.category}
                      </span>
                      <span className="font-mono text-[10px] px-1.5 py-0.5 rounded-sm bg-secondary text-muted-foreground border border-border">
                        {artifact.badgeLabel}
                      </span>
                    </div>

                    <h3 className="font-serif text-lg font-semibold text-foreground leading-snug mb-2">
                      {artifact.title}
                    </h3>

                    <p className="text-xs text-muted-foreground leading-relaxed mb-3">
                      {artifact.purpose}
                    </p>
                  </div>
                </div>

                <div className="px-5 py-3 border-t border-border bg-secondary/25 flex items-center justify-between gap-2 text-xs">
                  <Link
                    href={`/case-studies/${artifact.projectSlug}`}
                    className="text-muted-foreground hover:text-foreground truncate"
                  >
                    {artifact.projectName}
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
        )}
      </div>

      {/* Modal Viewer */}
      {activeArtifact && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="artifact-modal-title"
          className="fixed inset-0 z-50 bg-foreground/60 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setActiveArtifact(null)}
        >
          <div
            className="bg-card border border-border rounded-sm w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="px-5 py-4 border-b border-border flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <span className="font-mono text-xs uppercase tracking-wider text-accent">
                    {activeArtifact.category}
                  </span>
                  <span className="text-border">·</span>
                  <span className="font-mono text-[11px] px-2 py-0.5 rounded-sm bg-secondary border border-border text-muted-foreground">
                    {activeArtifact.badgeLabel}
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

            {/* Modal Body */}
            <div className="overflow-y-auto p-5 sm:p-6 space-y-6">
              <div className="border border-border rounded-sm overflow-hidden bg-background">
                <ArtifactVisual type={activeArtifact.visualType} compact={false} />
              </div>

              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-accent mb-2">
                    Purpose &amp; Context
                  </p>
                  <p className="text-sm text-foreground/90 leading-relaxed mb-2">
                    {activeArtifact.purpose}
                  </p>
                  <p className="text-xs text-muted-foreground leading-relaxed">
                    {activeArtifact.context}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-accent mb-2">
                    What This Artifact Demonstrates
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

            {/* Modal Footer: Prev / Next + Case Study Link */}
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
                href={`/case-studies/${activeArtifact.projectSlug}`}
                onClick={() => setActiveArtifact(null)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:text-accent transition-colors"
              >
                View {activeArtifact.projectName} Case Study
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
