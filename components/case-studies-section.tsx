import Link from "next/link"
import { ArrowRight, Check, Users, Calendar, Database } from "lucide-react"
import { lakehouseCaseStudy } from "@/lib/portfolio-data"
import { HOME_CREDIT_SLUG, homeCreditMeta, dashboardImages } from "@/lib/home-credit-data"
import { withBasePath } from "@/lib/site-config"

export function CaseStudiesSection() {
  const cs = lakehouseCaseStudy
  const hcPreview = dashboardImages[0]

  return (
    <section id="case-study" className="editorial-section scroll-mt-16">
      <div className="editorial-container space-y-10">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <p className="editorial-eyebrow mb-2">03 / Featured Case Studies</p>
            <h2 className="editorial-h2">Business Analytics &amp; System Case Studies</h2>
          </div>
          <p className="text-sm text-muted-foreground max-w-md">
            End-to-end work spanning Consumer Lending Business Intelligence &amp; Product Analytics
            and Multi-tenant Data Platform Systems Analysis.
          </p>
        </div>

        {/* Case Study 01: Home Credit — Consumer Lending Portfolio & Credit Risk Intelligence */}
        <article className="bg-card border border-border rounded-sm overflow-hidden">
          <div className="px-6 sm:px-8 py-4 border-b border-border bg-secondary/40 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-mono text-xs px-2.5 py-0.5 bg-[#991B1B] text-white rounded-sm">
                Business &amp; Product Analytics
              </span>
              <span className="font-mono text-xs text-muted-foreground inline-flex items-center gap-1.5">
                <Database className="h-3.5 w-3.5 text-accent" />
                1,526,659 applications · 15 Parquet sources
              </span>
            </div>
            <span className="font-mono text-[11px] uppercase tracking-wider text-accent">
              Individual Project · December 2026 – Present
            </span>
          </div>

          <div className="grid lg:grid-cols-12">
            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-border">
              <div className="space-y-5">
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-foreground leading-snug">
                  Home Credit — Credit Risk &amp; Business Intelligence
                </h3>

                <p className="text-sm sm:text-base text-foreground/90 leading-relaxed">
                  {homeCreditMeta.centralQuestion}
                </p>

                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
                  <div className="p-3 bg-secondary/45 border border-border rounded-sm">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-accent">
                      Applications
                    </p>
                    <p className="text-sm font-semibold text-foreground mt-0.5">1,526,659</p>
                  </div>
                  <div className="p-3 bg-secondary/45 border border-border rounded-sm">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-accent">
                      Historical Default
                    </p>
                    <p className="text-sm font-semibold text-foreground mt-0.5">3.1437%</p>
                  </div>
                  <div className="p-3 bg-secondary/45 border border-border rounded-sm">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-accent">
                      Total Credit
                    </p>
                    <p className="text-sm font-semibold text-foreground mt-0.5">76.13bn</p>
                  </div>
                  <div className="p-3 bg-secondary/45 border border-border rounded-sm">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-accent">
                      Power BI Evidence
                    </p>
                    <p className="text-sm font-semibold text-foreground mt-0.5">5 Pages · 14 States</p>
                  </div>
                </div>

                <ul className="space-y-2.5 text-xs sm:text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                    <span>
                      Built a DuckDB SQL warehouse processing 1.53M loan applications across RAW,
                      STAGING and CORE layers with 10 CORE tables and 6 star-schema exports for Power
                      BI.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                    <span>
                      Implemented data quality checks for row reconciliation, PK/FK integrity and
                      join cardinality, ensuring reliable datasets for 5 Power BI dashboard pages.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                    <span>
                      Investigated 7 business hypotheses across portfolio performance, product
                      analysis and applicant segmentation, identifying contrasting cross-sell default
                      patterns and proposing 6 evidence-based recommendations.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="pt-6 mt-6 border-t border-border flex flex-wrap items-center justify-between gap-4">
                <span className="font-mono text-[11px] text-muted-foreground">
                  16 sections: Hypotheses · Warehouse · 14 Dashboard States · Diagnosis · BI Solution
                </span>
                <Link
                  href={`/case-studies/${HOME_CREDIT_SLUG}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium rounded-sm bg-[#991B1B] text-white hover:opacity-90 transition-opacity"
                >
                  Read Home Credit Case Study
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 bg-secondary/35 p-6 sm:p-8 flex flex-col justify-between gap-4">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-accent mb-2">
                  Primary Power BI Dashboard (Portfolio Overview)
                </p>
                <Link
                  href={`/case-studies/${HOME_CREDIT_SLUG}#hc-dashboards`}
                  className="block border border-border rounded-sm overflow-hidden bg-white hover:border-accent/70 transition-colors"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={withBasePath(hcPreview.src)}
                    alt={`${hcPreview.number} — ${hcPreview.title}`}
                    className="w-full h-auto object-contain"
                  />
                </Link>
              </div>

              <div className="pt-3 border-t border-border">
                <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground mb-2">
                  Analytics &amp; BI Stack
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {homeCreditMeta.tools.map((tool) => (
                    <span
                      key={tool}
                      className="font-mono text-[11px] px-2 py-0.5 bg-card border border-border rounded-sm text-foreground"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </article>

        {/* Case Study 02: Multi-tenant Lakehouse Platform (Academic Team Thesis) */}
        <article className="bg-card border border-border rounded-sm overflow-hidden">
          <div className="px-6 sm:px-8 py-4 border-b border-border bg-secondary/40 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap items-center gap-2.5">
              <span className="font-mono text-xs px-2.5 py-0.5 bg-primary text-primary-foreground rounded-sm">
                Team Project (3 members)
              </span>
              <span className="font-mono text-xs text-muted-foreground inline-flex items-center gap-1.5">
                <Calendar className="h-3.5 w-3.5 text-accent" />
                December 2025 – June 2026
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
            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-border">
              <div className="space-y-5">
                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-foreground leading-snug">
                  {cs.title}
                </h3>

                <p className="text-sm sm:text-base text-foreground/90 leading-relaxed">
                  {cs.summary}
                </p>

                <ul className="space-y-2.5 text-xs sm:text-sm text-muted-foreground">
                  <li className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                    <span>
                      Assessed Milano Coffee&apos;s operational pain points and translated identified
                      business needs into requirements for integrating 3 heterogeneous RDBMS sources
                      and supporting multi-tenant data management.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                    <span>
                      Designed use cases, BPMN/UML diagrams, ERD and Role-Based Access Control
                      (RBAC); contributed to platform implementation using SeaTunnel, Spark,
                      Iceberg, Nessie, MinIO, Trino and Superset.
                    </span>
                  </li>
                  <li className="flex items-start gap-2">
                    <Check className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                    <span>
                      Validated 90+ REST API endpoints using Postman and documented system
                      architecture and deployment to support system verification and technical
                      handover.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="pt-6 mt-6 border-t border-border flex flex-wrap items-center justify-between gap-4">
                <span className="font-mono text-[11px] text-muted-foreground">
                  10 sections: Problem · Requirements · System Design · Tech · Contributions · Reflection
                </span>
                <Link
                  href={`/case-studies/${cs.slug}`}
                  className="inline-flex items-center gap-2 px-5 py-2.5 text-sm font-medium rounded-sm bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
                >
                  Read Thesis Case Study
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 bg-secondary/35 p-6 sm:p-8 flex flex-col justify-between gap-4">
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

              <div className="pt-3 border-t border-border">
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
