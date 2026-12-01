import type { ArtifactVisualType } from "@/lib/portfolio-data"

interface ArtifactVisualProps {
  type: ArtifactVisualType
  compact?: boolean
}

export function ArtifactVisual({ type, compact = false }: ArtifactVisualProps) {
  switch (type) {
    case "brd-table":
      return (
        <div className="w-full h-full bg-card text-foreground p-3 sm:p-4 text-[11px] font-sans overflow-hidden">
          <div className="flex items-center justify-between border-b border-border pb-2 mb-2.5">
            <span className="font-mono text-[10px] uppercase tracking-wider text-accent">
              BRD Excerpt · 7 Core Areas
            </span>
            <span className="font-mono text-[10px] text-muted-foreground">Anonymized</span>
          </div>
          <div className="border border-border rounded-sm overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-secondary text-muted-foreground font-mono text-[10px]">
                  <th className="p-1.5 sm:p-2 border-b border-border">ID</th>
                  <th className="p-1.5 sm:p-2 border-b border-border">Product Area</th>
                  <th className="p-1.5 sm:p-2 border-b border-border">Business & Validation Rule</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border text-[11px]">
                <tr>
                  <td className="p-1.5 sm:p-2 font-mono text-accent align-top">BR-01</td>
                  <td className="p-1.5 sm:p-2 font-medium align-top">Assessment Intake</td>
                  <td className="p-1.5 sm:p-2 text-muted-foreground">
                    Submission blocked if mandatory evidence attachment or severity score is missing.
                  </td>
                </tr>
                <tr>
                  <td className="p-1.5 sm:p-2 font-mono text-accent align-top">BR-04</td>
                  <td className="p-1.5 sm:p-2 font-medium align-top">Review Workflow</td>
                  <td className="p-1.5 sm:p-2 text-muted-foreground">
                    Only assigned Reviewer role may transition status from Pending Review to Approved.
                  </td>
                </tr>
                {!compact && (
                  <>
                    <tr>
                      <td className="p-1.5 sm:p-2 font-mono text-accent align-top">BR-09</td>
                      <td className="p-1.5 sm:p-2 font-medium align-top">Mitigation Plan</td>
                      <td className="p-1.5 sm:p-2 text-muted-foreground">
                        Target due date must be ≥ current date; overdue items trigger audit flag.
                      </td>
                    </tr>
                    <tr>
                      <td className="p-1.5 sm:p-2 font-mono text-accent align-top">BR-14</td>
                      <td className="p-1.5 sm:p-2 font-medium align-top">Audit Trail</td>
                      <td className="p-1.5 sm:p-2 text-muted-foreground">
                        Immutable actor ID, UTC timestamp, and previous/new state recorded per change.
                      </td>
                    </tr>
                  </>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )

    case "user-stories":
      return (
        <div className="w-full h-full bg-card text-foreground p-3 sm:p-4 text-[11px] space-y-2 overflow-hidden">
          <div className="flex items-center justify-between border-b border-border pb-2">
            <span className="font-mono text-[10px] uppercase tracking-wider text-accent">
              User Story Backlog
            </span>
            <span className="font-mono text-[10px] text-muted-foreground">Multi-Tenant SaaS</span>
          </div>
          {[
            {
              id: "US-102",
              persona: "Tenant Admin",
              story:
                "Manage health centers and assign staff roles within my tenant boundary so clinical access stays isolated.",
            },
            {
              id: "US-208",
              persona: "Patient",
              story:
                "Review the Privacy Policy and complete intake questionnaires step-by-step with clear validation hints.",
            },
            ...(!compact
              ? [
                  {
                    id: "US-214",
                    persona: "Patient",
                    story:
                      "Search 32 FAQ guidance entries before submitting a questionnaire so I understand data usage.",
                  },
                ]
              : []),
          ].map((item) => (
            <div key={item.id} className="p-2.5 rounded-sm border border-border bg-secondary/40">
              <div className="flex items-center justify-between mb-1">
                <span className="font-mono text-[10px] font-medium text-accent">{item.id}</span>
                <span className="font-mono text-[10px] px-1.5 py-0.5 rounded-sm bg-background border border-border">
                  As a {item.persona}
                </span>
              </div>
              <p className="text-muted-foreground leading-snug">{item.story}</p>
            </div>
          ))}
        </div>
      )

    case "acceptance-criteria":
      return (
        <div className="w-full h-full bg-card text-foreground p-3 sm:p-4 text-[11px] space-y-2.5 overflow-hidden">
          <div className="flex items-center justify-between border-b border-border pb-2">
            <span className="font-mono text-[10px] uppercase tracking-wider text-accent">
              Acceptance Criteria · GWT
            </span>
            <span className="font-mono text-[10px] text-muted-foreground">Risk Module</span>
          </div>
          <div className="p-2.5 rounded-sm border border-border bg-secondary/40 space-y-1.5">
            <p className="font-mono text-[10px] text-accent">AC-01 · Mandatory Risk Justification</p>
            <p>
              <strong className="font-semibold">Given</strong> a user selects High severity on a
              compliance item,
            </p>
            <p>
              <strong className="font-semibold">When</strong> they submit without a mitigation
              summary,
            </p>
            <p>
              <strong className="font-semibold">Then</strong> the API returns HTTP 400 and highlights
              the required rationale field.
            </p>
          </div>
          {!compact && (
            <div className="p-2.5 rounded-sm border border-border bg-secondary/40 space-y-1.5">
              <p className="font-mono text-[10px] text-accent">AC-02 · Role Guard</p>
              <p>
                <strong className="font-semibold">Given</strong> a standard Contributor session,
              </p>
              <p>
                <strong className="font-semibold">When</strong> calling the approval endpoint directly,
              </p>
              <p>
                <strong className="font-semibold">Then</strong> the system rejects with HTTP 403 and
                preserves the current workflow state.
              </p>
            </div>
          )}
        </div>
      )

    case "bpmn-diagram":
      return (
        <div className="w-full h-full bg-card text-foreground p-3 sm:p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-border pb-1.5 mb-2">
            <span className="font-mono text-[10px] uppercase tracking-wider text-accent">
              BPMN Swimlane · Intake Flow
            </span>
            <span className="font-mono text-[10px] text-muted-foreground">Illustrative</span>
          </div>
          <svg
            viewBox="0 0 520 210"
            className="w-full h-auto"
            role="img"
            aria-label="Illustrative BPMN swimlane diagram for patient intake and staff review"
          >
            {/* Swimlane rows */}
            <rect x="8" y="10" width="504" height="62" fill="none" stroke="currentColor" strokeOpacity="0.2" />
            <rect x="8" y="72" width="504" height="64" fill="none" stroke="currentColor" strokeOpacity="0.2" />
            <rect x="8" y="136" width="504" height="64" fill="none" stroke="currentColor" strokeOpacity="0.2" />

            <text x="18" y="45" fontSize="9" fill="currentColor" opacity="0.7" fontFamily="monospace">
              PATIENT
            </text>
            <text x="18" y="108" fontSize="9" fill="currentColor" opacity="0.7" fontFamily="monospace">
              SYSTEM
            </text>
            <text x="18" y="172" fontSize="9" fill="currentColor" opacity="0.7" fontFamily="monospace">
              STAFF
            </text>

            {/* Start event */}
            <circle cx="92" cy="41" r="10" fill="none" stroke="#2B5B84" strokeWidth="2" />
            <line x1="102" y1="41" x2="128" y2="41" stroke="#2B5B84" strokeWidth="1.5" />

            {/* Task 1 */}
            <rect x="128" y="24" width="96" height="34" rx="4" fill="#1D3557" fillOpacity="0.08" stroke="#1D3557" strokeWidth="1.2" />
            <text x="176" y="44" fontSize="9" textAnchor="middle" fill="currentColor">
              Accept Agreement
            </text>

            {/* Arrow down to System */}
            <line x1="176" y1="58" x2="176" y2="87" stroke="#2B5B84" strokeWidth="1.4" />

            {/* System task */}
            <rect x="128" y="87" width="96" height="34" rx="4" fill="#1D3557" fillOpacity="0.08" stroke="#1D3557" strokeWidth="1.2" />
            <text x="176" y="107" fontSize="9" textAnchor="middle" fill="currentColor">
              Validate Answers
            </text>

            {/* Gateway */}
            <line x1="224" y1="104" x2="262" y2="104" stroke="#2B5B84" strokeWidth="1.4" />
            <polygon points="280,86 298,104 280,122 262,104" fill="#2B5B84" fillOpacity="0.12" stroke="#2B5B84" strokeWidth="1.4" />
            <text x="280" y="107" fontSize="9" textAnchor="middle" fill="currentColor">
              Valid?
            </text>

            {/* Invalid branch up */}
            <path d="M 280 86 L 280 41 L 320 41" fill="none" stroke="#B42318" strokeWidth="1.2" strokeDasharray="3 2" />
            <rect x="320" y="24" width="92" height="34" rx="4" fill="#B42318" fillOpacity="0.08" stroke="#B42318" strokeWidth="1.1" />
            <text x="366" y="44" fontSize="9" textAnchor="middle" fill="currentColor">
              Fix Missing Fields
            </text>

            {/* Valid branch down */}
            <path d="M 280 122 L 280 168 L 320 168" fill="none" stroke="#2B5B84" strokeWidth="1.4" />
            <rect x="320" y="151" width="110" height="34" rx="4" fill="#1D3557" fillOpacity="0.08" stroke="#1D3557" strokeWidth="1.2" />
            <text x="375" y="171" fontSize="9" textAnchor="middle" fill="currentColor">
              Review Tenant Intake
            </text>

            {/* End event */}
            <line x1="430" y1="168" x2="462" y2="168" stroke="#2B5B84" strokeWidth="1.4" />
            <circle cx="474" cy="168" r="10" fill="none" stroke="#1D3557" strokeWidth="3" />
          </svg>
        </div>
      )

    case "use-case-diagram":
      return (
        <div className="w-full h-full bg-card text-foreground p-3 sm:p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-border pb-1.5 mb-2">
            <span className="font-mono text-[10px] uppercase tracking-wider text-accent">
              Use Case Model · Lakehouse
            </span>
            <span className="font-mono text-[10px] text-muted-foreground">System Boundary</span>
          </div>
          <svg
            viewBox="0 0 520 210"
            className="w-full h-auto"
            role="img"
            aria-label="Use case diagram for Multi-tenant Lakehouse Platform"
          >
            {/* System Boundary */}
            <rect x="115" y="12" width="290" height="186" rx="4" fill="#1D3557" fillOpacity="0.03" stroke="currentColor" strokeOpacity="0.35" />
            <text x="260" y="28" fontSize="9.5" textAnchor="middle" fontFamily="monospace" fill="currentColor">
              Multi-Tenant Lakehouse Control Plane
            </text>

            {/* Actor Left 1: Platform Admin */}
            <circle cx="46" cy="52" r="8" fill="none" stroke="#1D3557" strokeWidth="1.5" />
            <line x1="46" y1="60" x2="46" y2="82" stroke="#1D3557" strokeWidth="1.5" />
            <line x1="34" y1="68" x2="58" y2="68" stroke="#1D3557" strokeWidth="1.5" />
            <line x1="46" y1="82" x2="36" y2="96" stroke="#1D3557" strokeWidth="1.5" />
            <line x1="46" y1="82" x2="56" y2="96" stroke="#1D3557" strokeWidth="1.5" />
            <text x="46" y="110" fontSize="8.5" textAnchor="middle" fill="currentColor">
              Platform Admin
            </text>

            {/* Actor Left 2: Tenant Admin */}
            <circle cx="46" cy="142" r="8" fill="none" stroke="#2B5B84" strokeWidth="1.5" />
            <line x1="46" y1="150" x2="46" y2="170" stroke="#2B5B84" strokeWidth="1.5" />
            <line x1="34" y1="157" x2="58" y2="157" stroke="#2B5B84" strokeWidth="1.5" />
            <line x1="46" y1="170" x2="36" y2="184" stroke="#2B5B84" strokeWidth="1.5" />
            <line x1="46" y1="170" x2="56" y2="184" stroke="#2B5B84" strokeWidth="1.5" />
            <text x="46" y="198" fontSize="8.5" textAnchor="middle" fill="currentColor">
              Tenant Admin
            </text>

            {/* Actor Right: RDBMS Source */}
            <rect x="435" y="88" width="70" height="36" rx="3" fill="none" stroke="currentColor" strokeOpacity="0.45" />
            <text x="470" y="109" fontSize="8.5" textAnchor="middle" fill="currentColor">
              RDBMS Sources
            </text>

            {/* Use cases */}
            <ellipse cx="220" cy="60" rx="74" ry="16" fill="#1D3557" fillOpacity="0.08" stroke="#1D3557" strokeWidth="1.2" />
            <text x="220" y="63" fontSize="8.5" textAnchor="middle" fill="currentColor">
              Provision Tenant &amp; RBAC
            </text>

            <ellipse cx="220" cy="105" rx="74" ry="16" fill="#1D3557" fillOpacity="0.08" stroke="#1D3557" strokeWidth="1.2" />
            <text x="220" y="108" fontSize="8.5" textAnchor="middle" fill="currentColor">
              Register &amp; Test RDBMS
            </text>

            <ellipse cx="220" cy="150" rx="74" ry="16" fill="#1D3557" fillOpacity="0.08" stroke="#1D3557" strokeWidth="1.2" />
            <text x="220" y="153" fontSize="8.5" textAnchor="middle" fill="currentColor">
              Trigger CDC Sync Job
            </text>

            <ellipse cx="342" cy="128" rx="52" ry="15" fill="#2B5B84" fillOpacity="0.1" stroke="#2B5B84" strokeWidth="1.1" />
            <text x="342" y="131" fontSize="8" textAnchor="middle" fill="currentColor">
              Verify Tenant Scope
            </text>

            {/* Associations */}
            <line x1="60" y1="68" x2="146" y2="60" stroke="currentColor" strokeOpacity="0.5" />
            <line x1="60" y1="156" x2="146" y2="105" stroke="currentColor" strokeOpacity="0.5" />
            <line x1="60" y1="160" x2="146" y2="150" stroke="currentColor" strokeOpacity="0.5" />
            <line x1="294" y1="105" x2="435" y2="105" stroke="currentColor" strokeOpacity="0.5" />
            <line x1="294" y1="150" x2="314" y2="138" stroke="#2B5B84" strokeDasharray="3 2" />
          </svg>
        </div>
      )

    case "sequence-diagram":
      return (
        <div className="w-full h-full bg-card text-foreground p-3 sm:p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-border pb-1.5 mb-2">
            <span className="font-mono text-[10px] uppercase tracking-wider text-accent">
              Sequence · CDC Job Dispatch
            </span>
            <span className="font-mono text-[10px] text-muted-foreground">Event-Driven</span>
          </div>
          <svg
            viewBox="0 0 520 210"
            className="w-full h-auto"
            role="img"
            aria-label="Sequence diagram showing event-driven CDC job dispatch"
          >
            {[
              { x: 65, label: "Tenant UI" },
              { x: 190, label: "Control API" },
              { x: 325, label: "Event Bus" },
              { x: 455, label: "Ingestion Engine" },
            ].map((actor) => (
              <g key={actor.label}>
                <rect x={actor.x - 45} y="10" width="90" height="24" rx="3" fill="#1D3557" fillOpacity="0.08" stroke="#1D3557" strokeWidth="1.1" />
                <text x={actor.x} y="25" fontSize="8.5" textAnchor="middle" fill="currentColor">
                  {actor.label}
                </text>
                <line x1={actor.x} y1="34" x2={actor.x} y2="195" stroke="currentColor" strokeOpacity="0.28" strokeDasharray="4 3" />
              </g>
            ))}

            {/* Msg 1 */}
            <line x1="65" y1="58" x2="185" y2="58" stroke="#1D3557" strokeWidth="1.4" />
            <polygon points="185,54 191,58 185,62" fill="#1D3557" />
            <text x="128" y="52" fontSize="8" textAnchor="middle" fontFamily="monospace" fill="currentColor">
              POST /pipelines/run
            </text>

            {/* Msg 2 */}
            <line x1="190" y1="88" x2="320" y2="88" stroke="#2B5B84" strokeWidth="1.4" />
            <polygon points="320,84 326,88 320,92" fill="#2B5B84" />
            <text x="256" y="82" fontSize="8" textAnchor="middle" fontFamily="monospace" fill="currentColor">
              emit(JobCommittedEvent)
            </text>

            {/* Msg 3 */}
            <line x1="325" y1="118" x2="450" y2="118" stroke="#2B5B84" strokeWidth="1.4" />
            <polygon points="450,114 456,118 450,122" fill="#2B5B84" />
            <text x="390" y="112" fontSize="8" textAnchor="middle" fontFamily="monospace" fill="currentColor">
              dispatch(Manifest)
            </text>

            {/* Msg 4 return */}
            <line x1="455" y1="150" x2="195" y2="150" stroke="currentColor" strokeOpacity="0.65" strokeDasharray="4 2" />
            <polygon points="195,146 189,150 195,154" fill="currentColor" />
            <text x="325" y="144" fontSize="8" textAnchor="middle" fontFamily="monospace" fill="currentColor">
              status: RUNNING / COMPLETED
            </text>

            {/* Msg 5 WS */}
            <line x1="190" y1="178" x2="70" y2="178" stroke="#1D3557" strokeWidth="1.4" strokeDasharray="3 2" />
            <polygon points="70,174 64,178 70,182" fill="#1D3557" />
            <text x="128" y="172" fontSize="8" textAnchor="middle" fontFamily="monospace" fill="currentColor">
              WS /topic/job-status
            </text>
          </svg>
        </div>
      )

    case "erd-diagram":
      return (
        <div className="w-full h-full bg-card text-foreground p-3 sm:p-4 flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-border pb-1.5 mb-2">
            <span className="font-mono text-[10px] uppercase tracking-wider text-accent">
              ERD · Tenant Isolation Schema
            </span>
            <span className="font-mono text-[10px] text-muted-foreground">Control Plane</span>
          </div>
          <svg
            viewBox="0 0 520 205"
            className="w-full h-auto"
            role="img"
            aria-label="Entity relationship diagram for multi-tenant lakehouse control plane"
          >
            {/* Entity 1: TENANT */}
            <rect x="16" y="20" width="136" height="78" rx="3" fill="none" stroke="#1D3557" strokeWidth="1.3" />
            <rect x="16" y="20" width="136" height="20" fill="#1D3557" fillOpacity="0.12" />
            <text x="84" y="33" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="monospace" fill="currentColor">
              TENANT
            </text>
            <text x="24" y="54" fontSize="8" fontFamily="monospace" fill="currentColor">
              PK id (uuid)
            </text>
            <text x="24" y="68" fontSize="8" fontFamily="monospace" fill="currentColor">
              slug (unique)
            </text>
            <text x="24" y="82" fontSize="8" fontFamily="monospace" fill="currentColor">
              namespace_prefix
            </text>

            {/* Entity 2: DATA_SOURCE */}
            <rect x="194" y="20" width="144" height="78" rx="3" fill="none" stroke="#2B5B84" strokeWidth="1.3" />
            <rect x="194" y="20" width="144" height="20" fill="#2B5B84" fillOpacity="0.12" />
            <text x="266" y="33" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="monospace" fill="currentColor">
              DATA_SOURCE
            </text>
            <text x="202" y="54" fontSize="8" fontFamily="monospace" fill="currentColor">
              PK id (uuid)
            </text>
            <text x="202" y="68" fontSize="8" fontFamily="monospace" fill="#2B5B84">
              FK tenant_id
            </text>
            <text x="202" y="82" fontSize="8" fontFamily="monospace" fill="currentColor">
              rdbms_type · jdbc_url
            </text>

            {/* Entity 3: PIPELINE_JOB */}
            <rect x="372" y="20" width="134" height="78" rx="3" fill="none" stroke="#1D3557" strokeWidth="1.3" />
            <rect x="372" y="20" width="134" height="20" fill="#1D3557" fillOpacity="0.12" />
            <text x="439" y="33" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="monospace" fill="currentColor">
              PIPELINE_JOB
            </text>
            <text x="380" y="54" fontSize="8" fontFamily="monospace" fill="currentColor">
              PK id (uuid)
            </text>
            <text x="380" y="68" fontSize="8" fontFamily="monospace" fill="#2B5B84">
              FK source_id
            </text>
            <text x="380" y="82" fontSize="8" fontFamily="monospace" fill="currentColor">
              sync_mode · status
            </text>

            {/* Entity 4: USER_ROLE */}
            <rect x="16" y="124" width="180" height="68" rx="3" fill="none" stroke="currentColor" strokeOpacity="0.45" />
            <rect x="16" y="124" width="180" height="19" fill="currentColor" fillOpacity="0.06" />
            <text x="106" y="137" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="monospace" fill="currentColor">
              RBAC_MEMBERSHIP
            </text>
            <text x="24" y="157" fontSize="8" fontFamily="monospace" fill="#2B5B84">
              FK tenant_id · FK user_id
            </text>
            <text x="24" y="172" fontSize="8" fontFamily="monospace" fill="currentColor">
              role (ADMIN | OPERATOR | VIEWER)
            </text>

            {/* Entity 5: AUDIT_LOG */}
            <rect x="266" y="124" width="240" height="68" rx="3" fill="none" stroke="currentColor" strokeOpacity="0.45" />
            <rect x="266" y="124" width="240" height="19" fill="currentColor" fillOpacity="0.06" />
            <text x="386" y="137" fontSize="9" fontWeight="bold" textAnchor="middle" fontFamily="monospace" fill="currentColor">
              EXECUTION_AUDIT_LOG
            </text>
            <text x="274" y="157" fontSize="8" fontFamily="monospace" fill="#2B5B84">
              FK tenant_id · FK job_id
            </text>
            <text x="274" y="172" fontSize="8" fontFamily="monospace" fill="currentColor">
              event_type · timestamp · actor
            </text>

            {/* Relations */}
            <line x1="152" y1="58" x2="194" y2="58" stroke="#2B5B84" strokeWidth="1.4" />
            <text x="172" y="52" fontSize="8" textAnchor="middle" fontFamily="monospace" fill="currentColor">
              1:N
            </text>
            <line x1="338" y1="58" x2="372" y2="58" stroke="#2B5B84" strokeWidth="1.4" />
            <text x="355" y="52" fontSize="8" textAnchor="middle" fontFamily="monospace" fill="currentColor">
              1:N
            </text>
            <line x1="84" y1="98" x2="84" y2="124" stroke="currentColor" strokeOpacity="0.5" />
            <line x1="439" y1="98" x2="439" y2="124" stroke="currentColor" strokeOpacity="0.5" />
          </svg>
        </div>
      )

    case "wireframe":
      return (
        <div className="w-full h-full bg-card text-foreground p-3 sm:p-4 text-[11px] overflow-hidden">
          <div className="flex items-center justify-between border-b border-border pb-2 mb-2.5">
            <span className="font-mono text-[10px] uppercase tracking-wider text-accent">
              Figma Wireframe Schematic
            </span>
            <span className="font-mono text-[10px] text-muted-foreground">Healthcare SaaS</span>
          </div>
          <div className="border border-border rounded-sm bg-secondary/30 p-2.5 space-y-2">
            {/* Browser chrome */}
            <div className="flex items-center justify-between border-b border-border pb-1.5">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-border" />
                <span className="w-2 h-2 rounded-full bg-border" />
                <span className="font-mono text-[10px] text-muted-foreground">
                  Tenant: [Health Center A]
                </span>
              </div>
              <span className="font-mono text-[10px] px-1.5 py-0.5 border border-border rounded-sm bg-card">
                FAQ (32)
              </span>
            </div>
            {/* Layout wireframe */}
            <div className="grid grid-cols-3 gap-2">
              <div className="col-span-1 border border-dashed border-border rounded-sm p-2 space-y-1.5 bg-card">
                <p className="font-mono text-[9px] uppercase text-muted-foreground">Navigation</p>
                <div className="h-2 w-4/5 bg-primary/20 rounded-xs" />
                <div className="h-2 w-3/4 bg-border rounded-xs" />
                <div className="h-2 w-5/6 bg-border rounded-xs" />
                <div className="h-2 w-2/3 bg-border rounded-xs" />
              </div>
              <div className="col-span-2 border border-border rounded-sm p-2 space-y-2 bg-card">
                <div className="flex items-center justify-between">
                  <span className="font-medium text-[10px]">Step 2 of 4 · Patient Intake</span>
                  <span className="font-mono text-[9px] text-accent">Required</span>
                </div>
                <div className="space-y-1.5">
                  <div className="h-5 border border-border rounded-xs px-2 flex items-center text-[9px] text-muted-foreground">
                    Health Center Selection
                  </div>
                  <div className="h-5 border border-border rounded-xs px-2 flex items-center text-[9px] text-muted-foreground">
                    Symptom Checklist Input
                  </div>
                  <div className="flex items-center gap-1.5 pt-1">
                    <span className="w-3 h-3 border border-accent rounded-xs inline-block" />
                    <span className="text-[9px] text-muted-foreground">
                      Agree to Privacy Policy &amp; 18-clause Agreement
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      )

    case "api-log":
      return (
        <div className="w-full h-full bg-card text-foreground p-3 sm:p-4 text-[11px] overflow-hidden">
          <div className="flex items-center justify-between border-b border-border pb-2 mb-2.5">
            <span className="font-mono text-[10px] uppercase tracking-wider text-accent">
              Swagger UI API Validation Log
            </span>
            <span className="font-mono text-[10px] text-muted-foreground">REST Verification</span>
          </div>
          <div className="border border-border rounded-sm overflow-hidden">
            <table className="w-full text-left border-collapse font-mono text-[10px]">
              <thead>
                <tr className="bg-secondary text-muted-foreground">
                  <th className="p-1.5 border-b border-border">Endpoint</th>
                  <th className="p-1.5 border-b border-border">Case</th>
                  <th className="p-1.5 border-b border-border">Expected</th>
                  <th className="p-1.5 border-b border-border">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                <tr>
                  <td className="p-1.5">POST /assessments</td>
                  <td className="p-1.5 font-sans text-muted-foreground">Valid payload</td>
                  <td className="p-1.5">201</td>
                  <td className="p-1.5 text-emerald-700 dark:text-emerald-400">PASS</td>
                </tr>
                <tr>
                  <td className="p-1.5">POST /assessments</td>
                  <td className="p-1.5 font-sans text-muted-foreground">Missing rule field</td>
                  <td className="p-1.5">400</td>
                  <td className="p-1.5 text-emerald-700 dark:text-emerald-400">PASS</td>
                </tr>
                {!compact && (
                  <tr>
                    <td className="p-1.5">PATCH /review/approve</td>
                    <td className="p-1.5 font-sans text-muted-foreground">Unauthorized role</td>
                    <td className="p-1.5">403</td>
                    <td className="p-1.5 text-accent">RETESTED OK</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )

    case "uat-tracker":
      return (
        <div className="w-full h-full bg-card text-foreground p-3 sm:p-4 text-[11px] overflow-hidden">
          <div className="flex items-center justify-between border-b border-border pb-2 mb-2.5">
            <span className="font-mono text-[10px] uppercase tracking-wider text-accent">
              UAT Execution &amp; Retest Log
            </span>
            <span className="font-mono text-[10px] text-muted-foreground">180 Cases · 11 Sessions</span>
          </div>
          <div className="border border-border rounded-sm overflow-hidden">
            <table className="w-full text-left border-collapse text-[10px]">
              <thead>
                <tr className="bg-secondary text-muted-foreground font-mono">
                  <th className="p-1.5 border-b border-border">TC / Finding</th>
                  <th className="p-1.5 border-b border-border">Session</th>
                  <th className="p-1.5 border-b border-border">Classification</th>
                  <th className="p-1.5 border-b border-border">Outcome</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-border">
                <tr>
                  <td className="p-1.5 font-mono text-accent">UAT-042</td>
                  <td className="p-1.5 font-mono">S-04</td>
                  <td className="p-1.5 text-muted-foreground">Backend Validation Defect</td>
                  <td className="p-1.5 font-mono">Retested · Closed</td>
                </tr>
                <tr>
                  <td className="p-1.5 font-mono text-accent">FND-09</td>
                  <td className="p-1.5 font-mono">S-07</td>
                  <td className="p-1.5 text-muted-foreground">Workflow State Finding</td>
                  <td className="p-1.5 font-mono">Documented (16 total)</td>
                </tr>
                {!compact && (
                  <tr>
                    <td className="p-1.5 font-mono text-accent">UAT-118</td>
                    <td className="p-1.5 font-mono">S-09</td>
                    <td className="p-1.5 text-muted-foreground">API Filter Mismatch</td>
                    <td className="p-1.5 font-mono">Retested · Closed</td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )
  }
}
