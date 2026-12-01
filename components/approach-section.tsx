"use client"

import { useState } from "react"
import { ArrowRight } from "lucide-react"
import { baApproach } from "@/lib/portfolio-data"
import { cn } from "@/lib/utils"

export function ApproachSection() {
  const [activeStep, setActiveStep] = useState(0)
  const current = baApproach[activeStep]

  return (
    <section id="approach" className="editorial-section scroll-mt-16 bg-secondary/35">
      <div className="editorial-container">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
          <div>
            <p className="editorial-eyebrow mb-2">06 / Working Process</p>
            <h2 className="editorial-h2">How I Approach Business Analysis</h2>
          </div>
          <p className="text-sm text-muted-foreground max-w-md">
            A structured, collaborative workflow across discovery, analysis, documentation,
            validation, and cross-functional team delivery.
          </p>
        </div>

        {/* 5-Stage Process Stepper */}
        <div
          role="tablist"
          aria-label="Business Analysis Process Stages"
          className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 border border-border bg-card rounded-sm divide-y sm:divide-y-0 sm:divide-x divide-border mb-6"
        >
          {baApproach.map((stage, idx) => {
            const isSelected = idx === activeStep
            return (
              <button
                key={stage.step}
                role="tab"
                type="button"
                aria-selected={isSelected}
                onClick={() => setActiveStep(idx)}
                className={cn(
                  "p-4 sm:p-5 text-left transition-colors relative flex flex-col justify-between gap-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-ring",
                  isSelected
                    ? "bg-primary text-primary-foreground"
                    : "hover:bg-secondary/60 text-foreground"
                )}
              >
                <div className="flex items-center justify-between">
                  <span
                    className={cn(
                      "font-mono text-xs",
                      isSelected ? "text-primary-foreground/80" : "text-accent"
                    )}
                  >
                    {stage.step}
                  </span>
                  {idx < baApproach.length - 1 && (
                    <ArrowRight
                      className={cn(
                        "h-3.5 w-3.5 hidden lg:block",
                        isSelected ? "text-primary-foreground/70" : "text-muted-foreground/50"
                      )}
                    />
                  )}
                </div>
                <div>
                  <p className="font-serif text-lg font-semibold leading-tight">{stage.title}</p>
                  <p
                    className={cn(
                      "text-xs mt-1",
                      isSelected ? "text-primary-foreground/80" : "text-muted-foreground"
                    )}
                  >
                    {stage.subtitle}
                  </p>
                </div>
              </button>
            )
          })}
        </div>

        {/* Active Stage Detail Panel */}
        <div
          role="tabpanel"
          className="bg-card border border-border rounded-sm p-6 sm:p-8 grid lg:grid-cols-12 gap-8"
        >
          <div className="lg:col-span-5 space-y-3">
            <div className="flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-accent">
              <span>Stage {current.step}</span>
              <span>/</span>
              <span>{current.subtitle}</span>
            </div>
            <h3 className="font-serif text-2xl font-semibold text-foreground">{current.title}</h3>
            <p className="text-sm sm:text-base text-muted-foreground leading-relaxed">
              {current.description}
            </p>
          </div>

          <div className="lg:col-span-4 lg:border-l lg:border-border lg:pl-6 space-y-2.5">
            <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
              What I Contribute in This Stage
            </p>
            <ul className="space-y-2 text-sm text-foreground/90">
              {current.activities.map((act) => (
                <li key={act} className="flex items-start gap-2">
                  <span className="font-mono text-accent mt-0.5">—</span>
                  <span>{act}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="lg:col-span-3 lg:border-l lg:border-border lg:pl-6 space-y-2.5">
            <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
              Supporting Outputs
            </p>
            <div className="flex flex-wrap lg:flex-col gap-2">
              {current.outputs.map((out) => (
                <span
                  key={out}
                  className="px-3 py-1.5 text-xs font-mono bg-secondary border border-border rounded-sm text-foreground w-fit"
                >
                  {out}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
