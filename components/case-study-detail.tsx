"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import {
  ArrowLeft,
  Check,
  Maximize2,
  X,
  Users,
  Calendar,
  Layers,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"
import { lakehouseCaseStudy } from "@/lib/portfolio-data"
import { withBasePath } from "@/lib/site-config"

interface ZoomGalleryState {
  items: { title: string; src: string; caption: string }[]
  index: number
  sectionLabel: string
}

const tocItems = [
  { id: "overview", num: "01", title: "Project Overview" },
  { id: "problem", num: "02", title: "The Problem" },
  { id: "goals-scope", num: "03", title: "Project Goals & Scope" },
  { id: "requirements", num: "04", title: "Understanding Requirements" },
  { id: "system-design", num: "05", title: "System Analysis & Design" },
  { id: "technical", num: "06", title: "Technical Understanding" },
  { id: "contributions", num: "07", title: "My Contributions" },
  { id: "challenges", num: "08", title: "Challenges & Decisions" },
  { id: "outcome", num: "09", title: "Outcome & Learning" },
  { id: "reflection", num: "10", title: "Reflection" },
]

export function CaseStudyDetail() {
  const cs = lakehouseCaseStudy
  const [zoomGallery, setZoomGallery] = useState<ZoomGalleryState | null>(null)

  const zoomedImage = zoomGallery ? zoomGallery.items[zoomGallery.index] : null

  const handlePrevZoom = () => {
    setZoomGallery((prev) =>
      prev
        ? {
            ...prev,
            index: (prev.index - 1 + prev.items.length) % prev.items.length,
          }
        : null
    )
  }

  const handleNextZoom = () => {
    setZoomGallery((prev) =>
      prev
        ? {
            ...prev,
            index: (prev.index + 1) % prev.items.length,
          }
        : null
    )
  }

  useEffect(() => {
    if (!zoomGallery) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setZoomGallery(null)
      if (zoomGallery.items.length > 1) {
        if (e.key === "ArrowLeft") {
          setZoomGallery((prev) =>
            prev
              ? {
                  ...prev,
                  index: (prev.index - 1 + prev.items.length) % prev.items.length,
                }
              : null
          )
        } else if (e.key === "ArrowRight") {
          setZoomGallery((prev) =>
            prev
              ? {
                  ...prev,
                  index: (prev.index + 1) % prev.items.length,
                }
              : null
          )
        }
      }
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [zoomGallery])

  return (
    <article className="py-10 sm:py-14">
      <div className="editorial-container">
        {/* Top Navigation */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/#case-study"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Portfolio
          </Link>
          <span className="font-mono text-xs text-muted-foreground">
            {cs.label} · {cs.duration}
          </span>
        </div>

        {/* Hero Header */}
        <header className="pb-8 border-b border-border mb-10">
          <div className="flex flex-wrap items-center gap-3 mb-3">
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

          <h1 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-foreground leading-tight mb-4 max-w-4xl">
            {cs.title}
          </h1>

          <p className="text-base sm:text-lg text-foreground/90 leading-relaxed max-w-3xl mb-6">
            {cs.summary}
          </p>

          <dl className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 p-4 bg-card border border-border rounded-sm text-xs">
            <div>
              <dt className="font-mono uppercase tracking-wider text-muted-foreground mb-1">
                My Role
              </dt>
              <dd className="font-medium text-foreground">{cs.myRole}</dd>
            </div>
            <div>
              <dt className="font-mono uppercase tracking-wider text-muted-foreground mb-1">
                Duration &amp; Team
              </dt>
              <dd className="font-medium text-foreground">
                {cs.duration} · {cs.teamSize}
              </dd>
            </div>
            <div>
              <dt className="font-mono uppercase tracking-wider text-muted-foreground mb-1">
                Focus
              </dt>
              <dd className="text-foreground">
                Requirements, UML/ERD Modeling, RBAC &amp; Validation
              </dd>
            </div>
            <div>
              <dt className="font-mono uppercase tracking-wider text-muted-foreground mb-1">
                Source Material
              </dt>
              <dd className="text-muted-foreground">
                PRD / SRS / FRS &amp; Architecture Thesis Documentation
              </dd>
            </div>
          </dl>
        </header>

        {/* Mobile TOC */}
        <nav
          aria-label="Case study sections"
          className="lg:hidden mb-8 p-4 bg-card border border-border rounded-sm"
        >
          <p className="font-mono text-[11px] uppercase tracking-wider text-accent mb-2.5">
            Table of Contents
          </p>
          <div className="flex flex-wrap gap-1.5">
            {tocItems.map((item) => (
              <a
                key={item.id}
                href={`#${item.id}`}
                className="px-2.5 py-1 text-xs bg-secondary/70 border border-border rounded-sm text-foreground"
              >
                {item.num}. {item.title}
              </a>
            ))}
          </div>
        </nav>

        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Desktop Sticky TOC */}
          <aside className="hidden lg:block lg:col-span-3 sticky top-24 space-y-6">
            <nav
              aria-label="Case study table of contents"
              className="bg-card border border-border rounded-sm p-5"
            >
              <p className="font-mono text-[11px] uppercase tracking-wider text-accent mb-3">
                Case Study Sections
              </p>
              <ol className="space-y-2 text-xs">
                {tocItems.map((item) => (
                  <li key={item.id}>
                    <a
                      href={`#${item.id}`}
                      className="flex items-baseline gap-2 text-muted-foreground hover:text-foreground transition-colors py-0.5"
                    >
                      <span className="font-mono text-accent">{item.num}</span>
                      <span>{item.title}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            <div className="bg-card border border-border rounded-sm p-5">
              <p className="font-mono text-[11px] uppercase tracking-wider text-accent mb-2.5">
                Technology Stack
              </p>
              <div className="flex flex-wrap gap-1.5">
                {cs.techStack.map((tech) => (
                  <span
                    key={tech}
                    className="font-mono text-[11px] px-2 py-0.5 bg-secondary border border-border rounded-sm text-foreground"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </aside>

          {/* Main 10-Section Body */}
          <div className="lg:col-span-9 space-y-12">
            {/* 01. Project Overview */}
            <section id="overview" className="scroll-mt-24 pb-10 border-b border-border space-y-5">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs text-accent">01</span>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-foreground">
                  Project Overview
                </h2>
              </div>

              <p className="text-sm sm:text-base text-foreground/90 leading-relaxed">
                {cs.shortTitle} is an academic team thesis project built by three final-year
                Information Systems students between <strong>{cs.duration}</strong>. The goal was
                to design and build an open-source multi-tenant data platform that connects
                different relational databases (MySQL, PostgreSQL, SQL Server), captures ongoing
                changes using CDC, refines data through Bronze, Silver, and Gold layers, and serves
                curated datasets for SQL analysis and Apache Superset dashboards.
              </p>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="p-4 bg-card border border-border rounded-sm">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-accent mb-1.5">
                    My Role &amp; Responsibilities
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {cs.myRoleSummary}
                  </p>
                </div>
                <div className="p-4 bg-card border border-border rounded-sm">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-accent mb-1.5">
                    Core Stack Used
                  </p>
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {cs.techStack.join(" · ")}
                  </p>
                </div>
              </div>
            </section>

            {/* 02. The Problem */}
            <section id="problem" className="scroll-mt-24 pb-10 border-b border-border space-y-5">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs text-accent">02</span>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-foreground">
                  The Problem
                </h2>
              </div>

              <p className="text-sm sm:text-base text-foreground/90 leading-relaxed">
                {cs.problem.intro}
              </p>

              <div className="p-4 sm:p-5 bg-secondary/60 border-l-2 border-accent rounded-sm text-sm text-foreground/90 leading-relaxed">
                <span className="font-mono text-[11px] uppercase tracking-wider text-accent block mb-1">
                  Real-World Field Observation — Milano Coffee
                </span>
                {cs.problem.surveyContext}
              </div>

              <div className="grid md:grid-cols-2 gap-5">
                {cs.problem.visuals.map((vis, idx) => (
                  <div
                    key={vis.src}
                    className="bg-card border border-border rounded-sm overflow-hidden flex flex-col justify-between"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        setZoomGallery({
                          items: cs.problem.visuals,
                          index: idx,
                          sectionLabel: "02 / The Problem",
                        })
                      }
                      className="group relative bg-white border-b border-border p-3 text-left"
                      aria-label={`Enlarge ${vis.title}`}
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src={withBasePath(vis.src)}
                        alt={vis.title}
                        className="w-full h-56 object-contain"
                      />
                      <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 px-2 py-1 text-[10px] font-mono bg-background/95 border border-border rounded-sm text-foreground shadow-xs">
                        <Maximize2 className="h-3 w-3 text-accent" />
                        Zoom
                      </span>
                    </button>
                    <div className="p-4">
                      <h3 className="font-serif text-base font-semibold text-foreground">
                        {vis.title}
                      </h3>
                      <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">
                        {vis.caption}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                {cs.problem.painPoints.map((pt) => (
                  <div key={pt.title} className="p-5 bg-card border border-border rounded-sm">
                    <h3 className="font-serif text-base font-semibold text-foreground mb-1.5">
                      {pt.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{pt.detail}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* 03. Project Goals & Scope */}
            <section
              id="goals-scope"
              className="scroll-mt-24 pb-10 border-b border-border space-y-6"
            >
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs text-accent">03</span>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-foreground">
                  Project Goals &amp; Scope
                </h2>
              </div>

              <p className="text-sm sm:text-base text-foreground/90 leading-relaxed">
                {cs.goalsAndScope.aim}
              </p>

              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-accent mb-3">
                  Documented Project Objectives
                </p>
                <ol className="space-y-2">
                  {cs.goalsAndScope.objectives.map((obj, idx) => (
                    <li
                      key={obj}
                      className="flex items-start gap-3 text-sm text-muted-foreground leading-relaxed"
                    >
                      <span className="font-mono text-xs text-accent mt-0.5 shrink-0">
                        0{idx + 1}
                      </span>
                      <span>{obj}</span>
                    </li>
                  ))}
                </ol>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="p-5 bg-card border border-border rounded-sm">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-accent mb-2.5">
                    In Scope
                  </p>
                  <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground">
                    {cs.goalsAndScope.inScope.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-5 bg-secondary/40 border border-border rounded-sm">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground mb-2.5">
                    Out of Scope (Documented Boundaries)
                  </p>
                  <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground">
                    {cs.goalsAndScope.outOfScope.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="font-mono text-muted-foreground mt-0.5">—</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* 04. Understanding Requirements */}
            <section
              id="requirements"
              className="scroll-mt-24 pb-10 border-b border-border space-y-8"
            >
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs text-accent">04</span>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-foreground">
                  Understanding Requirements
                </h2>
              </div>

              {/* 5 Personas Table */}
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-accent mb-3">
                  Stakeholder &amp; User-Role Analysis (Tables 1.1 &amp; 2.1)
                </p>
                <div className="border border-border rounded-sm overflow-x-auto bg-card">
                  <table className="w-full text-left border-collapse text-xs sm:text-sm">
                    <thead>
                      <tr className="bg-secondary text-muted-foreground font-mono text-[11px]">
                        <th className="p-3 border-b border-border">Persona</th>
                        <th className="p-3 border-b border-border">Scope</th>
                        <th className="p-3 border-b border-border">Primary Responsibility</th>
                        <th className="p-3 border-b border-border">Access Boundary</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {cs.requirements.personas.map((p) => (
                        <tr key={p.role}>
                          <td className="p-3 font-semibold text-foreground align-top whitespace-nowrap">
                            {p.role}
                          </td>
                          <td className="p-3 font-mono text-xs text-accent align-top whitespace-nowrap">
                            {p.scope}
                          </td>
                          <td className="p-3 text-muted-foreground align-top">{p.responsibility}</td>
                          <td className="p-3 text-muted-foreground align-top">{p.accessBoundary}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* 8 Functional Modules */}
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-accent mb-3">
                  Functional Requirements Across 8 Modules
                </p>
                <div className="grid sm:grid-cols-2 gap-3.5">
                  {cs.requirements.functionalModules.map((mod) => (
                    <div key={mod.module} className="p-4 bg-card border border-border rounded-sm">
                      <h3 className="text-sm font-semibold text-foreground mb-1">{mod.module}</h3>
                      <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                        {mod.summary}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Non-Functional Requirements */}
              <div className="p-5 bg-card border border-border rounded-sm">
                <p className="font-mono text-[11px] uppercase tracking-wider text-accent mb-2.5">
                  Non-Functional Requirements (NFRs)
                </p>
                <ul className="space-y-2 text-sm text-muted-foreground">
                  {cs.requirements.nonFunctional.map((nfr) => (
                    <li key={nfr} className="flex items-start gap-2.5">
                      <span className="font-mono text-accent mt-0.5">—</span>
                      <span>{nfr}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* UC_PUB_002 — Create Fact Table Pipeline (User Stories, Acceptance Criteria & Spec) */}
              <div className="p-5 sm:p-6 bg-card border-2 border-primary/35 rounded-sm space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2 pb-3 border-b border-border">
                  <div>
                    <span className="font-mono text-[11px] uppercase tracking-wider text-accent block mb-1">
                      Featured Use Case Specification · {cs.factTableUseCase.id}
                    </span>
                    <h3 className="font-serif text-xl font-semibold text-foreground">
                      {cs.factTableUseCase.name}
                    </h3>
                  </div>
                  <div className="flex flex-wrap gap-1.5">
                    {cs.factTableUseCase.writeModes.map((mode) => (
                      <span
                        key={mode}
                        className="font-mono text-[11px] px-2 py-0.5 bg-secondary border border-border rounded-xs text-foreground"
                      >
                        Mode: {mode}
                      </span>
                    ))}
                  </div>
                </div>

                <p className="text-sm text-foreground/90 leading-relaxed">
                  {cs.factTableUseCase.summary}
                </p>

                <div className="grid sm:grid-cols-3 gap-3 text-xs">
                  <div className="p-3.5 bg-secondary/45 border border-border rounded-sm">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-accent mb-1.5">
                      Primary Actors
                    </p>
                    <ul className="space-y-1 text-muted-foreground">
                      {cs.factTableUseCase.actors.map((a) => (
                        <li key={a}>— {a}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="p-3.5 bg-secondary/45 border border-border rounded-sm">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-accent mb-1.5">
                      Preconditions
                    </p>
                    <ul className="space-y-1 text-muted-foreground">
                      {cs.factTableUseCase.preconditions.map((p) => (
                        <li key={p}>— {p}</li>
                      ))}
                    </ul>
                  </div>
                  <div className="p-3.5 bg-secondary/45 border border-border rounded-sm">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-accent mb-1.5">
                      Postconditions
                    </p>
                    <ul className="space-y-1 text-muted-foreground">
                      {cs.factTableUseCase.postconditions.map((p) => (
                        <li key={p}>— {p}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                {/* User Stories & Acceptance Criteria */}
                <div className="space-y-3">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-accent">
                    User Stories &amp; Acceptance Criteria
                  </p>
                  <div className="space-y-3">
                    {cs.factTableUseCase.userStories.map((us) => (
                      <div
                        key={us.id}
                        className="p-4 bg-secondary/35 border border-border rounded-sm space-y-2"
                      >
                        <div className="flex items-center gap-2">
                          <span className="font-mono text-xs px-2 py-0.5 bg-primary text-primary-foreground rounded-xs">
                            {us.id}
                          </span>
                          <h4 className="text-sm font-semibold text-foreground">{us.title}</h4>
                        </div>
                        <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed">
                          {us.story}
                        </p>
                        <ul className="space-y-1 text-xs text-muted-foreground pt-1">
                          {us.acceptanceCriteria.map((ac) => (
                            <li key={ac} className="flex items-start gap-2">
                              <Check className="h-3.5 w-3.5 text-accent shrink-0 mt-0.5" />
                              <span>{ac}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Expandable Main Flow, Alternative Flow A1, Exception Flow E1 */}
                <details className="border border-border rounded-sm bg-secondary/25">
                  <summary className="px-4 py-3 text-xs font-mono uppercase tracking-wider text-accent cursor-pointer hover:bg-secondary/50 transition-colors">
                    Expand Full Use Case Flows (Main Flow · Alternative Flow A1 · Exception Flow E1)
                  </summary>
                  <div className="px-4 pb-4 pt-2 border-t border-border space-y-3 text-xs sm:text-sm text-muted-foreground">
                    <div>
                      <p className="font-mono text-[11px] uppercase tracking-wider text-foreground mb-1.5">
                        Main Flow
                      </p>
                      <ol className="space-y-1.5">
                        {cs.factTableUseCase.mainFlow.map((step, i) => (
                          <li key={step} className="flex items-start gap-2">
                            <span className="font-mono text-accent shrink-0">{i + 1}.</span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ol>
                    </div>
                    <div className="p-3 bg-card border border-border rounded-sm">
                      <p className="text-xs text-foreground/90 leading-relaxed">
                        {cs.factTableUseCase.alternativeFlow}
                      </p>
                    </div>
                    <div className="p-3 bg-card border border-border rounded-sm">
                      <p className="text-xs text-foreground/90 leading-relaxed">
                        {cs.factTableUseCase.exceptionFlow}
                      </p>
                    </div>
                  </div>
                </details>
              </div>

              {/* Business Rules */}
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-accent mb-3">
                  Key Business Rules &amp; Validation Constraints (From Use Case Specs)
                </p>
                <div className="border border-border rounded-sm overflow-x-auto bg-card">
                  <table className="w-full text-left border-collapse text-xs sm:text-sm">
                    <thead>
                      <tr className="bg-secondary text-muted-foreground font-mono text-[11px]">
                        <th className="p-3 border-b border-border">ID</th>
                        <th className="p-3 border-b border-border">Area</th>
                        <th className="p-3 border-b border-border">Documented Rule</th>
                        <th className="p-3 border-b border-border">Ref</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {cs.requirements.businessRules.map((rule) => (
                        <tr key={rule.id}>
                          <td className="p-3 font-mono text-xs text-accent align-top whitespace-nowrap">
                            {rule.id}
                          </td>
                          <td className="p-3 font-medium text-foreground align-top whitespace-nowrap">
                            {rule.module}
                          </td>
                          <td className="p-3 text-muted-foreground align-top">{rule.rule}</td>
                          <td className="p-3 font-mono text-xs text-muted-foreground align-top whitespace-nowrap">
                            {rule.sourceRef}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Test Scenarios Excerpt */}
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-accent mb-3">
                  Sample Verification Scenarios (From Section 5.2 Software Testing)
                </p>
                <div className="border border-border rounded-sm overflow-x-auto bg-card">
                  <table className="w-full text-left border-collapse text-xs sm:text-sm">
                    <thead>
                      <tr className="bg-secondary text-muted-foreground font-mono text-[11px]">
                        <th className="p-3 border-b border-border">Feature</th>
                        <th className="p-3 border-b border-border">Scenario</th>
                        <th className="p-3 border-b border-border">Test Input</th>
                        <th className="p-3 border-b border-border">Expected Result</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {cs.requirements.testScenarios.map((tc) => (
                        <tr key={tc.scenario}>
                          <td className="p-3 font-medium text-foreground align-top">{tc.feature}</td>
                          <td className="p-3 text-accent align-top">{tc.scenario}</td>
                          <td className="p-3 text-muted-foreground align-top">{tc.inputSummary}</td>
                          <td className="p-3 text-muted-foreground align-top">{tc.expectedResult}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>

            {/* 05. System Analysis & Design */}
            <section
              id="system-design"
              className="scroll-mt-24 pb-10 border-b border-border space-y-8"
            >
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs text-accent">05</span>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-foreground">
                  System Analysis &amp; Design
                </h2>
              </div>

              {/* 4-Layer RBAC & Isolation Design */}
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-accent mb-3">
                  Multi-Layer RBAC &amp; Tenant Isolation Model (Table 2.2)
                </p>
                <div className="grid sm:grid-cols-2 gap-3.5">
                  {cs.systemDesign.isolationLayers.map((layer) => (
                    <div key={layer.layer} className="p-4 bg-card border border-border rounded-sm">
                      <p className="text-sm font-semibold text-foreground">{layer.layer}</p>
                      <p className="font-mono text-[11px] text-accent mt-1">{layer.mechanism}</p>
                      <p className="text-xs sm:text-sm text-muted-foreground mt-2 leading-relaxed">
                        {layer.purpose}
                      </p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Source Diagrams Gallery */}
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-accent mb-3">
                  Original Diagrams from Documentation (Click Any Diagram to Enlarge)
                </p>
                <div className="grid md:grid-cols-2 gap-5">
                  {cs.systemDesign.diagrams.map((diag, idx) => (
                    <div
                      key={diag.id}
                      className="bg-card border border-border rounded-sm overflow-hidden flex flex-col justify-between"
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setZoomGallery({
                            items: cs.systemDesign.diagrams.map((d) => ({
                              title: d.title,
                              src: d.src,
                              caption: `${d.figure} — ${d.caption}`,
                            })),
                            index: idx,
                            sectionLabel: "05 / System Analysis & Design",
                          })
                        }
                        className="group relative bg-background border-b border-border p-3 text-left"
                        aria-label={`Enlarge ${diag.title}`}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={withBasePath(diag.src)}
                          alt={diag.title}
                          className="w-full h-56 object-contain"
                        />
                        <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 px-2 py-1 text-[10px] font-mono bg-background/95 border border-border rounded-sm text-foreground shadow-xs">
                          <Maximize2 className="h-3 w-3 text-accent" />
                          Zoom
                        </span>
                      </button>
                      <div className="p-4">
                        <span className="font-mono text-[10px] uppercase tracking-wider text-accent">
                          {diag.figure}
                        </span>
                        <h3 className="font-serif text-base font-semibold text-foreground mt-0.5">
                          {diag.title}
                        </h3>
                        <p className="text-xs text-muted-foreground mt-1.5 leading-relaxed">
                          {diag.caption}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>

            {/* 06. Technical Understanding */}
            <section
              id="technical"
              className="scroll-mt-24 pb-10 border-b border-border space-y-5"
            >
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs text-accent">06</span>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-foreground">
                  Technical Understanding
                </h2>
              </div>

              <p className="text-sm sm:text-base text-foreground/90 leading-relaxed">
                As a Technical BA on a data platform, understanding why each technology was chosen
                helped me write realistic functional requirements and validate system behavior during
                testing:
              </p>

              <div className="border border-border rounded-sm bg-card divide-y divide-border">
                {cs.technicalStackDetails.map((item) => (
                  <div
                    key={item.name}
                    className="p-4 sm:p-5 grid sm:grid-cols-12 gap-2 sm:gap-6 items-start"
                  >
                    <div className="sm:col-span-4">
                      <p className="text-sm font-semibold text-foreground">{item.name}</p>
                      <p className="font-mono text-[11px] text-accent mt-0.5 inline-flex items-center gap-1">
                        <Layers className="h-3 w-3" />
                        {item.layer}
                      </p>
                    </div>
                    <p className="sm:col-span-8 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                      {item.role}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* 07. My Contributions */}
            <section
              id="contributions"
              className="scroll-mt-24 pb-10 border-b border-border space-y-5"
            >
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs text-accent">07</span>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-foreground">
                  My Contributions
                </h2>
              </div>

              <p className="text-sm text-muted-foreground leading-relaxed">{cs.contributions.note}</p>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="p-5 bg-card border border-border rounded-sm space-y-2.5">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-accent">
                    What I Analyzed
                  </p>
                  <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground">
                    {cs.contributions.analyzed.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="font-mono text-accent mt-0.5">—</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-5 bg-card border border-border rounded-sm space-y-2.5">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-accent">
                    What I Documented
                  </p>
                  <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground">
                    {cs.contributions.documented.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="font-mono text-accent mt-0.5">—</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-5 bg-card border border-border rounded-sm space-y-2.5">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-accent">
                    What I Designed
                  </p>
                  <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground">
                    {cs.contributions.designed.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="font-mono text-accent mt-0.5">—</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-5 bg-card border border-border rounded-sm space-y-2.5">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-accent">
                    What I Implemented &amp; Validated
                  </p>
                  <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground">
                    {cs.contributions.implementedAndValidated.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="font-mono text-accent mt-0.5">—</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="p-5 bg-secondary/55 border border-border rounded-sm">
                <p className="font-mono text-[11px] uppercase tracking-wider text-foreground mb-1.5">
                  Collaborative 3-Member Team Execution
                </p>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {cs.contributions.teamCollaborative[0]}
                </p>
              </div>
            </section>

            {/* 08. Challenges & Decisions */}
            <section
              id="challenges"
              className="scroll-mt-24 pb-10 border-b border-border space-y-5"
            >
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs text-accent">08</span>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-foreground">
                  Challenges &amp; Decisions
                </h2>
              </div>

              <div className="space-y-4">
                {cs.challenges.map((ch, idx) => (
                  <div
                    key={ch.title}
                    className="p-5 sm:p-6 bg-card border border-border rounded-sm space-y-3"
                  >
                    <div className="flex items-baseline gap-2.5">
                      <span className="font-mono text-xs text-accent">0{idx + 1}</span>
                      <h3 className="font-serif text-lg font-semibold text-foreground">
                        {ch.title}
                      </h3>
                    </div>
                    <div className="grid sm:grid-cols-2 gap-4 text-xs sm:text-sm">
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground mb-1">
                          Problem &amp; Why It Mattered
                        </p>
                        <p className="text-muted-foreground leading-relaxed">
                          {ch.problem} {ch.whyItMattered}
                        </p>
                      </div>
                      <div>
                        <p className="font-mono text-[10px] uppercase tracking-wider text-accent mb-1">
                          Decision &amp; My Contribution
                        </p>
                        <p className="text-foreground/90 leading-relaxed mb-1.5">{ch.decision}</p>
                        <p className="text-muted-foreground leading-relaxed">
                          <strong className="text-foreground font-medium">My part:</strong>{" "}
                          {ch.myContribution}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 09. Outcome & Learning */}
            <section id="outcome" className="scroll-mt-24 pb-10 border-b border-border space-y-6">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs text-accent">09</span>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-foreground">
                  Outcome &amp; Learning
                </h2>
              </div>

              <p className="text-sm sm:text-base text-foreground/90 leading-relaxed">
                {cs.outcome.implementedSummary}
              </p>

              <div className="grid sm:grid-cols-2 gap-4">
                <div className="p-5 bg-card border border-border rounded-sm">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-accent mb-2.5">
                    Demonstrated Capabilities
                  </p>
                  <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground">
                    {cs.outcome.capabilitiesDemonstrated.map((cap) => (
                      <li key={cap} className="flex items-start gap-2">
                        <Check className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                        <span>{cap}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-5 bg-secondary/40 border border-border rounded-sm">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground mb-2.5">
                    Documented Limitations
                  </p>
                  <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground">
                    {cs.outcome.limitations.map((lim) => (
                      <li key={lim} className="flex items-start gap-2">
                        <span className="font-mono text-muted-foreground mt-0.5">—</span>
                        <span>{lim}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Real UI Screenshots */}
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-accent mb-3">
                  Selected Screenshots of the Implemented Prototype (Click to Enlarge)
                </p>
                <div className="grid sm:grid-cols-2 gap-4">
                  {cs.outcome.uiScreenshots.map((shot, idx) => (
                    <div
                      key={shot.title}
                      className="bg-card border border-border rounded-sm overflow-hidden"
                    >
                      <button
                        type="button"
                        onClick={() =>
                          setZoomGallery({
                            items: cs.outcome.uiScreenshots,
                            index: idx,
                            sectionLabel: "09 / Outcome & Learning — Prototype UI",
                          })
                        }
                        className="group relative w-full text-left border-b border-border bg-background"
                        aria-label={`Enlarge ${shot.title}`}
                      >
                        {/* eslint-disable-next-line @next/next/no-img-element */}
                        <img
                          src={withBasePath(shot.src)}
                          alt={shot.title}
                          className="w-full h-48 object-cover object-top"
                        />
                        <span className="absolute bottom-2 right-2 inline-flex items-center gap-1 px-2 py-1 text-[10px] font-mono bg-background/95 border border-border rounded-sm text-foreground shadow-xs">
                          <Maximize2 className="h-3 w-3 text-accent" />
                          Zoom
                        </span>
                      </button>
                      <div className="p-3.5">
                        <h3 className="text-sm font-semibold text-foreground">{shot.title}</h3>
                        <p className="text-xs text-muted-foreground mt-1 leading-relaxed">
                          {shot.caption}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-5 bg-card border border-border rounded-sm">
                <p className="font-mono text-[11px] uppercase tracking-wider text-accent mb-1.5">
                  What I Learned
                </p>
                <p className="text-sm text-foreground/90 leading-relaxed">
                  {cs.outcome.whatILearned}
                </p>
              </div>
            </section>

            {/* 10. Reflection */}
            <section id="reflection" className="scroll-mt-24 space-y-4">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs text-accent">10</span>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-foreground">
                  Reflection
                </h2>
              </div>

              <blockquote className="p-6 bg-secondary/50 border-l-2 border-primary rounded-sm text-sm sm:text-base text-foreground/90 leading-relaxed">
                {cs.reflection}
              </blockquote>

              <div className="pt-4 flex flex-wrap items-center justify-between gap-4">
                <Link
                  href="/case-studies/home-credit-risk-intelligence"
                  className="text-xs font-mono text-accent hover:underline"
                >
                  View Home Credit Analytics Case Study →
                </Link>
                <Link
                  href="/#contact"
                  className="inline-flex items-center gap-2 px-4 py-2 text-xs font-medium rounded-sm bg-primary text-primary-foreground hover:opacity-90 transition-opacity"
                >
                  Contact Me
                </Link>
              </div>
            </section>
          </div>
        </div>
      </div>

      {/* Lightbox Modal for Diagrams & Screenshots */}
      {zoomGallery && zoomedImage && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={zoomedImage.title}
          className="fixed inset-0 z-[100] bg-black/75 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4"
          onClick={() => setZoomGallery(null)}
        >
          <div
            className="bg-card border border-border rounded-sm max-w-[95vw] xl:max-w-7xl w-full max-h-[92vh] flex flex-col overflow-hidden shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-4 py-3 border-b border-border flex items-center justify-between gap-4 shrink-0">
              <div className="min-w-0">
                <p className="font-mono text-[11px] uppercase tracking-wider text-accent">
                  {zoomGallery.sectionLabel}
                </p>
                <p className="text-sm font-semibold text-foreground">{zoomedImage.title}</p>
                <p className="text-xs text-muted-foreground">{zoomedImage.caption}</p>
              </div>
              <button
                type="button"
                onClick={() => setZoomGallery(null)}
                aria-label="Close diagram preview"
                className="p-1.5 rounded-sm border border-border hover:bg-secondary shrink-0"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="bg-background p-3 flex items-center justify-center overflow-auto flex-1">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={withBasePath(zoomedImage.src)}
                alt={zoomedImage.title}
                className="max-h-[74vh] w-full object-contain"
              />
            </div>
            {zoomGallery.items.length > 1 && (
              <div className="px-4 py-3 border-t border-border bg-secondary/40 flex items-center justify-between gap-3 shrink-0">
                <span className="font-mono text-xs text-muted-foreground">
                  Use arrow keys or buttons to navigate
                </span>
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handlePrevZoom}
                    className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-mono border border-border rounded-sm bg-card hover:bg-secondary"
                  >
                    <ChevronLeft className="h-3.5 w-3.5" />
                    Prev
                  </button>
                  <button
                    type="button"
                    onClick={handleNextZoom}
                    className="inline-flex items-center gap-1 px-3 py-1.5 text-xs font-mono border border-border rounded-sm bg-card hover:bg-secondary"
                  >
                    Next
                    <ChevronRight className="h-3.5 w-3.5" />
                  </button>
                  <span className="font-mono text-xs text-muted-foreground">
                    {zoomGallery.index + 1} / {zoomGallery.items.length}
                  </span>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </article>
  )
}
