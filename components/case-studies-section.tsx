import Link from "next/link"
import { ArrowRight, Check, Users, Calendar } from "lucide-react"
import { lakehouseCaseStudy } from "@/lib/portfolio-data"
import { withBasePath } from "@/lib/site-config"

export function CaseStudiesSection() {
  const cs = lakehouseCaseStudy

  return (
    <section id="case-study" className="editorial-section scroll-mt-16">
      <div className="editorial-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="editorial-eyebrow mb-2">03 / Featured Case Study</p>
            <h2 className="editorial-h2">Academic Team Thesis Case Study</h2>
          </div>
          <p className="text-sm text-muted-foreground max-w-md">
            One end-to-end public case study based on original SRS/FRS and architecture
            documentation, showing how I bridge business requirements and technical design.
          </p>
        </div>

        <article className="bg-card border border-border rounded-sm overflow-hidden">
          {/* Top Metadata Strip */}
          <div className="px-6 sm:px-8 py-4 border-b border-border bg-secondary/40 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-mono text-xs px-2.5 py-0.5 bg-primary text-primary-foreground rounded-sm">
                {cs.label}
              </span>
              <span className="font-mono text-xs text-muted-foreground inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-accent" />
                {cs.duration}
              </span>
              <span className="font-mono text-xs text-muted-foreground inline-flex items-center gap-1.5">
                <Users className="h-3.5 w-3.5 text-accent" />
                {cs.teamSize}
              </span>
            </div>
            <span className="font-mono text-[11px] uppercase tracking-wider text-accent">
              My Role: {cs.myRole}
            </span>
          </div>

          <div className="grid lg:grid-cols-12">
            {/* Left 7 Cols: BA Framing & Three Dimensions */}
            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-border">
              <div className="space-y-5">
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-foreground leading-snug">
                  {cs.title}
                </h3>

                <p className="text-sm sm:text-base text-foreground/90 leading-relaxed">
                  {cs.summary}
                </p>

                {/* Three Dimensions for BA Positioning */}
                <div className="grid sm:grid-cols-3 gap-3 pt-1">
                  <div className="p-3.5 bg-secondary/45 border border-border rounded-sm">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-accent mb-1">
                      01 · Business Analysis
                    </p>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      Analyzed data silos (Milano Coffee survey), defined 8 functional modules,
                      5-persona RBAC, and business rules.
                    </p>
                  </div>
                  <div className="p-3.5 bg-secondary/45 border border-border rounded-sm">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-accent mb-1">
                      02 · Technical Literacy
                    </p>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      Connected requirements to CDC ingestion, Bronze–Silver–Gold Iceberg layers,
                      Nessie catalog, and 4-layer isolation.
                    </p>
                  </div>
                  <div className="p-3.5 bg-secondary/45 border border-border rounded-sm">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-accent mb-1">
                      03 · Team Collaboration
                    </p>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      Worked in a 3-member team to validate 14 test scenarios, API endpoints, and a
                      working Kubernetes prototype.
                    </p>
                  </div>
                </div>

                {/* Individual Contributions Snapshot */}
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground mb-2.5">
                    Key Personal &amp; Collaborative Deliverables
                  </p>
                  <ul className="grid sm:grid-cols-2 gap-2 text-xs sm:text-sm text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                      <span>PRD / SRS / FRS documentation &amp; 8 functional modules</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                      <span>Use Case, Activity, Sequence, BPMN &amp; ERD modeling</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                      <span>5-persona RBAC &amp; multi-tenant schema isolation rules</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <Check className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                      <span>API checks, test scenarios &amp; shared team implementation</span>
                    </li>
                  </ul>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-border flex flex-wrap items-center justify-between gap-4">
                <span className="font-mono text-[11px] text-muted-foreground">
                  10 sections: Problem · Requirements · System Design · Tech · Contributions · Reflection
                </span>
                <Link
                  href={`/case-studies/${cs.slug}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium rounded-sm bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
                >
                  Read Full Case Study
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Right 5 Cols: Authentic Architecture & UI Preview */}
            <div className="lg:col-span-5 bg-secondary/35 p-6 sm:p-8 flex flex-col justify-between gap-5">
              <div className="space-y-4">
                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-accent mb-2">
                    Source Architecture Diagram (Figure 2.5)
                  </p>
                  <Link
                    href={`/case-studies/${cs.slug}#system-design`}
                    className="block border border-border rounded-sm overflow-hidden bg-card hover:border-accent/70 transition-colors"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={withBasePath("/image/lakehouse/system-architecture.jpg")}
                      alt="Lakehouse Integrator Overall System Architecture and Data Flow"
                      className="w-full h-auto object-contain"
                    />
                  </Link>
                </div>

                <div>
                  <p className="font-mono text-[11px] uppercase tracking-wider text-accent mb-2">
                    Implemented Prototype (Business Analyst View)
                  </p>
                  <Link
                    href={`/case-studies/${cs.slug}#outcome`}
                    className="block border border-border rounded-sm overflow-hidden bg-card hover:border-accent/70 transition-colors"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={withBasePath("/image/lakehouse/ui-lakehouse-workspace.png")}
                      alt="Lakehouse Integrator implemented workspace UI showing Sources, Bronze, Silver, and Gold zones"
                      className="w-full h-auto object-contain"
                    />
                  </Link>
                </div>
              </div>

              <div className="pt-4 border-t border-border">
                <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground mb-2">
                  Core Platform Stack
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {cs.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="font-mono text-[11px] px-2 py-0.5 bg-card border border-border rounded-sm text-foreground"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </article>
      </div>
    </section>
  )
}
