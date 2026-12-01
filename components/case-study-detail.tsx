import Link from "next/link"
import { ArrowLeft, ArrowRight, Check, ShieldAlert } from "lucide-react"
import { artifacts, caseStudies, type CaseStudy } from "@/lib/portfolio-data"
import { ArtifactVisual } from "@/components/artifact-visuals"

interface CaseStudyDetailProps {
  study: CaseStudy
}

export function CaseStudyDetail({ study }: CaseStudyDetailProps) {
  const currentIndex = caseStudies.findIndex((c) => c.slug === study.slug)
  const prevStudy =
    currentIndex > 0 ? caseStudies[currentIndex - 1] : caseStudies[caseStudies.length - 1]
  const nextStudy =
    currentIndex < caseStudies.length - 1 ? caseStudies[currentIndex + 1] : caseStudies[0]

  const relatedArtifacts = artifacts.filter((a) => study.relatedArtifactIds.includes(a.id))

  return (
    <article className="py-10 sm:py-14">
      <div className="editorial-container">
        {/* Breadcrumb */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/#case-studies"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Case Studies
          </Link>
          <span className="font-mono text-xs text-muted-foreground">
            {study.code} · {study.domain}
          </span>
        </div>

        {/* Case Study Header */}
        <header className="pb-8 border-b border-border mb-10">
          <div className="flex flex-wrap items-center gap-3 mb-3">
            <span className="font-mono text-xs px-2.5 py-0.5 bg-primary text-primary-foreground rounded-sm">
              Case Study {study.number}
            </span>
            <span className="font-mono text-xs uppercase tracking-wider text-accent">
              {study.domain}
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-foreground leading-tight mb-4">
            {study.title}
          </h1>

          <p className="text-base sm:text-lg text-foreground/90 leading-relaxed max-w-3xl mb-6">
            {study.headlineSummary}
          </p>

          {/* Metadata Strip */}
          <dl className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 p-4 bg-card border border-border rounded-sm text-xs">
            <div>
              <dt className="font-mono uppercase tracking-wider text-muted-foreground mb-1">
                Role
              </dt>
              <dd className="font-medium text-foreground">{study.role}</dd>
            </div>
            <div>
              <dt className="font-mono uppercase tracking-wider text-muted-foreground mb-1">
                Period
              </dt>
              <dd className="font-medium text-foreground">{study.period}</dd>
            </div>
            <div>
              <dt className="font-mono uppercase tracking-wider text-muted-foreground mb-1">
                Team Scope
              </dt>
              <dd className="font-medium text-foreground">{study.teamScope}</dd>
            </div>
            <div>
              <dt className="font-mono uppercase tracking-wider text-muted-foreground mb-1">
                Confidentiality
              </dt>
              <dd className="text-muted-foreground">{study.contextNote}</dd>
            </div>
          </dl>

          {/* Evidence Summary */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 mt-4">
            {study.evidenceMetrics.map((m) => (
              <div key={m.label} className="p-3.5 bg-secondary/60 border border-border rounded-sm">
                <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground mb-1">
                  {m.label}
                </p>
                <p className="text-sm font-semibold text-foreground">{m.value}</p>
              </div>
            ))}
          </div>
        </header>

        {/* Mobile TOC Jump Links */}
        <nav
          aria-label="Case study sections"
          className="lg:hidden mb-8 p-4 bg-card border border-border rounded-sm"
        >
          <p className="font-mono text-[11px] uppercase tracking-wider text-accent mb-2.5">
            Table of Contents
          </p>
          <div className="flex flex-wrap gap-1.5">
            {study.sections.map((sec) => (
              <a
                key={sec.id}
                href={`#${sec.id}`}
                className="px-2.5 py-1 text-xs bg-secondary/70 border border-border rounded-sm text-foreground hover:border-accent"
              >
                {sec.number}. {sec.title}
              </a>
            ))}
          </div>
        </nav>

        {/* Main 12-Col Layout: Sticky TOC + Content */}
        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Desktop Sticky Table of Contents */}
          <aside className="hidden lg:block lg:col-span-4 sticky top-24 space-y-6">
            <nav
              aria-label="Case study table of contents"
              className="bg-card border border-border rounded-sm p-5"
            >
              <p className="font-mono text-[11px] uppercase tracking-wider text-accent mb-3">
                Contents
              </p>
              <ol className="space-y-2 text-sm">
                {study.sections.map((sec) => (
                  <li key={sec.id}>
                    <a
                      href={`#${sec.id}`}
                      className="flex items-baseline gap-2.5 text-muted-foreground hover:text-foreground transition-colors py-0.5"
                    >
                      <span className="font-mono text-xs text-accent">{sec.number}</span>
                      <span>{sec.title}</span>
                    </a>
                  </li>
                ))}
                {relatedArtifacts.length > 0 && (
                  <li className="pt-2 border-t border-border">
                    <a
                      href="#related-artifacts"
                      className="flex items-baseline gap-2.5 text-muted-foreground hover:text-foreground transition-colors py-0.5"
                    >
                      <span className="font-mono text-xs text-accent">↗</span>
                      <span>Related Artifacts ({relatedArtifacts.length})</span>
                    </a>
                  </li>
                )}
              </ol>
            </nav>

            {/* Deliverables Box */}
            <div className="bg-card border border-border rounded-sm p-5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-accent mb-3">
                Deliverables Produced / Contributed
              </p>
              <ul className="space-y-2 text-xs text-muted-foreground">
                {study.deliverables.map((deliv) => (
                  <li key={deliv} className="flex items-start gap-2">
                    <Check className="h-3.5 w-3.5 text-accent shrink-0 mt-0.5" />
                    <span>{deliv}</span>
                  </li>
                ))}
              </ul>
            </div>
          </aside>

          {/* Main Content Sections */}
          <div className="lg:col-span-8 space-y-10">
            {study.sections.map((sec) => (
              <section
                key={sec.id}
                id={sec.id}
                className="scroll-mt-24 pb-8 border-b border-border last:border-b-0"
              >
                <div className="flex items-baseline gap-3 mb-3">
                  <span className="font-mono text-xs text-accent">{sec.number}</span>
                  <h2 className="font-serif text-2xl font-semibold text-foreground">{sec.title}</h2>
                </div>
                <p className="text-base text-foreground/90 leading-relaxed mb-4">{sec.summary}</p>
                <ul className="space-y-2.5">
                  {sec.points.map((pt) => (
                    <li
                      key={pt}
                      className="flex items-start gap-3 text-sm sm:text-base text-muted-foreground leading-relaxed"
                    >
                      <span className="font-mono text-accent mt-0.5 shrink-0">—</span>
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
                {sec.callout && (
                  <div className="mt-4 p-4 bg-secondary/60 border border-border rounded-sm flex items-start gap-2.5 text-xs text-muted-foreground">
                    <ShieldAlert className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                    <div>
                      <span className="font-mono uppercase tracking-wider text-foreground block mb-0.5">
                        {sec.callout.label}
                      </span>
                      <span>{sec.callout.content}</span>
                    </div>
                  </div>
                )}
              </section>
            ))}

            {/* Related Visual Artifacts */}
            {relatedArtifacts.length > 0 && (
              <section id="related-artifacts" className="scroll-mt-24 pt-2 space-y-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-wider text-accent mb-1">
                      Visual Artifacts
                    </p>
                    <h2 className="font-serif text-2xl font-semibold text-foreground">
                      Illustrative Deliverable Samples
                    </h2>
                  </div>
                  <Link
                    href="/#artifacts"
                    className="text-xs font-mono text-accent hover:underline"
                  >
                    Open full Artifact Gallery →
                  </Link>
                </div>

                <div className="space-y-6">
                  {relatedArtifacts.map((art) => (
                    <div
                      key={art.id}
                      className="bg-card border border-border rounded-sm overflow-hidden"
                    >
                      <div className="px-5 py-3.5 border-b border-border flex flex-wrap items-center justify-between gap-2 bg-secondary/35">
                        <div>
                          <span className="font-mono text-[10px] uppercase tracking-wider text-accent block">
                            {art.category}
                          </span>
                          <h3 className="font-serif text-lg font-semibold text-foreground">
                            {art.title}
                          </h3>
                        </div>
                        <span className="font-mono text-[10px] px-2 py-0.5 bg-card border border-border rounded-sm text-muted-foreground">
                          {art.badgeLabel}
                        </span>
                      </div>
                      <div className="border-b border-border bg-background">
                        <ArtifactVisual type={art.visualType} compact={false} />
                      </div>
                      <div className="p-4 text-xs text-muted-foreground leading-relaxed">
                        {art.purpose}
                      </div>
                    </div>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>

        {/* Project Navigation Footer */}
        <nav
          aria-label="Navigate between case studies"
          className="mt-14 pt-8 border-t border-border grid sm:grid-cols-2 gap-4"
        >
          <Link
            href={`/case-studies/${prevStudy.slug}`}
            className="p-5 bg-card border border-border rounded-sm hover:border-accent/60 transition-colors group"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground mb-1.5">
              <ArrowLeft className="h-3.5 w-3.5" />
              Previous Case Study ({prevStudy.code})
            </span>
            <p className="font-serif text-lg font-semibold text-foreground group-hover:text-accent transition-colors">
              {prevStudy.title}
            </p>
          </Link>

          <Link
            href={`/case-studies/${nextStudy.slug}`}
            className="p-5 bg-card border border-border rounded-sm hover:border-accent/60 transition-colors text-left sm:text-right group"
          >
            <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground mb-1.5">
              Next Case Study ({nextStudy.code})
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
            <p className="font-serif text-lg font-semibold text-foreground group-hover:text-accent transition-colors">
              {nextStudy.title}
            </p>
          </Link>
        </nav>
      </div>
    </article>
  )
}
