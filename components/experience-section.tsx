"use client"

import { useState, useEffect } from "react"
import { X, Maximize2 } from "lucide-react"
import { experience, activities } from "@/lib/portfolio-data"
import { withBasePath } from "@/lib/site-config"

export function ExperienceSection() {
  const [previewImage, setPreviewImage] = useState<{ src: string; caption: string } | null>(null)

  useEffect(() => {
    if (!previewImage) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setPreviewImage(null)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [previewImage])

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
                            {sub.images.map((img) => (
                              <button
                                key={img.src}
                                type="button"
                                onClick={() => setPreviewImage(img)}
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
                    {act.images.map((img) => (
                      <button
                        key={img.src}
                        type="button"
                        onClick={() => setPreviewImage(img)}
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
      {previewImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={previewImage.caption}
          className="fixed inset-0 z-[100] bg-black/75 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4"
          onClick={() => setPreviewImage(null)}
        >
          <div
            className="bg-card border border-border rounded-sm max-w-[95vw] xl:max-w-7xl w-full max-h-[92vh] flex flex-col overflow-hidden shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-4 py-3 border-b border-border flex items-center justify-between gap-4 shrink-0">
              <p className="text-sm font-medium text-foreground">{previewImage.caption}</p>
              <button
                type="button"
                onClick={() => setPreviewImage(null)}
                aria-label="Close photo preview"
                className="p-1.5 rounded-sm border border-border hover:bg-secondary shrink-0"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="bg-secondary/30 p-2 sm:p-4 flex items-center justify-center overflow-auto flex-1">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={withBasePath(previewImage.src)}
                alt={previewImage.caption}
                className="max-h-[82vh] w-full object-contain rounded-sm"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
