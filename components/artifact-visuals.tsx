import { lakehouseCaseStudy, type ArtifactItem } from "@/lib/portfolio-data"
import { withBasePath } from "@/lib/site-config"

interface ArtifactVisualProps {
  artifact: ArtifactItem
  compact?: boolean
}

export function ArtifactVisual({ artifact, compact = false }: ArtifactVisualProps) {
  if (artifact.imageSrc) {
    return (
      <div className="w-full h-full bg-card flex items-center justify-center p-2">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={withBasePath(artifact.imageSrc)}
          alt={artifact.title}
          className={
            compact
              ? "w-full h-full object-contain max-h-48"
              : "w-full h-auto max-h-[65vh] object-contain"
          }
        />
      </div>
    )
  }

  if (artifact.tableType === "rules") {
    const roles = lakehouseCaseStudy.requirements.personas
    const rules = lakehouseCaseStudy.requirements.businessRules
    return (
      <div className="w-full h-full bg-card text-foreground p-3 sm:p-4 text-[11px] space-y-3 overflow-hidden">
        <div className="flex items-center justify-between border-b border-border pb-1.5">
          <span className="font-mono text-[10px] uppercase tracking-wider text-accent">
            RBAC Personas &amp; Business Rules
          </span>
          <span className="font-mono text-[10px] text-muted-foreground">SRS/FRS Extract</span>
        </div>

        <div className="border border-border rounded-sm overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-secondary text-muted-foreground font-mono text-[10px]">
                <th className="p-1.5 border-b border-border">Persona</th>
                <th className="p-1.5 border-b border-border">Scope</th>
                <th className="p-1.5 border-b border-border">Boundary</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-[10px]">
              {(compact ? roles.slice(0, 3) : roles).map((r) => (
                <tr key={r.role}>
                  <td className="p-1.5 font-medium text-foreground">{r.role}</td>
                  <td className="p-1.5 font-mono text-accent">{r.scope}</td>
                  <td className="p-1.5 text-muted-foreground">{r.accessBoundary}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        {!compact && (
          <div className="border border-border rounded-sm overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-secondary text-muted-foreground font-mono text-[10px]">
                  <th className="p-1.5 border-b border-border">Rule ID</th>
                  <th className="p-1.5 border-b border-border">Module</th>
                  <th className="p-1.5 border-b border-border">Documented Rule</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border text-[10px]">
                {rules.map((rule) => (
                  <tr key={rule.id}>
                    <td className="p-1.5 font-mono text-accent">{rule.id}</td>
                    <td className="p-1.5 font-medium">{rule.module}</td>
                    <td className="p-1.5 text-muted-foreground">{rule.rule}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    )
  }

  if (artifact.tableType === "testing") {
    const scenarios = lakehouseCaseStudy.requirements.testScenarios
    return (
      <div className="w-full h-full bg-card text-foreground p-3 sm:p-4 text-[11px] space-y-2.5 overflow-hidden">
        <div className="flex items-center justify-between border-b border-border pb-1.5">
          <span className="font-mono text-[10px] uppercase tracking-wider text-accent">
            Software Testing &amp; Isolation Scenarios
          </span>
          <span className="font-mono text-[10px] text-muted-foreground">Section 5.2</span>
        </div>

        <div className="border border-border rounded-sm overflow-hidden">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-secondary text-muted-foreground font-mono text-[10px]">
                <th className="p-1.5 border-b border-border">Feature</th>
                <th className="p-1.5 border-b border-border">Scenario</th>
                {!compact && <th className="p-1.5 border-b border-border">Test Input</th>}
                <th className="p-1.5 border-b border-border">Expected Result</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-border text-[10px]">
              {(compact ? scenarios.slice(0, 3) : scenarios).map((t) => (
                <tr key={t.scenario}>
                  <td className="p-1.5 font-medium align-top">{t.feature}</td>
                  <td className="p-1.5 text-accent align-top">{t.scenario}</td>
                  {!compact && <td className="p-1.5 text-muted-foreground align-top">{t.inputSummary}</td>}
                  <td className="p-1.5 text-muted-foreground align-top">{t.expectedResult}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    )
  }

  return null
}
