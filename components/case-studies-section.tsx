"use client"

import { useState } from "react"
import Link from "next/link"
import { ArrowRight, ChevronDown, ChevronUp, ExternalLink, FileText, Users, Check } from "lucide-react"
import { caseStudies, supportingProjects } from "@/lib/portfolio-data"

export function CaseStudiesSection() {
  const [showSupporting, setShowSupporting] = useState(false)

  const cs1 = caseStudies[0]
  const cs2 = caseStudies[1]
  const cs3 = caseStudies[2]

  return (
    <section id="case-studies" className="editorial-section scroll-mt-16">
      <div className="editorial-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="editorial-eyebrow mb-2">03 / Selected Case Studies</p>
            <h2 className="editorial-h2">Business Analysis Work in Practice</h2>
          </div>
          <p className="text-sm text-muted-foreground max-w-md">
            Three core engagements illustrating requirements structuring, multi-tenant modeling,
            UAT &amp; API validation, and collaborative system delivery.
          </p>
        </div>

        {/* Case Study 01 — Featured Wide Editorial Dossier */}
        <article className="bg-card border border-border rounded-sm overflow-hidden mb-8">
          <div className="grid lg:grid-cols-12">
            {/* Left: Narrative & BA Scope */}
            <div className="lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-border">
              <div>
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <span className="font-mono text-xs px-2 py-0.5 bg-primary text-primary-foreground rounded-sm">
                    {cs1.code}
                  </span>
                  <span className="font-mono text-xs uppercase tracking-wider text-accent">
                    {cs1.domain}
                  </span>
                  <span className="text-xs text-muted-foreground">· {cs1.period}</span>
                </div>

                <h3 className="font-serif text-2xl sm:text-3xl font-semibold text-foreground mb-3">
                  {cs1.title}
                </h3>

                <p className="text-sm text-muted-foreground mb-4">{cs1.role}</p>

                <p className="text-base text-foreground/90 leading-relaxed mb-6">
                  {cs1.headlineSummary}
                </p>

                <div className="mb-6">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground mb-2.5">
                    Key BA &amp; Validation Deliverables
                  </p>
                  <ul className="grid sm:grid-cols-2 gap-2 text-sm text-muted-foreground">
                    {cs1.deliverables.map((d) => (
                      <li key={d} className="flex items-start gap-2">
                        <Check className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                        <span>{d}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-border">
                <span className="font-mono text-[11px] text-muted-foreground">
                  7-section breakdown: Context · Problem · Analysis · BRD · UAT &amp; API · Learning
                </span>
                <Link
                  href={`/case-studies/${cs1.slug}`}
                  className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium rounded-sm bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
                >
                  Read Case Study 01
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>

            {/* Right: Structured Evidence Ledger */}
            <div className="lg:col-span-5 bg-secondary/45 p-6 sm:p-8 flex flex-col justify-between">
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-accent mb-4">
                  Documented Evidence &amp; Scope
                </p>
                <dl className="divide-y divide-border border-y border-border">
                  {cs1.evidenceMetrics.map((m) => (
                    <div key={m.label} className="py-3.5 flex items-baseline justify-between gap-4">
                      <dt className="text-xs font-mono uppercase tracking-wider text-muted-foreground">
                        {m.label}
                      </dt>
                      <dd className="text-sm font-semibold text-foreground text-right">
                        {m.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>

              <div className="mt-6 pt-4 border-t border-border text-xs text-muted-foreground leading-relaxed">
                <span className="font-mono uppercase tracking-wider text-foreground block mb-1">
                  Note on Confidentiality
                </span>
                {cs1.contextNote}. Sample artifacts below use anonymized rule structures.
              </div>
            </div>
          </div>
        </article>

        {/* Case Studies 02 & 03 — Distinct Asymmetric Pair */}
        <div className="grid lg:grid-cols-12 gap-8">
          {/* Case Study 02: Healthcare Multi-Tenant SaaS (5 cols, documentation & UX focus) */}
          <article className="lg:col-span-6 bg-card border border-border rounded-sm p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-4 border-b border-border">
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-xs px-2 py-0.5 bg-secondary text-foreground border border-border rounded-sm">
                    {cs2.code}
                  </span>
                  <span className="font-mono text-xs uppercase tracking-wider text-accent">
                    {cs2.domain}
                  </span>
                </div>
                <span className="font-mono text-xs text-muted-foreground">{cs2.period}</span>
              </div>

              <h3 className="font-serif text-2xl font-semibold text-foreground mb-2">
                {cs2.title}
              </h3>
              <p className="text-xs font-mono text-muted-foreground mb-4">{cs2.role}</p>

              <p className="text-sm sm:text-base text-foreground/90 leading-relaxed mb-6">
                {cs2.headlineSummary}
              </p>

              {/* Multi-tenant pillars strip */}
              <div className="mb-6">
                <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground mb-2.5">
                  Multi-Tenant Scope &amp; Deliverables
                </p>
                <div className="grid grid-cols-2 gap-2.5">
                  {cs2.evidenceMetrics.map((m) => (
                    <div
                      key={m.label}
                      className="p-3 bg-secondary/50 border border-border rounded-sm"
                    >
                      <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground mb-1">
                        {m.label}
                      </p>
                      <p className="text-xs sm:text-sm font-semibold text-foreground">{m.value}</p>
                    </div>
                  ))}
                </div>
              </div>

              <ul className="space-y-1.5 text-sm text-muted-foreground mb-6">
                <li className="flex items-start gap-2">
                  <FileText className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                  <span>
                    Covered tenant administration, employee management, health centers, and patient
                    questionnaires
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <FileText className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                  <span>
                    Created Figma wireframes, 4 feature specs, 32 patient FAQs, Privacy Policy, and
                    an 18-clause User Agreement
                  </span>
                </li>
              </ul>
            </div>

            <div className="pt-5 border-t border-border flex items-center justify-between gap-4">
              <span className="font-mono text-[11px] text-muted-foreground">
                Flows · Wireframes · Specs · Legal Docs
              </span>
              <Link
                href={`/case-studies/${cs2.slug}`}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-accent transition-colors shrink-0"
              >
                Read Case Study 02
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </article>

          {/* Case Study 03: Multi-tenant Lakehouse Platform (6 cols, system modeling & team split focus) */}
          <article className="lg:col-span-6 bg-card border border-border rounded-sm p-6 sm:p-8 flex flex-col justify-between">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2 mb-4 pb-4 border-b border-border">
                <div className="flex items-center gap-2.5">
                  <span className="font-mono text-xs px-2 py-0.5 bg-secondary text-foreground border border-border rounded-sm">
                    {cs3.code}
                  </span>
                  <span className="font-mono text-xs uppercase tracking-wider text-accent">
                    {cs3.domain}
                  </span>
                </div>
                <span className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground">
                  <Users className="h-3.5 w-3.5" />
                  3-member team · Dec 2025 – Jun 2026
                </span>
              </div>

              <h3 className="font-serif text-2xl font-semibold text-foreground mb-2">
                {cs3.title}
              </h3>
              <p className="text-xs font-mono text-muted-foreground mb-4">{cs3.role}</p>

              <p className="text-sm sm:text-base text-foreground/90 leading-relaxed mb-6">
                {cs3.headlineSummary}
              </p>

              {/* BA vs Team Distinction Table */}
              <div className="border border-border rounded-sm divide-y divide-border mb-6">
                <div className="p-3.5 bg-secondary/40">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-accent mb-1">
                    My BA &amp; System Modeling Contributions
                  </p>
                  <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed">
                    Data fragmentation &amp; manual ETL problem analysis, heterogeneous RDBMS
                    integration requirements, PRD authoring, Use Cases, Activity &amp; Sequence
                    diagrams, ERD, RBAC, tenant data isolation, and NFRs.
                  </p>
                </div>
                <div className="p-3.5 bg-card">
                  <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground mb-1">
                    Collaborative Team Implementation (3 Members)
                  </p>
                  <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                    Shared engineering execution across Spring Boot orchestration, CDC ingestion
                    pipelines, multi-tenant namespace integration, and REST API testing.
                  </p>
                </div>
              </div>
            </div>

            <div className="pt-5 border-t border-border flex items-center justify-between gap-4">
              <span className="font-mono text-[11px] text-muted-foreground">
                PRD · UML · ERD · RBAC · Team Split
              </span>
              <Link
                href={`/case-studies/${cs3.slug}`}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-primary hover:text-accent transition-colors shrink-0"
              >
                Read Case Study 03
                <ArrowRight className="h-4 w-4" />
              </Link>
            </div>
          </article>
        </div>

        {/* Supporting Academic & Technical Projects (Collapsible so flagship BA case studies stay primary) */}
        <div className="mt-8 border border-border rounded-sm bg-card">
          <button
            type="button"
            onClick={() => setShowSupporting((v) => !v)}
            aria-expanded={showSupporting}
            className="w-full px-6 py-4 flex items-center justify-between gap-4 text-left hover:bg-secondary/40 transition-colors"
          >
            <div>
              <span className="font-mono text-xs uppercase tracking-wider text-accent block">
                Supporting Academic &amp; Research Projects ({supportingProjects.length})
              </span>
              <span className="text-sm text-muted-foreground">
                Additional verified coursework, BA analysis documents, and data analytics
                repositories
              </span>
            </div>
            <span className="inline-flex items-center gap-1.5 text-xs font-mono text-foreground shrink-0">
              {showSupporting ? (
                <>
                  Hide <ChevronUp className="h-4 w-4" />
                </>
              ) : (
                <>
                  Expand <ChevronDown className="h-4 w-4" />
                </>
              )}
            </span>
          </button>

          {showSupporting && (
            <div className="border-t border-border divide-y divide-border">
              {supportingProjects.map((proj) => (
                <a
                  key={proj.title}
                  href={proj.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="px-6 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3 hover:bg-secondary/35 transition-colors group"
                >
                  <div className="space-y-1 max-w-3xl">
                    <div className="flex flex-wrap items-center gap-2 text-xs font-mono text-muted-foreground">
                      <span className="text-accent">{proj.category}</span>
                      <span>·</span>
                      <span>{proj.year}</span>
                      <span>·</span>
                      <span>{proj.teamScope}</span>
                    </div>
                    <h4 className="text-sm font-semibold text-foreground group-hover:text-accent transition-colors">
                      {proj.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-muted-foreground">{proj.summary}</p>
                  </div>
                  <span className="inline-flex items-center gap-1 text-xs font-mono text-muted-foreground group-hover:text-foreground shrink-0">
                    Open <ExternalLink className="h-3.5 w-3.5" />
                  </span>
                </a>
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
