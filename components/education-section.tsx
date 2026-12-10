"use client"

import { useState, useEffect } from "react"
import { ExternalLink, Maximize2, X, Award, GraduationCap, Languages } from "lucide-react"
import { education, languages, awards, certifications } from "@/lib/portfolio-data"
import { withBasePath } from "@/lib/site-config"

export function EducationSection() {
  const [showAwardModal, setShowAwardModal] = useState(false)

  useEffect(() => {
    if (!showAwardModal) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setShowAwardModal(false)
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [showAwardModal])

  const award = awards[0]

  return (
    <section id="education" className="editorial-section scroll-mt-16 bg-secondary/35">
      <div className="editorial-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="editorial-eyebrow mb-2">08 / Education &amp; Recognition</p>
            <h2 className="editorial-h2">Academic Foundation &amp; Credentials</h2>
          </div>
          <p className="text-sm text-muted-foreground max-w-md">
            Formal Information Systems education, English proficiency, academic recognition, and
            verified coursework credentials.
          </p>
        </div>

        <div className="grid lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: University + Award */}
          <div className="lg:col-span-6 space-y-6">
            {/* University Card */}
            <div className="bg-card border border-border rounded-sm p-6 space-y-4">
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent mb-1.5">
                    <GraduationCap className="h-4 w-4" />
                    Undergraduate Degree
                  </div>
                  <h3 className="font-serif text-xl font-semibold text-foreground">
                    {education.university}
                  </h3>
                  <p className="text-sm text-foreground/90 mt-1">{education.degree}</p>
                </div>
                <span className="font-mono text-xs px-2.5 py-1 bg-secondary border border-border rounded-sm text-foreground shrink-0">
                  GPA {education.gpa}
                </span>
              </div>

              <div className="pt-3 border-t border-border flex flex-wrap items-center justify-between gap-2 text-xs text-muted-foreground">
                <span>Duration: {education.period}</span>
                <span>{education.english}</span>
              </div>

              <div className="pt-3 border-t border-border space-y-2">
                <div className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-accent">
                  <Languages className="h-3.5 w-3.5" />
                  Languages
                </div>
                <div className="space-y-1.5 text-xs text-muted-foreground leading-relaxed">
                  <p>
                    <strong className="text-foreground">English:</strong> {languages.english}
                  </p>
                  <p>
                    <strong className="text-foreground">Speaking:</strong> {languages.speaking}
                  </p>
                  <p>
                    <strong className="text-foreground">Writing:</strong> {languages.writing}
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-border">
                <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground mb-2">
                  Core Coursework
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {education.coursework.map((course) => (
                    <span
                      key={course}
                      className="px-2.5 py-1 text-xs bg-secondary/70 border border-border rounded-sm text-foreground"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Best Presentation Award */}
            {award && (
              <div className="bg-card border border-border rounded-sm p-6">
                <div className="flex items-start justify-between gap-4 mb-3">
                  <div>
                    <div className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent mb-1">
                      <Award className="h-4 w-4" />
                      Academic Recognition · {award.date}
                    </div>
                    <h3 className="font-serif text-xl font-semibold text-foreground">
                      {award.title}
                    </h3>
                    <p className="text-sm font-medium text-foreground/85 mt-0.5">{award.venue}</p>
                  </div>
                </div>

                <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed mb-4">
                  Research topic: {award.project}
                </p>

                <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-border">
                  <button
                    type="button"
                    onClick={() => setShowAwardModal(true)}
                    className="inline-flex items-center gap-1.5 text-xs font-mono text-accent hover:underline"
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                    View Certificate Photo
                  </button>
                  <a
                    href={award.link}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-xs font-mono text-muted-foreground hover:text-foreground"
                  >
                    Research Repository
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* Right Column: Compact Certifications Ledger */}
          <div className="lg:col-span-6 bg-card border border-border rounded-sm overflow-hidden">
            <div className="px-6 py-4 border-b border-border flex items-center justify-between">
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-accent">
                  Verified Credentials
                </p>
                <h3 className="font-serif text-lg font-semibold text-foreground">
                  Certifications
                </h3>
              </div>
              <span className="font-mono text-xs text-muted-foreground">
                {certifications.length} verified
              </span>
            </div>

            <div className="divide-y divide-border">
              {certifications.map((cert) => (
                <a
                  key={cert.title}
                  href={cert.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-3.5 flex items-center justify-between gap-4 hover:bg-secondary/40 transition-colors group"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <p className="text-sm font-medium text-foreground group-hover:text-accent transition-colors truncate">
                        {cert.title}
                      </p>
                      {cert.featured && (
                        <span className="font-mono text-[10px] px-1.5 py-0.5 bg-primary text-primary-foreground rounded-sm shrink-0">
                          Key
                        </span>
                      )}
                    </div>
                    <p className="text-xs text-muted-foreground mt-0.5">
                      {cert.issuer} · {cert.category}
                    </p>
                  </div>
                  <div className="flex items-center gap-2.5 shrink-0 font-mono text-xs text-muted-foreground">
                    <span>{cert.year}</span>
                    <ExternalLink className="h-3.5 w-3.5 group-hover:text-accent transition-colors" />
                  </div>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Award Proof Modal */}
      {showAwardModal && award && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={award.title}
          className="fixed inset-0 z-50 bg-foreground/70 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setShowAwardModal(false)}
        >
          <div
            className="bg-card border border-border rounded-sm max-w-2xl w-full overflow-hidden shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-4 py-3 border-b border-border flex items-center justify-between gap-4">
              <p className="text-sm font-medium text-foreground">
                {award.title} — {award.venue} ({award.date})
              </p>
              <button
                type="button"
                onClick={() => setShowAwardModal(false)}
                aria-label="Close certificate preview"
                className="p-1.5 rounded-sm border border-border hover:bg-secondary"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="bg-secondary/30 p-3 flex items-center justify-center max-h-[75vh]">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={withBasePath(award.image)}
                alt={`${award.title} certificate`}
                className="max-h-[70vh] w-auto object-contain rounded-sm"
              />
            </div>
          </div>
        </div>
      )}
    </section>
  )
}
