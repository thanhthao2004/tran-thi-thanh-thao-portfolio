"use client"

import { useState, useEffect } from "react"
import { X, Maximize2, ChevronLeft, ChevronRight } from "lucide-react"
import { experience, activities } from "@/lib/portfolio-data"
import { withBasePath } from "@/lib/site-config"

interface PreviewGalleryState {
  images: { src: string; caption: string }[]
  index: number
  parentTitle: string
}

export function ExperienceSection() {
  const [previewGallery, setPreviewGallery] = useState<PreviewGalleryState | null>(null)

  const currentImage = previewGallery ? previewGallery.images[previewGallery.index] : null

  const handlePrev = () => {
    setPreviewGallery((prev) =>
      prev
        ? {
            ...prev,
            index: (prev.index - 1 + prev.images.length) % prev.images.length,
          }
        : null
    )
  }

  const handleNext = () => {
    setPreviewGallery((prev) =>
      prev
        ? {
            ...prev,
            index: (prev.index + 1) % prev.images.length,
          }
        : null
    )
  }

  useEffect(() => {
    if (!previewGallery) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPreviewGallery(null)
      if (previewGallery.images.length > 1) {
        if (e.key === "ArrowLeft") {
          setPreviewGallery((prev) =>
            prev
              ? {
                  ...prev,
                  index: (prev.index - 1 + prev.images.length) % prev.images.length,
                }
              : null
          )
        } else if (e.key === "ArrowRight") {
          setPreviewGallery((prev) =>
            prev
              ? {
                  ...prev,
                  index: (prev.index + 1) % prev.images.length,
                }
              : null
          )
        }
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [previewGallery])

  return (
    <section id="experience" className="editorial-section scroll-mt-16">
      <div className="editorial-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="editorial-eyebrow mb-2">05 / Professional Experience</p>
            <h2 className="editorial-h2">Timeline &amp; Responsibilities</h2>
          </div>
          <p className="text-sm text-muted-foreground max-w-md">
            Practical experience spanning Business Analysis internship, structured software
            engineering training, and analytics mentoring.
          </p>
        </div>

        {/* Clean Scannable Timeline */}
        <div className="divide-y divide-border border-y border-border">
          {experience.map((exp) => (
            <div
              key={`${exp.company}-${exp.role}`}
              className="py-8 grid lg:grid-cols-12 gap-6 lg:gap-8 items-start"
            >
              {/* Left Rail: Organization, Dates, Type */}
              <div className="lg:col-span-4 space-y-1.5">
                <p className="font-mono text-xs uppercase tracking-wider text-accent">
                  {exp.company}
                </p>
                <h3 className="font-serif text-xl font-semibold text-foreground leading-snug">
                  {exp.role}
                </h3>
                <div className="flex flex-wrap items-center gap-2 pt-1 text-xs font-mono text-muted-foreground">
                  <span>{exp.duration}</span>
                  <span>·</span>
                  <span className="px-2 py-0.5 bg-secondary border border-border rounded-sm text-foreground">
                    {exp.type}
                  </span>
                </div>
              </div>

              {/* Right Rail: Evidence-based Contributions */}
              <div className="lg:col-span-8 space-y-4">
                <p className="text-sm sm:text-base text-foreground/90 leading-relaxed font-medium">
                  {exp.subtitle || exp.summary}
                </p>

                {exp.contributions.length > 0 && (
                  <ul className="space-y-2.5">
                    {exp.contributions.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm text-muted-foreground leading-relaxed"
                      >
                        <span className="font-mono text-accent mt-0.5 shrink-0">—</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {exp.subProjects && exp.subProjects.length > 0 && (
                  <div className="space-y-4 pt-1">
                    {exp.subProjects.map((sub) => (
                      <div
                        key={sub.name}
                        className="p-4 sm:p-5 bg-secondary/35 border border-border rounded-sm space-y-2.5"
                      >
                        <div>
                          <h4 className="font-serif text-base font-semibold text-foreground">
                            {sub.name}
                          </h4>
                          <p className="font-mono text-[11px] text-accent mt-0.5">{sub.context}</p>
                        </div>
                        <ul className="space-y-2">
                          {sub.highlights.map((hl) => (
                            <li
                              key={hl}
                              className="flex items-start gap-2.5 text-sm text-muted-foreground leading-relaxed"
                            >
                              <span className="font-mono text-accent mt-0.5 shrink-0">—</span>
                              <span>{hl}</span>
                            </li>
                          ))}
                        </ul>
                        {sub.images && sub.images.length > 0 && (
                          <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 pt-2">
                            {sub.images.map((img, idx) => (
                              <button
                                key={img.src}
                                type="button"
                                onClick={() =>
                                  setPreviewGallery({
                                    images: sub.images!,
                                    index: idx,
                                    parentTitle: sub.name,
                                  })
                                }
                                className="group relative aspect-[16/10] rounded-sm overflow-hidden border border-border bg-secondary text-left"
                                aria-label={`View photo: ${img.caption}`}
                              >
                                {/* eslint-disable-next-line @next/next/no-img-element */}
                                <img
                                  src={withBasePath(img.src)}
                                  alt={img.caption}
                                  className="w-full h-full object-cover object-top group-hover:scale-[1.02] transition-transform duration-300"
                                />
                                <span className="absolute bottom-1.5 right-1.5 p-1 rounded-sm bg-background/90 border border-border text-foreground opacity-90">
                                  <Maximize2 className="h-3 w-3" />
                                </span>
                              </button>
                            ))}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                <div className="flex flex-wrap gap-2 pt-1">
                  {exp.tags.map((tag) => (
                    <span
                      key={tag}
                      className="font-mono text-[11px] px-2.5 py-1 bg-secondary/70 border border-border rounded-sm text-muted-foreground"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Compact Community & Leadership Activities */}
        <div className="mt-12">
          <p className="font-mono text-xs uppercase tracking-wider text-accent mb-4">
            Activities &amp; Community Leadership
          </p>
          <div className="grid md:grid-cols-2 gap-6">
            {activities.map((act) => (
              <div
                key={act.organization}
                className="bg-card border border-border rounded-sm p-5 flex flex-col justify-between gap-4"
              >
                <div>
                  <div className="flex items-baseline justify-between gap-3 mb-1">
                    <h4 className="font-serif text-lg font-semibold text-foreground">
                      {act.role}
                    </h4>
                    <span className="font-mono text-xs text-muted-foreground shrink-0">
                      {act.duration}
                    </span>
                  </div>
                  <p className="text-xs font-mono text-accent mb-2.5">{act.organization}</p>
                  <p className="text-sm text-muted-foreground leading-relaxed">{act.summary}</p>
                </div>

                {act.images && act.images.length > 0 && (
                  <div className="grid grid-cols-2 gap-3">
                    {act.images.map((img, idx) => (
                      <button
                        key={img.src}
                        type="button"
                        onClick={() =>
                          setPreviewGallery({
                            images: act.images!,
                            index: idx,
                            parentTitle: `${act.organization} — ${act.role}`,
                          })
                        }
                        className="group relative aspect-[16/10] rounded-sm overflow-hidden border border-border bg-secondary text-left"
                        aria-label={`View photo: ${img.caption}`}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={withBasePath(img.src)}
                          alt={img.caption}
                          className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-300"
                        />
                        <span className="absolute bottom-1.5 right-1.5 p-1 rounded-sm bg-background/90 border border-border text-foreground opacity-90">
                          <Maximize2 className="h-3 w-3" />
                        </span>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Photo Preview Modal */}
      {previewGallery && currentImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={currentImage.caption}
          className="fixed inset-0 z-[100] bg-black/75 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4"
          onClick={() => setPreviewGallery(null)}
        >
          <div
            className="bg-card border border-border rounded-sm max-w-[95vw] xl:max-w-7xl w-full max-h-[92vh] flex flex-col overflow-hidden shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-4 py-3 border-b border-border flex items-center justify-between gap-4 shrink-0">
              <div className="min-w-0">
                <p className="font-mono text-[11px] uppercase tracking-wider text-accent truncate">
                  {previewGallery.parentTitle}
                </p>
                <p className="text-sm font-medium text-foreground">{currentImage.caption}</p>
              </div>
              <button
                type="button"
                onClick={() => setPreviewGallery(null)}
                aria-label="Close photo preview"
                className="p-1.5 rounded-sm border border-border hover:bg-secondary shrink-0"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="bg-secondary/30 p-2 sm:p-4 flex items-center justify-center overflow-auto flex-1">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={withBasePath(currentImage.src)}
                alt={currentImage.caption}
                className="max-h-[76vh] w-full object-contain rounded-sm"
              />
            </div>
            {previewGallery.images.length > 1 && (
              <div className="px-4 py-3 border-t border-border bg-secondary/40 flex items-center justify-between gap-3 shrink-0">
                <span className="font-mono text-xs text-muted-foreground">
                  Use arrow keys or buttons to navigate
                </span>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handlePrev}
                    className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-mono border border-border rounded-sm bg-card hover:bg-secondary"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                    Prev
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-mono border border-border rounded-sm bg-card hover:bg-secondary"
                  >
                    Next
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                  <span className="font-mono text-xs text-muted-foreground">
                    {previewGallery.index + 1} / {previewGallery.images.length}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </section>
  )
}
