"use client"

import { useState, useEffect, useCallback } from "react"
import Link from "next/link"
import {
  ArrowLeft,
  ArrowRight,
  Check,
  ChevronLeft,
  ChevronRight,
  Database,
  Maximize2,
  ShieldAlert,
  X,
} from "lucide-react"
import {
  analyticalMethods,
  architectureDiagramSrc,
  biOperatingModelSteps,
  businessDiagnosis,
  criticalTerminologyRules,
  crossDashboardSyntheses,
  crossSellTable,
  dashboardImages,
  datasetFacts,
  dpdTierTable,
  homeCreditMeta,
  hypothesisRegister,
  implementationRoadmap,
  kpiGovernanceDictionary,
  martSchema,
  measurementFramework,
  methodologyScopeBoundary,
  productPerformanceTable,
  section06Data,
  stakeholderQuestions,
  strategicRecommendations,
  targetBiArchitecture,
  warehouseLayers,
  type DashboardImageAnalysis,
} from "@/lib/home-credit-data"
import { withBasePath } from "@/lib/site-config"
import { cn } from "@/lib/utils"

const tocSections = [
  { id: "hc-overview", num: "01", label: "Executive Overview" },
  { id: "hc-context", num: "02", label: "Business Context & Challenge" },
  { id: "hc-hypotheses", num: "03", label: "Questions & Hypotheses" },
  { id: "hc-dataset", num: "04", label: "Dataset & Limitations" },
  { id: "hc-architecture", num: "05", label: "Data & Warehouse Architecture" },
  { id: "hc-quality", num: "06", label: "Data Quality & Join Fan-Out" },
  { id: "hc-methodology", num: "07", label: "Analytical Methodology" },
  { id: "hc-dashboards", num: "08", label: "Five Power BI Dashboards" },
  { id: "hc-14-states", num: "09", label: "Deep Analysis (14 States)" },
  { id: "hc-synthesis", num: "10", label: "Cross-Dashboard Findings" },
  { id: "hc-diagnosis", num: "11", label: "Final Business Diagnosis" },
  { id: "hc-recommendations", num: "12", label: "Strategic Recommendations" },
  { id: "hc-bi-solution", num: "13", label: "Overall BI Solution" },
  { id: "hc-roadmap", num: "14", label: "Implementation Roadmap" },
  { id: "hc-measurement", num: "15", label: "Measurement Framework" },
  { id: "hc-conclusion", num: "16", label: "Executive Conclusion" },
]

function DashboardScreenshotCard({
  item,
  large = false,
  onZoom,
}: {
  item: DashboardImageAnalysis
  large?: boolean
  onZoom: (item: DashboardImageAnalysis) => void
}) {
  return (
    <div className="bg-card border border-border rounded-sm overflow-hidden flex flex-col justify-between">
      <div>
        <div className="px-4 py-2.5 border-b border-border bg-secondary/45 flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <span className="font-mono text-[11px] px-2 py-0.5 bg-[#991B1B] text-white rounded-xs">
              {item.number}
            </span>
            <span className="font-mono text-[11px] text-accent">{item.dashboardPage}</span>
          </div>
          <span className="font-mono text-[10px] text-muted-foreground">{item.filterContext}</span>
        </div>

        <button
          type="button"
          onClick={() => onZoom(item)}
          className="group relative w-full text-left bg-white border-b border-border block focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
          aria-label={`Zoom ${item.number}: ${item.title}`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={withBasePath(item.src)}
            alt={`${item.number} — ${item.title} (${item.filterContext})`}
            className={cn("w-full h-auto object-contain", large ? "max-h-[540px]" : "max-h-[320px]")}
          />
          <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-mono bg-background/95 border border-border rounded-sm text-foreground shadow-xs">
            <Maximize2 className="h-3 w-3 text-accent" />
            Zoom Screenshot
          </span>
        </button>
      </div>

      <div className="p-4 space-y-2">
        <h4 className="font-serif text-base sm:text-lg font-semibold text-foreground">
          {item.title}
        </h4>
        <p className="text-xs text-muted-foreground leading-relaxed">
          <strong className="text-foreground font-medium">Observation:</strong>{" "}
          {item.evidenceObservation}
        </p>
        <p className="text-xs text-muted-foreground leading-relaxed">
          <strong className="text-foreground font-medium">Implication:</strong>{" "}
          {item.businessImplication}
        </p>
      </div>
    </div>
  )
}

export function HomeCreditCaseStudy() {
  const [zoomedItem, setZoomedItem] = useState<DashboardImageAnalysis | null>(null)
  const [zoomedArch, setZoomedArch] = useState<boolean>(false)
  const [activeStateFilter, setActiveStateFilter] = useState<string>("All")

  const zoomedIndex = zoomedItem
    ? dashboardImages.findIndex((d) => d.id === zoomedItem.id)
    : -1

  const handlePrevZoom = useCallback(() => {
    if (zoomedIndex === -1) return
    setZoomedItem(dashboardImages[(zoomedIndex - 1 + dashboardImages.length) % dashboardImages.length])
  }, [zoomedIndex])

  const handleNextZoom = useCallback(() => {
    if (zoomedIndex === -1) return
    setZoomedItem(dashboardImages[(zoomedIndex + 1) % dashboardImages.length])
  }, [zoomedIndex])

  useEffect(() => {
    if (!zoomedItem && !zoomedArch) return
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setZoomedItem(null)
        setZoomedArch(false)
      }
      if (zoomedItem && e.key === "ArrowLeft") handlePrevZoom()
      if (zoomedItem && e.key === "ArrowRight") handleNextZoom()
    }
    window.addEventListener("keydown", onKeyDown)
    return () => window.removeEventListener("keydown", onKeyDown)
  }, [zoomedItem, zoomedArch, handlePrevZoom, handleNextZoom])

  const img = (id: string) => dashboardImages.find((d) => d.id === id)!

  const pageFilterOptions = [
    "All",
    "01 Portfolio Overview",
    "02 Credit Product",
    "03 Applicant Segmentation",
    "04 Credit Risk Profile",
    "05 Portfolio Trends",
  ]

  const filteredStates =
    activeStateFilter === "All"
      ? dashboardImages
      : dashboardImages.filter((d) => d.dashboardPage === activeStateFilter)

  return (
    <article className="py-10 sm:py-14">
      <div className="editorial-container">
        {/* Top Breadcrumb */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
          <Link
            href="/#case-study"
            className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-wider text-muted-foreground hover:text-foreground transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            Back to Portfolio
          </Link>
          <span className="font-mono text-xs text-muted-foreground">
            Business Data Analytics &amp; Product Analytics
          </span>
        </div>

        {/* 1. HERO & EXECUTIVE PROJECT OVERVIEW */}
        <header id="hc-overview" className="scroll-mt-24 pb-8 border-b border-border mb-10 space-y-6">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-mono text-xs px-2.5 py-0.5 bg-[#991B1B] text-white rounded-sm">
              Independent Analytics Case Study
            </span>
            <span className="font-mono text-xs text-muted-foreground">
              {homeCreditMeta.dataset}
            </span>
          </div>

          <h1 className="font-serif text-3xl sm:text-4xl lg:text-[2.75rem] font-semibold text-foreground leading-tight max-w-4xl">
            {homeCreditMeta.title}
          </h1>

          <p className="text-base sm:text-lg text-foreground/90 leading-relaxed max-w-3xl">
            {homeCreditMeta.subtitle} — integrating DuckDB SQL warehousing, star-schema data
            modeling, five-page Power BI reporting, cross-dashboard diagnosis, and a target-state
            Business Intelligence operating framework.
          </p>

          {/* Positioning Notice */}
          <div className="p-4 bg-secondary/60 border border-border rounded-sm flex items-start gap-3 text-xs sm:text-sm text-muted-foreground">
            <ShieldAlert className="h-4 w-4 text-[#991B1B] shrink-0 mt-0.5" />
            <div>
              <strong className="text-foreground font-medium">Independent Simulation Notice:</strong>{" "}
              {homeCreditMeta.positioningNotice}
            </div>
          </div>

          {/* Key Metadata Strip */}
          <dl className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4 p-4 bg-card border border-border rounded-sm text-xs">
            <div>
              <dt className="font-mono uppercase tracking-wider text-muted-foreground mb-1">
                Domain
              </dt>
              <dd className="font-medium text-foreground">{homeCreditMeta.domain}</dd>
            </div>
            <div>
              <dt className="font-mono uppercase tracking-wider text-muted-foreground mb-1">
                Scale &amp; Baseline
              </dt>
              <dd className="font-medium text-foreground">
                1,526,659 applications · 3.1437% historical default
              </dd>
            </div>
            <div>
              <dt className="font-mono uppercase tracking-wider text-muted-foreground mb-1">
                Architecture
              </dt>
              <dd className="font-medium text-foreground">
                RAW → STAGING → CORE → MART → Power BI (5 pages)
              </dd>
            </div>
            <div>
              <dt className="font-mono uppercase tracking-wider text-muted-foreground mb-1">
                Tools
              </dt>
              <dd className="text-muted-foreground">{homeCreditMeta.tools.join(" · ")}</dd>
            </div>
          </dl>
        </header>

        {/* Mobile TOC */}
        <nav
          aria-label="Case study sections"
          className="lg:hidden mb-8 p-4 bg-card border border-border rounded-sm"
        >
          <p className="font-mono text-[11px] uppercase tracking-wider text-accent mb-2.5">
            Case Study Navigation
          </p>
          <div className="flex flex-wrap gap-1.5">
            {tocSections.map((s) => (
              <a
                key={s.id}
                href={`#${s.id}`}
                className="px-2 py-1 text-xs bg-secondary/70 border border-border rounded-sm text-foreground"
              >
                {s.num}. {s.label}
              </a>
            ))}
          </div>
        </nav>

        <div className="grid lg:grid-cols-12 gap-10 items-start">
          {/* Desktop Sticky TOC */}
          <aside className="hidden lg:block lg:col-span-3 sticky top-24 space-y-5">
            <nav
              aria-label="Case study table of contents"
              className="bg-card border border-border rounded-sm p-4"
            >
              <p className="font-mono text-[11px] uppercase tracking-wider text-accent mb-3">
                Case Study Sections
              </p>
              <ol className="space-y-1.5 text-xs">
                {tocSections.map((s) => (
                  <li key={s.id}>
                    <a
                      href={`#${s.id}`}
                      className="flex items-baseline gap-2 text-muted-foreground hover:text-foreground transition-colors py-0.5"
                    >
                      <span className="font-mono text-accent">{s.num}</span>
                      <span>{s.label}</span>
                    </a>
                  </li>
                ))}
              </ol>
            </nav>

            <div className="bg-card border border-border rounded-sm p-4 text-xs space-y-2">
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#991B1B]">
                Verified Baseline
              </p>
              <p className="text-muted-foreground">
                <strong className="text-foreground">1,526,659</strong> applications
              </p>
              <p className="text-muted-foreground">
                <strong className="text-foreground">47,994</strong> historical defaults (3.1437%)
              </p>
              <p className="text-muted-foreground">
                <strong className="text-foreground">76.13bn</strong> total credit amount
              </p>
              <p className="text-muted-foreground">
                <strong className="text-foreground">2019-01-01</strong> to{" "}
                <strong className="text-foreground">2020-10-05</strong>
              </p>
            </div>
          </aside>

          {/* Main Content */}
          <div className="lg:col-span-9 space-y-14">
            {/* 2. BUSINESS CONTEXT & CENTRAL BUSINESS CHALLENGE */}
            <section id="hc-context" className="scroll-mt-24 pb-10 border-b border-border space-y-6">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs text-accent">02</span>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-foreground">
                  Business Context &amp; Central Business Challenge
                </h2>
              </div>

              <p className="text-sm sm:text-base text-foreground/90 leading-relaxed">
                A consumer lending organization offering <strong>Cash Loan</strong>,{" "}
                <strong>Consumer POS Loan</strong>, and <strong>Revolving Credit</strong> needs
                reliable visibility into portfolio scale, product performance, applicant
                composition, historical credit behavior, and financial exposure. Management cannot
                optimize application volume or risk in isolation — decisions require a balanced,
                auditable view across all dimensions.
              </p>

              <div className="p-5 bg-secondary/60 border-l-2 border-[#991B1B] rounded-sm">
                <p className="font-mono text-[11px] uppercase tracking-wider text-[#991B1B] mb-1.5">
                  Central Business Challenge
                </p>
                <p className="font-serif text-lg sm:text-xl text-foreground leading-snug">
                  {homeCreditMeta.centralQuestion}
                </p>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                {stakeholderQuestions.map((sq) => (
                  <div key={sq.domain} className="p-4 bg-card border border-border rounded-sm">
                    <h3 className="font-mono text-xs uppercase tracking-wider text-accent mb-2.5">
                      {sq.domain}
                    </h3>
                    <ul className="space-y-1.5 text-xs sm:text-sm text-muted-foreground">
                      {sq.questions.map((q) => (
                        <li key={q} className="flex items-start gap-2">
                          <span className="font-mono text-accent mt-0.5">—</span>
                          <span>{q}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </section>

            {/* 3. BUSINESS QUESTIONS & ANALYTICAL HYPOTHESES */}
            <section
              id="hc-hypotheses"
              className="scroll-mt-24 pb-10 border-b border-border space-y-6"
            >
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs text-accent">03</span>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-foreground">
                  Analytical Framework &amp; Hypothesis Register (H1–H7)
                </h2>
              </div>

              <p className="text-sm text-muted-foreground leading-relaxed">
                Before inspecting dashboards, seven structured investigation hypotheses were defined.
                These are <strong>analytical hypotheses to test</strong>, not pre-proven conclusions.
              </p>

              <div className="space-y-4">
                {hypothesisRegister.map((h) => (
                  <div key={h.id} className="p-5 bg-card border border-border rounded-sm space-y-3">
                    <div className="flex flex-wrap items-baseline justify-between gap-2">
                      <div className="flex items-baseline gap-2.5">
                        <span className="font-mono text-xs px-2 py-0.5 bg-secondary border border-border rounded-xs text-accent">
                          {h.id}
                        </span>
                        <h3 className="font-serif text-lg font-semibold text-foreground">
                          {h.title}
                        </h3>
                      </div>
                      <span className="font-mono text-[11px] text-muted-foreground">
                        {h.evidenceSource}
                      </span>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4 text-xs sm:text-sm">
                      <div className="space-y-1.5">
                        <p className="text-muted-foreground">
                          <strong className="text-foreground">Business Concern:</strong>{" "}
                          {h.businessConcern}
                        </p>
                        <p className="text-muted-foreground">
                          <strong className="text-foreground">Analytical Question:</strong>{" "}
                          {h.analyticalQuestion}
                        </p>
                        <p className="text-muted-foreground">
                          <strong className="text-foreground">Data Required:</strong>{" "}
                          {h.dataRequired}
                        </p>
                      </div>
                      <div className="space-y-1.5">
                        <p className="text-muted-foreground">
                          <strong className="text-foreground">KPIs:</strong> {h.kpis.join(", ")}
                        </p>
                        <p className="text-muted-foreground">
                          <strong className="text-foreground">Decision Value:</strong>{" "}
                          {h.decisionValue}
                        </p>
                        <p className="text-[#991B1B] dark:text-red-400">
                          <strong>Validation Limitation:</strong> {h.validationLimitation}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 4. DATASET & ANALYTICAL LIMITATIONS */}
            <section id="hc-dataset" className="scroll-mt-24 pb-10 border-b border-border space-y-6">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs text-accent">04</span>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-foreground">
                  Dataset Facts &amp; Analytical Limitations
                </h2>
              </div>

              <div className="grid lg:grid-cols-12 gap-6 items-start">
                <div className="lg:col-span-6 border border-border rounded-sm overflow-hidden bg-card">
                  <div className="px-4 py-2.5 bg-secondary/50 border-b border-border font-mono text-xs uppercase tracking-wider text-accent">
                    Verified Dataset Profile
                  </div>
                  <table className="w-full text-left border-collapse text-xs sm:text-sm">
                    <tbody className="divide-y divide-border">
                      {datasetFacts.map((row) => (
                        <tr key={row.attribute}>
                          <td className="p-2.5 text-muted-foreground">{row.attribute}</td>
                          <td className="p-2.5 font-mono font-medium text-foreground text-right">
                            {row.value}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="lg:col-span-6 p-5 bg-card border border-border rounded-sm space-y-3">
                  <p className="font-mono text-xs uppercase tracking-wider text-[#991B1B]">
                    Mandatory Terminology &amp; Analytical Boundaries
                  </p>
                  <ul className="space-y-2 text-xs sm:text-sm text-muted-foreground">
                    {criticalTerminologyRules.map((rule) => (
                      <li key={rule} className="flex items-start gap-2">
                        <span className="font-mono text-[#991B1B] mt-0.5">—</span>
                        <span>{rule}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              {/* Verified Summary Tables */}
              <div className="space-y-4">
                <p className="font-mono text-xs uppercase tracking-wider text-accent">
                  Verified Portfolio, Cross-Sell &amp; Historical DPD Reference Tables
                </p>
                <div className="border border-border rounded-sm overflow-x-auto bg-card">
                  <table className="w-full text-left border-collapse text-xs sm:text-sm">
                    <thead>
                      <tr className="bg-secondary text-muted-foreground font-mono text-[11px]">
                        <th className="p-2.5 border-b border-border">Product</th>
                        <th className="p-2.5 border-b border-border text-right">Applications</th>
                        <th className="p-2.5 border-b border-border text-right">Share</th>
                        <th className="p-2.5 border-b border-border text-right">Defaults</th>
                        <th className="p-2.5 border-b border-border text-right">Observed Default Rate</th>
                        <th className="p-2.5 border-b border-border text-right">Avg Credit Amount</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-border">
                      {productPerformanceTable.map((r) => (
                        <tr key={r.product}>
                          <td className="p-2.5 font-medium text-foreground">{r.product}</td>
                          <td className="p-2.5 font-mono text-right">{r.applications}</td>
                          <td className="p-2.5 font-mono text-right">{r.share}</td>
                          <td className="p-2.5 font-mono text-right">{r.defaults}</td>
                          <td className="p-2.5 font-mono text-right text-[#991B1B] dark:text-red-400">
                            {r.defaultRate}
                          </td>
                          <td className="p-2.5 font-mono text-right">{r.avgCredit}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <div className="border border-border rounded-sm overflow-x-auto bg-card">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="bg-secondary text-muted-foreground font-mono text-[10px]">
                          <th className="p-2.5 border-b border-border">Cross-sell Segment</th>
                          <th className="p-2.5 border-b border-border text-right">Applications</th>
                          <th className="p-2.5 border-b border-border text-right">Share</th>
                          <th className="p-2.5 border-b border-border text-right">Default Rate</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border">
                        {crossSellTable.map((r) => (
                          <tr key={r.segment}>
                            <td className="p-2.5 font-medium text-foreground">{r.segment}</td>
                            <td className="p-2.5 font-mono text-right">{r.applications}</td>
                            <td className="p-2.5 font-mono text-right">{r.share}</td>
                            <td className="p-2.5 font-mono text-right">{r.defaultRate}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="border border-border rounded-sm overflow-x-auto bg-card">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="bg-secondary text-muted-foreground font-mono text-[10px]">
                          <th className="p-2.5 border-b border-border">Historical DPD Tier</th>
                          <th className="p-2.5 border-b border-border text-right">Applications</th>
                          <th className="p-2.5 border-b border-border text-right">Default Rate</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border">
                        {dpdTierTable.map((r) => (
                          <tr key={r.tier}>
                            <td className="p-2.5 font-medium text-foreground">{r.tier}</td>
                            <td className="p-2.5 font-mono text-right">{r.applications}</td>
                            <td className="p-2.5 font-mono text-right text-[#991B1B] dark:text-red-400">
                              {r.defaultRate}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              </div>
            </section>

            {/* 5. DATA ENGINEERING & ANALYTICAL ARCHITECTURE */}
            <section
              id="hc-architecture"
              className="scroll-mt-24 pb-10 border-b border-border space-y-6"
            >
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs text-accent">05</span>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-foreground">
                  Implemented Data Warehouse &amp; Analytical Architecture
                </h2>
              </div>

              <p className="text-sm sm:text-base text-foreground/90 leading-relaxed">
                This is a file-based analytical warehouse built with{" "}
                <strong>DuckDB 2.0.1</strong> and <strong>SQL</strong>, delivering validated CSV
                exports into <strong>Power BI Desktop</strong> (separate from the proposed
                target-state operating model in Section 13).
              </p>

              {/* End-to-End Flow */}
              <div className="p-4 bg-card border border-border rounded-sm flex flex-wrap items-center gap-2 text-xs font-mono">
                {[
                  "Kaggle Parquet Sources",
                  "RAW",
                  "STAGING",
                  "CORE",
                  "MART",
                  "CSV Exports",
                  "Power BI",
                ].map((node, i, arr) => (
                  <span key={node} className="inline-flex items-center gap-2">
                    <span className="px-2.5 py-1 bg-secondary border border-border rounded-sm text-foreground">
                      {node}
                    </span>
                    {i < arr.length - 1 && <ArrowRight className="h-3.5 w-3.5 text-accent" />}
                  </span>
                ))}
              </div>

              {/* Verified Project Architecture SVG */}
              <div className="bg-card border border-border rounded-sm overflow-hidden">
                <div className="px-4 py-2.5 border-b border-border bg-secondary/45 flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-xs text-accent">
                    home_credit_data_warehouse_architecture.svg
                  </span>
                  <span className="font-mono text-[11px] text-muted-foreground">
                    DuckDB MART → CSV Exports → Power BI Desktop (File-Based Delivery)
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => setZoomedArch(true)}
                  className="group relative w-full block bg-[#0B1422] text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                  aria-label="Zoom Home Credit Data Warehouse Architecture Diagram"
                >
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={withBasePath(architectureDiagramSrc)}
                    alt="Home Credit Data Warehouse and Analytical Architecture from Kaggle Parquet sources through RAW, STAGING, CORE, MART, and CSV exports to Power BI"
                    className="w-full h-auto object-contain"
                  />
                  <span className="absolute bottom-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 text-[11px] font-mono bg-background/95 border border-border rounded-sm text-foreground shadow-xs">
                    <Maximize2 className="h-3 w-3 text-accent" />
                    Zoom Architecture SVG
                  </span>
                </button>
              </div>

              {/* Compact Layer Breakdown */}
              <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {warehouseLayers.map((l) => (
                  <div
                    key={l.layer}
                    className="p-4 bg-card border border-border rounded-sm flex flex-col justify-between gap-2.5"
                  >
                    <div className="space-y-1.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs px-2 py-0.5 bg-primary text-primary-foreground rounded-xs">
                          {l.layer}
                        </span>
                        <span className="font-mono text-[11px] text-accent">{l.technology}</span>
                      </div>
                      <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed">
                        {l.implemented}
                      </p>
                      <p className="text-xs text-muted-foreground leading-relaxed">{l.why}</p>
                    </div>
                    <p className="pt-2 border-t border-border font-mono text-[11px] text-muted-foreground">
                      Output: <span className="text-foreground">{l.output}</span>
                    </p>
                  </div>
                ))}
              </div>

              {/* MART Star Schema & Audit Views */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="p-5 bg-card border border-border rounded-sm space-y-2.5">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-accent">
                    MART Dimensions (4)
                  </p>
                  {martSchema.dimensions.map((d) => (
                    <div key={d.name} className="text-xs sm:text-sm">
                      <span className="font-mono font-semibold text-foreground break-all">
                        {d.name}
                      </span>
                      <p className="text-muted-foreground">{d.role}</p>
                    </div>
                  ))}
                </div>

                <div className="p-5 bg-card border border-border rounded-sm space-y-3">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-accent">
                    MART Facts (2) &amp; Historical Audit Views (5)
                  </p>
                  {martSchema.facts.map((f) => (
                    <div key={f.name} className="text-xs sm:text-sm">
                      <span className="font-mono font-semibold text-foreground break-all">
                        {f.name}
                      </span>
                      <p className="font-mono text-[11px] text-accent">{f.grain}</p>
                      <p className="text-muted-foreground mt-0.5">{f.role}</p>
                    </div>
                  ))}
                  <div className="pt-2 border-t border-border">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-muted-foreground mb-1.5">
                      5 Zero-Copy Historical Audit Views (Not Materialized)
                    </p>
                    <div className="flex flex-wrap gap-1.5">
                      {martSchema.auditViews.map((v) => (
                        <span
                          key={v}
                          className="font-mono text-[10px] px-2 py-0.5 bg-secondary border border-border rounded-xs text-foreground break-all"
                        >
                          {v}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* 6. DATA QUALITY & TECHNICAL CHALLENGES (5-STAGE INVESTIGATION) */}
            <section id="hc-quality" className="scroll-mt-24 pb-10 border-b border-border space-y-8">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs text-accent">06</span>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-foreground">
                  Data Quality Controls &amp; Solving One-to-Many Join Fan-Out
                </h2>
              </div>

              {/* Stage 1: Source Data Profiling */}
              <div className="space-y-4">
                <div className="flex items-baseline gap-2.5">
                  <span className="font-mono text-xs px-2 py-0.5 bg-secondary border border-border rounded-xs text-accent">
                    Stage 1
                  </span>
                  <h3 className="font-serif text-xl font-semibold text-foreground">
                    Source Data Profiling (10 Logical Entities)
                  </h3>
                </div>

                <div className="grid lg:grid-cols-12 gap-5 items-start">
                  <div className="lg:col-span-8 border border-border rounded-sm overflow-x-auto bg-card">
                    <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="bg-secondary text-muted-foreground font-mono text-[10px]">
                          <th className="p-2.5 border-b border-border">Entity</th>
                          <th className="p-2.5 border-b border-border text-right">Rows</th>
                          <th className="p-2.5 border-b border-border">Natural Grain</th>
                          <th className="p-2.5 border-b border-border text-right">Rel</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-border">
                        {section06Data.sourceEntities.map((ent) => (
                          <tr key={ent.entity}>
                            <td className="p-2 font-mono font-medium text-foreground break-all">
                              {ent.entity}
                            </td>
                            <td className="p-2 font-mono text-right">{ent.rows}</td>
                            <td className="p-2 text-muted-foreground">{ent.naturalGrain}</td>
                            <td className="p-2 font-mono text-right text-accent">
                              {ent.relationship}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  <div className="lg:col-span-4 p-4 bg-card border border-border rounded-sm space-y-3">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-accent">
                      Profiling Techniques Applied
                    </p>
                    <ul className="space-y-1.5 text-xs text-muted-foreground">
                      {section06Data.profilingTechniques.map((t) => (
                        <li key={t} className="flex items-start gap-2">
                          <span className="font-mono text-accent">—</span>
                          <span>{t}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="pt-2.5 border-t border-border text-xs font-medium text-foreground">
                      {section06Data.profilingBaseline}
                    </p>
                  </div>
                </div>
              </div>

              {/* Stage 2: Grain & Cardinality Analysis */}
              <div className="space-y-4">
                <div className="flex items-baseline gap-2.5">
                  <span className="font-mono text-xs px-2 py-0.5 bg-secondary border border-border rounded-xs text-accent">
                    Stage 2
                  </span>
                  <h3 className="font-serif text-xl font-semibold text-foreground">
                    Grain &amp; Cardinality Analysis
                  </h3>
                </div>

                <div className="grid lg:grid-cols-12 gap-5 items-stretch">
                  {/* Relational Grain Diagram */}
                  <div className="lg:col-span-7 p-4 bg-card border border-border rounded-sm space-y-3">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-accent">
                      Relational Cardinality (Independent Child Entities)
                    </p>
                    <div className="space-y-3 text-xs font-mono">
                      <div className="p-3 bg-primary text-primary-foreground rounded-sm text-center">
                        ROOT: core.application (1,526,659 rows · PK: case_id)
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div className="p-2 bg-secondary border border-border rounded-sm text-center">
                          1:1 → core.application_static
                        </div>
                        <div className="p-2 bg-secondary border border-border rounded-sm text-center">
                          0..1:1 → core.application_cb_summary
                        </div>
                      </div>
                      <div className="border-t border-border pt-2">
                        <p className="text-[10px] text-muted-foreground mb-1.5">
                          Independent 1:N Historical Child Entities (No Cross-Child Dependency):
                        </p>
                        <div className="grid grid-cols-2 sm:grid-cols-3 gap-1.5 text-[11px]">
                          {[
                            "core.person (1:N)",
                            "core.previous_application (1:N)",
                            "core.credit_bureau_a_record (1:N)",
                            "core.credit_bureau_b_record (1:N)",
                            "core.deposit_account (1:N)",
                            "core.debit_card (1:N)",
                            "core.other_product (1:N)",
                          ].map((child) => (
                            <span
                              key={child}
                              className="px-2 py-1 bg-secondary/70 border border-border rounded-xs text-foreground break-all"
                            >
                              {child}
                            </span>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Illustrative Fan-Out Example */}
                  <div className="lg:col-span-5 p-4 bg-secondary/45 border border-border rounded-sm space-y-2.5 flex flex-col justify-between">
                    <div className="space-y-2">
                      <p className="font-mono text-[10px] uppercase tracking-wider text-[#991B1B]">
                        Illustrative Fan-Out Example (Not a Measured Result)
                      </p>
                      <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed">
                        If a single application has <strong>3</strong> previous applications,{" "}
                        <strong>4</strong> CB-A records, and <strong>2</strong> debit cards, a
                        direct unaggregated join produces{" "}
                        <strong className="font-mono">3 × 4 × 2 = 24</strong> rows for one{" "}
                        <code className="font-mono">case_id</code>.
                      </p>
                      <ul className="space-y-1 text-xs text-muted-foreground pt-1">
                        <li>— Inflates application counts and credit amounts</li>
                        <li>— Duplicates historical debt across Cartesian rows</li>
                        <li>— Distorts observed default rates &amp; product rollups</li>
                      </ul>
                    </div>
                  </div>
                </div>
              </div>

              {/* Stage 3: Root Cause Investigation */}
              <div className="space-y-4">
                <div className="flex items-baseline gap-2.5">
                  <span className="font-mono text-xs px-2 py-0.5 bg-secondary border border-border rounded-xs text-accent">
                    Stage 3
                  </span>
                  <h3 className="font-serif text-xl font-semibold text-foreground">
                    Root Cause Investigation (3 Data Behaviors)
                  </h3>
                </div>

                <div className="grid lg:grid-cols-3 gap-4">
                  <div className="p-4 bg-card border border-border rounded-sm space-y-2.5 lg:col-span-2">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-accent">
                      Case A — Credit Bureau A Repeated Totals (core.credit_bureau_a_record)
                    </p>
                    <p className="text-xs sm:text-sm text-muted-foreground leading-relaxed">
                      Applicant-level totals (<code className="font-mono">existing_debt_outstanding</code>,{" "}
                      <code className="font-mono">existing_debt_overdue</code>) repeat across
                      indexed slots and require <code className="font-mono">MAX()</code>, while
                      per-slot active amounts (<code className="font-mono">total_active_outstand_debt</code>,{" "}
                      <code className="font-mono">total_active_overdue_debt</code>) require{" "}
                      <code className="font-mono">SUM()</code>.
                    </p>
                    <pre className="p-3 bg-secondary/70 border border-border rounded-sm font-mono text-[11px] text-foreground overflow-x-auto leading-relaxed">
                      {section06Data.cbaExcerptSql}
                    </pre>
                  </div>

                  <div className="space-y-4">
                    <div className="p-4 bg-card border border-border rounded-sm space-y-1.5">
                      <p className="font-mono text-[11px] uppercase tracking-wider text-accent">
                        Case B — Independent Child Rollups
                      </p>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        Six child entities (previous apps, CB-A, CB-B, deposits, debit cards, other
                        products) are aggregated independently with field-specific semantics before
                        joining to <code className="font-mono">core.application</code>.
                      </p>
                    </div>

                    <div className="p-4 bg-card border border-border rounded-sm space-y-1.5">
                      <p className="font-mono text-[11px] uppercase tracking-wider text-[#991B1B]">
                        Case C — Missingness Preservation
                      </p>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        <strong>26,183</strong> applications lack CB summary and CB-A/CB-B records.{" "}
                        <code className="font-mono">LEFT JOIN</code> plus coverage flags preserve
                        all 1,526,659 rows rather than silently dropping unmatched applications via{" "}
                        <code className="font-mono">INNER JOIN</code>.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Stage 4: SQL Transformation & Implementation (Most Visually Prominent) */}
              <div className="p-5 sm:p-6 bg-card border-2 border-primary/40 rounded-sm space-y-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-mono text-xs px-2 py-0.5 bg-primary text-primary-foreground rounded-xs">
                      Stage 4
                    </span>
                    <h3 className="font-serif text-xl sm:text-2xl font-semibold text-foreground">
                      SQL Transformation &amp; Implementation
                    </h3>
                  </div>
                  <span className="font-mono text-[11px] text-accent">
                    Source: sql/04_mart/05_fact_application.sql
                  </span>
                </div>

                {/* Step 1: Faithful SQL CTE Excerpt */}
                <div className="space-y-2">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-accent">
                    Step 1 — Independent Child Aggregation CTEs → Application Spine LEFT JOIN
                  </p>
                  <pre className="p-4 bg-[#0E1521] text-[#E5EAF2] border border-border rounded-sm font-mono text-[11px] overflow-x-auto leading-relaxed">
                    {section06Data.factCteExcerptSql}
                  </pre>
                </div>

                {/* Step 2 & 3: Visual Flow + Six Rollups */}
                <div className="grid lg:grid-cols-12 gap-4 items-start">
                  <div className="lg:col-span-6 p-4 bg-secondary/45 border border-border rounded-sm space-y-2">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-accent">
                      Step 2 &amp; 3 — Six Independent Child Rollups to case_id Grain
                    </p>
                    <ul className="space-y-1 text-xs text-muted-foreground font-mono">
                      {section06Data.sixChildRollups.map((r) => (
                        <li key={r} className="break-all">
                          {r}
                        </li>
                      ))}
                    </ul>
                    <p className="pt-2 border-t border-border text-xs text-foreground font-medium">
                      Joined 1:1 with <code className="font-mono">core.application</code> +
                      1:1 supporting tables → <code className="font-mono">mart.fact_application</code>
                    </p>
                  </div>

                  <div className="lg:col-span-6 p-4 bg-secondary/45 border border-border rounded-sm space-y-2">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-accent">
                      Step 4 — Preserve Detailed History (5 Zero-Copy Audit Views)
                    </p>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      Defined in <code className="font-mono">sql/04_mart/07_historical_fact_views.sql</code>{" "}
                      as zero-copy views over CORE (not materialized fact tables) for DuckDB SQL
                      drill-through without Power BI Import fan-out:
                    </p>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {martSchema.auditViews.map((v) => (
                        <span
                          key={v}
                          className="font-mono text-[11px] px-2 py-0.5 bg-card border border-border rounded-xs text-foreground"
                        >
                          {v}
                        </span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Stage 5: Data Quality Validation & Reconciliation */}
              <div className="space-y-4">
                <div className="flex items-baseline gap-2.5">
                  <span className="font-mono text-xs px-2 py-0.5 bg-secondary border border-border rounded-xs text-accent">
                    Stage 5
                  </span>
                  <h3 className="font-serif text-xl font-semibold text-foreground">
                    Data Quality Validation &amp; Reconciliation
                  </h3>
                </div>

                <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  <div className="p-4 bg-card border border-border rounded-sm space-y-2">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-accent">
                      Relational &amp; MART Integrity
                    </p>
                    <ul className="space-y-1.5 text-xs text-muted-foreground">
                      <li>— Zero duplicate PKs &amp; zero orphan FKs</li>
                      <li>— 100% RAW → STAGING → CORE row reconciliation</li>
                      <li>— Zero unmatched/unknown (-1) dimension keys</li>
                      <li>— Zero join fan-out (<code className="font-mono">fanout_delta = 0</code>)</li>
                      <li>— <code className="font-mono">fact_application</code>: 1,526,659 rows × 64 cols</li>
                      <li>— <code className="font-mono">fact_monthly_portfolio_snapshot</code>: 315 rows</li>
                    </ul>
                  </div>

                  <div className="p-4 bg-card border border-border rounded-sm space-y-2">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-accent">
                      CB-A Grain Transformation
                    </p>
                    <p className="text-xs font-mono text-foreground">
                      15,940,537 source rows → 1,386,273 case_id-level records → fact_application
                    </p>
                    <p className="text-xs text-muted-foreground leading-relaxed">
                      This is a grain rollup, not deletion of history. The 1,386,273 rows represent
                      applications with CB-A records (not the full 1,526,659 population), while full
                      slot history stays queryable in{" "}
                      <code className="font-mono">mart.fact_credit_bureau_a</code>.
                    </p>
                  </div>

                  <div className="p-4 bg-card border border-border rounded-sm space-y-2">
                    <p className="font-mono text-[11px] uppercase tracking-wider text-accent">
                      SQL QC Techniques &amp; Scripts
                    </p>
                    <ul className="space-y-1 text-xs text-muted-foreground">
                      {section06Data.qcTechniques.slice(0, 4).map((q) => (
                        <li key={q}>— {q}</li>
                      ))}
                    </ul>
                    <div className="pt-2 border-t border-border space-y-0.5 font-mono text-[10px] text-accent">
                      {section06Data.validationScripts.map((s) => (
                        <p key={s} className="break-all">
                          {s}
                        </p>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* 7. ANALYTICAL METHODOLOGY (6 STRUCTURED METHODS + IMPLEMENTED VS FUTURE) */}
            <section
              id="hc-methodology"
              className="scroll-mt-24 pb-10 border-b border-border space-y-6"
            >
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs text-accent">07</span>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-foreground">
                  Analytical Methodology
                </h2>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                {analyticalMethods.map((m) => (
                  <div
                    key={m.id}
                    className="p-5 bg-card border border-border rounded-sm flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-2">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs px-2 py-0.5 bg-secondary border border-border rounded-xs text-accent">
                          {m.id}
                        </span>
                        <span className="font-mono text-[11px] text-muted-foreground">
                          {m.dashboardOutput}
                        </span>
                      </div>
                      <h3 className="font-serif text-lg font-semibold text-foreground">{m.name}</h3>
                      <p className="text-xs text-foreground/90 leading-relaxed">
                        <strong>Objective:</strong> {m.objective}
                      </p>
                      <p className="text-xs text-muted-foreground leading-relaxed">
                        <strong>Business Question:</strong> {m.businessQuestion}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        <strong className="text-foreground">Techniques:</strong>{" "}
                        {m.techniques.join(" · ")}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        <strong className="text-foreground">Metrics:</strong>{" "}
                        {m.metrics.join(", ")}
                      </p>
                    </div>
                    <p className="pt-2 border-t border-border text-[11px] text-[#991B1B] dark:text-red-400">
                      <strong>Limitation:</strong> {m.limitation}
                    </p>
                  </div>
                ))}
              </div>

              {/* Implemented vs Proposed Future Work */}
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="p-5 bg-card border border-border rounded-sm space-y-2">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-accent">
                    Implemented in This Case Study
                  </p>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-muted-foreground">
                    {methodologyScopeBoundary.implemented.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <Check className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="p-5 bg-secondary/45 border border-border rounded-sm space-y-2">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-[#991B1B]">
                    Proposed Future Work (Not Implemented)
                  </p>
                  <ul className="space-y-1.5 text-xs sm:text-sm text-muted-foreground">
                    {methodologyScopeBoundary.futureScope.map((item) => (
                      <li key={item} className="flex items-start gap-2">
                        <span className="font-mono text-[#991B1B] mt-0.5">—</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>

            {/* 8. FIVE POWER BI DASHBOARD SECTIONS (STRUCTURED BY PAGE) */}
            <section
              id="hc-dashboards"
              className="scroll-mt-24 pb-10 border-b border-border space-y-10"
            >
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs text-accent">08</span>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-foreground">
                  Five Power BI Dashboard Pages (14 Documented Filter States)
                </h2>
              </div>

              {/* Page 1: Portfolio Overview */}
              <div className="space-y-4">
                <div className="border-b border-border pb-2">
                  <p className="font-mono text-xs uppercase tracking-wider text-accent">
                    Dashboard Page 01 · Folder: 1_Overview
                  </p>
                  <h3 className="font-serif text-xl font-semibold text-foreground">
                    Portfolio Overview (Baseline &amp; Year Comparison)
                  </h3>
                </div>
                <DashboardScreenshotCard item={img("img-01")} large onZoom={setZoomedItem} />
                <div className="grid md:grid-cols-2 gap-4">
                  <DashboardScreenshotCard item={img("img-02")} onZoom={setZoomedItem} />
                  <DashboardScreenshotCard item={img("img-03")} onZoom={setZoomedItem} />
                </div>
              </div>

              {/* Page 2: Credit Product Analysis */}
              <div className="space-y-4">
                <div className="border-b border-border pb-2">
                  <p className="font-mono text-xs uppercase tracking-wider text-accent">
                    Dashboard Page 02 · Folder: 2_Credit_Product
                  </p>
                  <h3 className="font-serif text-xl font-semibold text-foreground">
                    Credit Product Analysis (All Products &amp; Product Drill-Downs)
                  </h3>
                </div>
                <DashboardScreenshotCard item={img("img-04")} large onZoom={setZoomedItem} />
                <div className="grid md:grid-cols-3 gap-4">
                  <DashboardScreenshotCard item={img("img-05")} onZoom={setZoomedItem} />
                  <DashboardScreenshotCard item={img("img-06")} onZoom={setZoomedItem} />
                  <DashboardScreenshotCard item={img("img-07")} onZoom={setZoomedItem} />
                </div>
              </div>

              {/* Page 3: Applicant Segmentation */}
              <div className="space-y-4">
                <div className="border-b border-border pb-2">
                  <p className="font-mono text-xs uppercase tracking-wider text-accent">
                    Dashboard Page 03 · Folder: 3_Applicant_Segmentation
                  </p>
                  <h3 className="font-serif text-xl font-semibold text-foreground">
                    Applicant Segmentation (All Applicants &amp; Sex-Filtered Comparison)
                  </h3>
                </div>
                <DashboardScreenshotCard item={img("img-08")} large onZoom={setZoomedItem} />
                <div className="grid md:grid-cols-2 gap-4">
                  <DashboardScreenshotCard item={img("img-09")} onZoom={setZoomedItem} />
                  <DashboardScreenshotCard item={img("img-10")} onZoom={setZoomedItem} />
                </div>
              </div>

              {/* Page 4: Credit Risk Profile */}
              <div className="space-y-4">
                <div className="border-b border-border pb-2">
                  <p className="font-mono text-xs uppercase tracking-wider text-accent">
                    Dashboard Page 04 · Folder: 4_Credit_Risk_Profile
                  </p>
                  <h3 className="font-serif text-xl font-semibold text-foreground">
                    Credit Risk Profile Analysis (Historical DPD &amp; Bureau Coverage)
                  </h3>
                </div>
                <DashboardScreenshotCard item={img("img-11")} large onZoom={setZoomedItem} />
              </div>

              {/* Page 5: Portfolio Trends */}
              <div className="space-y-4">
                <div className="border-b border-border pb-2">
                  <p className="font-mono text-xs uppercase tracking-wider text-accent">
                    Dashboard Page 05 · Folder: 5_Portfolio_Trends
                  </p>
                  <h3 className="font-serif text-xl font-semibold text-foreground">
                    Portfolio Trends &amp; Credit Exposure (Complete vs. Partial Month)
                  </h3>
                </div>
                <DashboardScreenshotCard item={img("img-12")} large onZoom={setZoomedItem} />
                <div className="grid md:grid-cols-2 gap-4">
                  <DashboardScreenshotCard item={img("img-13")} onZoom={setZoomedItem} />
                  <DashboardScreenshotCard item={img("img-14")} onZoom={setZoomedItem} />
                </div>
              </div>
            </section>

            {/* 9. DEEP ANALYSIS OF ALL 14 DASHBOARD STATES */}
            <section
              id="hc-14-states"
              className="scroll-mt-24 pb-10 border-b border-border space-y-6"
            >
              <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                <div>
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs text-accent">09</span>
                    <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-foreground">
                      Deep Analytical Breakdown of All 14 Dashboard States
                    </h2>
                  </div>
                  <p className="text-sm text-muted-foreground mt-1">
                    Each state separates caption, observation, insight, implication, limitations,
                    recommendation, and validation.
                  </p>
                </div>
              </div>

              {/* Filter pills by Dashboard Page */}
              <div className="flex flex-wrap gap-1.5 p-3 bg-card border border-border rounded-sm">
                {pageFilterOptions.map((opt) => (
                  <button
                    key={opt}
                    type="button"
                    onClick={() => setActiveStateFilter(opt)}
                    className={cn(
                      "px-2.5 py-1 text-xs rounded-sm transition-colors",
                      activeStateFilter === opt
                        ? "bg-primary text-primary-foreground font-medium"
                        : "text-muted-foreground hover:text-foreground hover:bg-secondary/60"
                    )}
                  >
                    {opt}
                  </button>
                ))}
              </div>

              <div className="space-y-6">
                {filteredStates.map((item) => (
                  <article
                    key={item.id}
                    className="bg-card border border-border rounded-sm p-5 sm:p-6 space-y-4"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-3 pb-3 border-b border-border">
                      <div>
                        <div className="flex flex-wrap items-center gap-2 mb-1">
                          <span className="font-mono text-xs px-2 py-0.5 bg-[#991B1B] text-white rounded-xs">
                            {item.number}
                          </span>
                          <span className="font-mono text-xs text-accent">{item.dashboardPage}</span>
                          <span className="font-mono text-[11px] text-muted-foreground">
                            · {item.filterContext}
                          </span>
                        </div>
                        <h3 className="font-serif text-xl font-semibold text-foreground">
                          {item.title}
                        </h3>
                      </div>
                      <button
                        type="button"
                        onClick={() => setZoomedItem(item)}
                        className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-mono border border-border rounded-sm hover:bg-secondary shrink-0"
                      >
                        <Maximize2 className="h-3.5 w-3.5 text-accent" />
                        View Image
                      </button>
                    </div>

                    <p className="text-sm text-foreground/90">
                      <strong className="font-mono text-xs uppercase tracking-wider text-accent mr-2">
                        Business Question:
                      </strong>
                      {item.businessQuestion}
                    </p>

                    <div className="grid md:grid-cols-2 gap-4 text-xs sm:text-sm">
                      <div className="p-3.5 bg-secondary/40 border border-border rounded-sm space-y-1.5">
                        <p className="font-mono text-[10px] uppercase tracking-wider text-accent">
                          KPI &amp; Visual Interpretation
                        </p>
                        <ul className="space-y-1 text-muted-foreground">
                          {item.kpiInterpretation.map((k) => (
                            <li key={k} className="flex items-start gap-2">
                              <span className="font-mono text-accent">—</span>
                              <span>{k}</span>
                            </li>
                          ))}
                        </ul>
                      </div>

                      <div className="p-3.5 bg-secondary/40 border border-border rounded-sm space-y-1.5">
                        <p className="font-mono text-[10px] uppercase tracking-wider text-accent">
                          Deep Analytical Note
                        </p>
                        <ul className="space-y-1 text-muted-foreground">
                          {item.deepAnalyticalNote.map((n) => (
                            <li key={n} className="flex items-start gap-2">
                              <span className="font-mono text-accent">—</span>
                              <span>{n}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>

                    {/* Separated 6-part structure */}
                    <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-3 text-xs">
                      <div className="p-3 border border-border rounded-sm">
                        <p className="font-mono text-[10px] uppercase tracking-wider text-accent mb-1">
                          Analytical Observation
                        </p>
                        <p className="text-muted-foreground leading-relaxed">
                          {item.evidenceObservation}
                        </p>
                      </div>
                      <div className="p-3 border border-border rounded-sm">
                        <p className="font-mono text-[10px] uppercase tracking-wider text-accent mb-1">
                          Business Insight
                        </p>
                        <p className="text-muted-foreground leading-relaxed">
                          {item.businessInsight}
                        </p>
                      </div>
                      <div className="p-3 border border-border rounded-sm">
                        <p className="font-mono text-[10px] uppercase tracking-wider text-accent mb-1">
                          Business Implication
                        </p>
                        <p className="text-muted-foreground leading-relaxed">
                          {item.businessImplication}
                        </p>
                      </div>
                      <div className="p-3 border border-border rounded-sm">
                        <p className="font-mono text-[10px] uppercase tracking-wider text-[#991B1B] mb-1">
                          Limitations
                        </p>
                        <p className="text-muted-foreground leading-relaxed">{item.limitations}</p>
                      </div>
                      <div className="p-3 border border-border rounded-sm">
                        <p className="font-mono text-[10px] uppercase tracking-wider text-accent mb-1">
                          Recommendation
                        </p>
                        <p className="text-muted-foreground leading-relaxed">
                          {item.recommendedFollowUp}
                        </p>
                      </div>
                      <div className="p-3 border border-border rounded-sm">
                        <p className="font-mono text-[10px] uppercase tracking-wider text-accent mb-1">
                          Validation
                        </p>
                        <p className="text-muted-foreground leading-relaxed">
                          {item.validationMethod}
                        </p>
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            </section>

            {/* 10. CROSS-DASHBOARD FINDINGS */}
            <section
              id="hc-synthesis"
              className="scroll-mt-24 pb-10 border-b border-border space-y-6"
            >
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs text-accent">10</span>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-foreground">
                  Cross-Dashboard Analytical Synthesis
                </h2>
              </div>

              <div className="grid md:grid-cols-2 gap-5">
                {crossDashboardSyntheses.map((syn) => (
                  <div
                    key={syn.id}
                    className="p-5 bg-card border border-border rounded-sm flex flex-col justify-between gap-3"
                  >
                    <div className="space-y-2.5">
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-xs text-accent">{syn.id}</span>
                        <span className="font-mono text-[11px] text-muted-foreground">
                          {syn.evidenceRefs}
                        </span>
                      </div>
                      <h3 className="font-serif text-lg font-semibold text-foreground">
                        {syn.title}
                      </h3>
                      <ul className="space-y-1.5 text-xs sm:text-sm text-muted-foreground">
                        {syn.findings.map((f) => (
                          <li key={f} className="flex items-start gap-2">
                            <span className="font-mono text-accent">—</span>
                            <span>{f}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <p className="pt-3 border-t border-border text-xs sm:text-sm text-foreground/90 font-medium leading-relaxed">
                      {syn.conclusion}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* 11. FINAL BUSINESS DIAGNOSIS */}
            <section
              id="hc-diagnosis"
              className="scroll-mt-24 pb-10 border-b border-border space-y-6"
            >
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs text-accent">11</span>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-foreground">
                  What Does the Analysis Tell Us About the Portfolio?
                </h2>
              </div>

              <div className="divide-y divide-border border border-border rounded-sm bg-card">
                {businessDiagnosis.dimensions.map((d) => (
                  <div key={d.title} className="p-4 sm:p-5 grid sm:grid-cols-12 gap-3 items-start">
                    <h3 className="sm:col-span-4 font-serif text-base font-semibold text-foreground">
                      {d.title}
                    </h3>
                    <p className="sm:col-span-8 text-xs sm:text-sm text-muted-foreground leading-relaxed">
                      {d.summary}
                    </p>
                  </div>
                ))}
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
                {[
                  { label: "What Is Working", text: businessDiagnosis.summaryVerdict.working },
                  {
                    label: "What Requires Attention",
                    text: businessDiagnosis.summaryVerdict.requiresAttention,
                  },
                  {
                    label: "What Is Not Yet Known",
                    text: businessDiagnosis.summaryVerdict.notYetKnown,
                  },
                  {
                    label: "Investigate Next",
                    text: businessDiagnosis.summaryVerdict.investigateNext,
                  },
                ].map((box) => (
                  <div key={box.label} className="p-4 bg-secondary/45 border border-border rounded-sm">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-accent mb-1.5">
                      {box.label}
                    </p>
                    <p className="text-xs sm:text-sm text-foreground/90 leading-relaxed">
                      {box.text}
                    </p>
                  </div>
                ))}
              </div>
            </section>

            {/* 12. STRATEGIC RECOMMENDATIONS */}
            <section
              id="hc-recommendations"
              className="scroll-mt-24 pb-10 border-b border-border space-y-6"
            >
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs text-accent">12</span>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-foreground">
                  Strategic Business Recommendations
                </h2>
              </div>

              <div className="space-y-4">
                {strategicRecommendations.map((rec) => (
                  <div key={rec.id} className="p-5 bg-card border border-border rounded-sm space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2 pb-2 border-b border-border">
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono text-xs text-accent">{rec.id}</span>
                        <h3 className="font-serif text-lg font-semibold text-foreground">
                          {rec.title}
                        </h3>
                      </div>
                      <span
                        className={cn(
                          "font-mono text-[11px] px-2 py-0.5 rounded-sm",
                          rec.priority === "High"
                            ? "bg-[#991B1B] text-white"
                            : "bg-secondary text-foreground border border-border"
                        )}
                      >
                        Proposed Priority: {rec.priority}
                      </span>
                    </div>

                    <div className="grid md:grid-cols-2 gap-4 text-xs sm:text-sm">
                      <div className="space-y-2">
                        <p className="text-muted-foreground">
                          <strong className="text-foreground">Business Problem:</strong>{" "}
                          {rec.businessProblem}
                        </p>
                        <div>
                          <strong className="text-foreground block mb-1">Supporting Evidence:</strong>
                          <ul className="space-y-1 text-muted-foreground">
                            {rec.supportingEvidence.map((ev) => (
                              <li key={ev}>— {ev}</li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <strong className="text-foreground block mb-1">Proposed Actions:</strong>
                          <ul className="space-y-1 text-muted-foreground">
                            {rec.proposedActions.map((act) => (
                              <li key={act}>— {act}</li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="space-y-2">
                        <p className="text-muted-foreground">
                          <strong className="text-foreground">Target Stakeholders:</strong>{" "}
                          {rec.targetStakeholders.join(", ")}
                        </p>
                        <p className="text-muted-foreground">
                          <strong className="text-foreground">Expected Business Value:</strong>{" "}
                          {rec.expectedValue}
                        </p>
                        <p className="text-muted-foreground">
                          <strong className="text-foreground">KPIs:</strong> {rec.kpis.join(" · ")}
                        </p>
                        <p className="text-muted-foreground">
                          <strong className="text-foreground">Validation Method:</strong>{" "}
                          {rec.validationMethod}
                        </p>
                        <p className="text-[#991B1B] dark:text-red-400">
                          <strong>Risks &amp; Limitations:</strong> {rec.risksAndLimitations}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Priority Matrix */}
              <div className="border border-border rounded-sm overflow-x-auto bg-card">
                <div className="px-4 py-2.5 bg-secondary/50 border-b border-border font-mono text-xs uppercase tracking-wider text-accent">
                  Proposed Recommendation Priority Matrix (Not Approved Policy)
                </div>
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-secondary text-muted-foreground font-mono text-[11px]">
                      <th className="p-2.5 border-b border-border">Recommendation</th>
                      <th className="p-2.5 border-b border-border">Proposed Priority</th>
                      <th className="p-2.5 border-b border-border">Rationale</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {strategicRecommendations.map((r) => (
                      <tr key={r.id}>
                        <td className="p-2.5 font-medium text-foreground">{r.title}</td>
                        <td className="p-2.5 font-mono text-xs">{r.priority}</td>
                        <td className="p-2.5 text-muted-foreground">{r.priorityReason}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* 13. OVERALL BI SOLUTION RECOMMENDATION */}
            <section
              id="hc-bi-solution"
              className="scroll-mt-24 pb-10 border-b border-border space-y-6"
            >
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs text-accent">13</span>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-foreground">
                  Overall Business Intelligence Solution Recommendation (Proposed Target State)
                </h2>
              </div>

              <div className="border border-border rounded-sm overflow-x-auto bg-card">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead>
                    <tr className="bg-secondary text-muted-foreground font-mono text-[11px]">
                      <th className="p-3 border-b border-border">Target BI Layer</th>
                      <th className="p-3 border-b border-border">Responsibility</th>
                      <th className="p-3 border-b border-border">Project Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {targetBiArchitecture.map((row) => (
                      <tr key={row.biLayer}>
                        <td className="p-3 font-medium text-foreground">{row.biLayer}</td>
                        <td className="p-3 text-muted-foreground">{row.responsibility}</td>
                        <td className="p-3 font-mono text-xs text-accent">
                          {row.existingImplementation}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* KPI Governance Dictionary */}
              <div className="border border-border rounded-sm overflow-x-auto bg-card">
                <div className="px-4 py-2.5 bg-secondary/50 border-b border-border font-mono text-xs uppercase tracking-wider text-accent">
                  Centralized KPI Governance Dictionary
                </div>
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-secondary text-muted-foreground font-mono text-[10px]">
                      <th className="p-2.5 border-b border-border">KPI</th>
                      <th className="p-2.5 border-b border-border">Definition &amp; Formula</th>
                      <th className="p-2.5 border-b border-border">Grain</th>
                      <th className="p-2.5 border-b border-border">Interpretation Caveat</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {kpiGovernanceDictionary.map((k) => (
                      <tr key={k.kpi}>
                        <td className="p-2.5 font-medium text-foreground">{k.kpi}</td>
                        <td className="p-2.5 text-muted-foreground">
                          {k.definition} (<code className="font-mono text-accent">{k.formula}</code>)
                        </td>
                        <td className="p-2.5 font-mono">{k.grain}</td>
                        <td className="p-2.5 text-muted-foreground">{k.caveat}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {/* 5-Step BI Operating Model */}
              <div>
                <p className="font-mono text-xs uppercase tracking-wider text-accent mb-3">
                  Proposed Recurring BI Operating Model
                </p>
                <div className="grid sm:grid-cols-2 lg:grid-cols-5 gap-3">
                  {biOperatingModelSteps.map((s) => (
                    <div key={s.step} className="p-4 bg-card border border-border rounded-sm space-y-2">
                      <span className="font-mono text-xs text-accent">{s.step}</span>
                      <h3 className="font-serif text-sm font-semibold text-foreground">{s.title}</h3>
                      <ul className="space-y-1 text-[11px] text-muted-foreground">
                        {s.items.map((it) => (
                          <li key={it}>— {it}</li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
              </div>

              <div className="p-5 bg-secondary/60 border-l-2 border-primary rounded-sm text-sm text-foreground/90 leading-relaxed">
                <span className="font-mono text-[11px] uppercase tracking-wider text-accent block mb-1.5">
                  Target-State BI Recommendation (Proposed — Not Yet Deployed in Production)
                </span>
                &ldquo;Establish a centralized, governed lending Business Intelligence framework built
                around Portfolio Intelligence, Product Performance Intelligence, and Credit Risk
                &amp; Data Quality Intelligence. Use a standardized analytical warehouse and KPI
                layer as the foundation, supported by role-oriented Power BI dashboards and a
                recurring business review process. Prioritize product concentration monitoring, Cash
                Loan exposure investigation, historical delinquency monitoring, credit bureau data
                coverage, and reporting-period integrity. Once the BI foundation is reliable,
                extend the framework through controlled product experiments and validated predictive
                analytics. This approach creates a practical path from descriptive portfolio
                visibility toward more disciplined, evidence-based lending decisions.&rdquo;
              </div>
            </section>

            {/* 14. IMPLEMENTATION ROADMAP */}
            <section
              id="hc-roadmap"
              className="scroll-mt-24 pb-10 border-b border-border space-y-6"
            >
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs text-accent">14</span>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-foreground">
                  Implementation Roadmap (4 Workstreams)
                </h2>
              </div>

              <div className="grid md:grid-cols-2 gap-4">
                {implementationRoadmap.map((ws) => (
                  <div key={ws.workstream} className="p-5 bg-card border border-border rounded-sm space-y-3">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <span className="font-mono text-xs text-accent">{ws.horizon}</span>
                      <span
                        className={cn(
                          "font-mono text-[10px] px-2 py-0.5 rounded-sm border",
                          ws.status === "Future Scope Only"
                            ? "bg-secondary text-[#991B1B] border-[#991B1B]/40"
                            : "bg-secondary text-foreground border-border"
                        )}
                      >
                        {ws.status}
                      </span>
                    </div>
                    <h3 className="font-serif text-lg font-semibold text-foreground">
                      {ws.workstream}
                    </h3>
                    <ul className="space-y-1 text-xs sm:text-sm text-muted-foreground">
                      {ws.activities.map((a) => (
                        <li key={a}>— {a}</li>
                      ))}
                    </ul>
                    <div className="pt-2 border-t border-border flex flex-wrap gap-1.5">
                      {ws.deliverables.map((d) => (
                        <span
                          key={d}
                          className="font-mono text-[10px] px-2 py-0.5 bg-secondary/70 border border-border rounded-sm text-foreground"
                        >
                          {d}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 15. MEASUREMENT & VALIDATION FRAMEWORK */}
            <section
              id="hc-measurement"
              className="scroll-mt-24 pb-10 border-b border-border space-y-6"
            >
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs text-accent">15</span>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-foreground">
                  Measurement &amp; Validation Framework
                </h2>
              </div>

              <div className="border border-border rounded-sm overflow-x-auto bg-card">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="bg-secondary text-muted-foreground font-mono text-[10px]">
                      <th className="p-2.5 border-b border-border">Initiative</th>
                      <th className="p-2.5 border-b border-border">Baseline</th>
                      <th className="p-2.5 border-b border-border">Comparison Method</th>
                      <th className="p-2.5 border-b border-border">Success KPI</th>
                      <th className="p-2.5 border-b border-border">Unintended Risk</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-border">
                    {measurementFramework.map((m) => (
                      <tr key={m.initiative}>
                        <td className="p-2.5 font-medium text-foreground align-top">
                          {m.initiative}
                        </td>
                        <td className="p-2.5 text-muted-foreground align-top">{m.baseline}</td>
                        <td className="p-2.5 text-muted-foreground align-top">
                          {m.comparisonMethod}
                        </td>
                        <td className="p-2.5 text-muted-foreground align-top">{m.successKpi}</td>
                        <td className="p-2.5 text-[#991B1B] dark:text-red-400 align-top">
                          {m.unintendedConsequences}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>

            {/* 16. EXECUTIVE CONCLUSION */}
            <section id="hc-conclusion" className="scroll-mt-24 space-y-6">
              <div className="flex items-baseline gap-3">
                <span className="font-mono text-xs text-accent">16</span>
                <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-foreground">
                  Executive Summary — From Portfolio Visibility to Better Lending Decisions
                </h2>
              </div>

              <div className="grid sm:grid-cols-2 gap-4 text-xs sm:text-sm">
                <div className="p-5 bg-card border border-border rounded-sm space-y-2">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-accent">
                    What the Analysis Revealed
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    Across 1,526,659 applications (76.13bn credit, 3.1437% historical default),
                    Consumer POS Loan drives volume (64.74%) while Cash Loan carries the largest
                    ticket size (79,402.50) and highest observed default (3.3409%). Historical DPD
                    shows a 5.27 pp spread (&gt; 30 DPD at 7.4616%), while 65.39% unknown tenure,
                    early-2019 bureau gaps, and 5-day Oct 2020 coverage require explicit controls.
                  </p>
                </div>

                <div className="p-5 bg-card border border-border rounded-sm space-y-2">
                  <p className="font-mono text-[11px] uppercase tracking-wider text-accent">
                    What Remains Unvalidated
                  </p>
                  <p className="text-muted-foreground leading-relaxed">
                    Descriptive patterns do not prove causation; no persistent customer ID exists;
                    3.1437% is historical default rather than predicted PD; and multivariate
                    segmentation or predictive ML modeling remains future scope.
                  </p>
                </div>
              </div>

              <blockquote className="p-6 bg-secondary/60 border-l-2 border-[#991B1B] rounded-sm text-sm sm:text-base text-foreground leading-relaxed">
                <span className="font-mono text-[11px] uppercase tracking-wider text-[#991B1B] block mb-1.5">
                  Final Management Recommendation
                </span>
                &ldquo;Establish a product-level portfolio intelligence and historical risk-monitoring
                framework first. Prioritize visibility into product concentration, Cash Loan exposure,
                historical delinquency, credit bureau coverage, and reporting-period integrity. Use
                these insights to define targeted product and risk investigations, then validate
                proposed interventions through comparable-segment analysis or controlled experiments
                before changing lending policies.&rdquo;
              </blockquote>

              <div className="pt-4 flex flex-wrap items-center justify-between gap-4 border-t border-border">
                <Link
                  href="/case-studies/multi-tenant-lakehouse"
                  className="text-xs font-mono text-accent hover:underline"
                >
                  View Technical Thesis Case Study: Multi-tenant Lakehouse Platform →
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

      {/* Lightbox Modal with Prev/Next across all 14 screenshots */}
      {zoomedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={`${zoomedItem.number}: ${zoomedItem.title}`}
          className="fixed inset-0 z-50 bg-foreground/75 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setZoomedItem(null)}
        >
          <div
            className="bg-card border border-border rounded-sm max-w-6xl w-full max-h-[92vh] flex flex-col overflow-hidden shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-4 py-3 border-b border-border flex items-start justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-0.5">
                  <span className="font-mono text-xs px-2 py-0.5 bg-[#991B1B] text-white rounded-xs">
                    {zoomedItem.number}
                  </span>
                  <span className="font-mono text-xs text-accent">{zoomedItem.dashboardPage}</span>
                  <span className="font-mono text-[11px] text-muted-foreground">
                    · {zoomedItem.filterContext}
                  </span>
                </div>
                <p className="font-serif text-lg font-semibold text-foreground">
                  {zoomedItem.title}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setZoomedItem(null)}
                aria-label="Close screenshot preview"
                className="p-1.5 rounded-sm border border-border hover:bg-secondary shrink-0"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="overflow-y-auto bg-white p-3 flex items-center justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={withBasePath(zoomedItem.src)}
                alt={`${zoomedItem.number} — ${zoomedItem.title}`}
                className="max-h-[70vh] w-auto object-contain"
              />
            </div>

            <div className="px-4 py-3 border-t border-border bg-secondary/40 flex flex-wrap items-center justify-between gap-3">
              <p className="text-xs text-muted-foreground max-w-2xl">
                <strong className="text-foreground">Observation:</strong>{" "}
                {zoomedItem.evidenceObservation}
              </p>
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
                  {zoomedIndex + 1} / {dashboardImages.length}
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Architecture SVG Lightbox Modal */}
      {zoomedArch && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label="Home Credit Data Warehouse Architecture Diagram"
          className="fixed inset-0 z-50 bg-foreground/75 backdrop-blur-xs flex items-center justify-center p-4"
          onClick={() => setZoomedArch(false)}
        >
          <div
            className="bg-card border border-border rounded-sm max-w-6xl w-full max-h-[92vh] flex flex-col overflow-hidden shadow-xl"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="px-4 py-3 border-b border-border flex items-center justify-between gap-4">
              <div>
                <p className="font-mono text-xs text-accent">
                  home_credit_data_warehouse_architecture.svg
                </p>
                <p className="font-serif text-lg font-semibold text-foreground">
                  Implemented DuckDB Data Warehouse &amp; Power BI Architecture
                </p>
              </div>
              <button
                type="button"
                onClick={() => setZoomedArch(false)}
                aria-label="Close architecture diagram"
                className="p-1.5 rounded-sm border border-border hover:bg-secondary shrink-0"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="overflow-y-auto bg-[#0B1422] p-3 flex items-center justify-center">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={withBasePath(architectureDiagramSrc)}
                alt="Home Credit Data Warehouse and Analytical Architecture"
                className="max-h-[78vh] w-auto object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </article>
  )
}
