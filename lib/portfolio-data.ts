export const personalInfo = {
  name: "Tran Thi Thanh Thao",
  role: "Technical Business Analyst",
  positioning:
    "A Technical Business Analyst with a foundation in Information Systems, combining business analysis, product thinking, data knowledge, and software engineering understanding.",
  supportingStatement:
    "I work at the intersection of business requirements and software systems — analyzing needs, structuring requirements, and helping teams turn ideas into deliverable solutions.",
  email: "thaotran.analyst@gmail.com",
  phone: "+84 812 794 270",
  linkedin: "https://www.linkedin.com/in/tran-thi-thanh-thao-98b4812a8/",
  github: "https://github.com/thanhthao2004",
  location: "Ho Chi Minh City, Vietnam",
  university: "Industrial University of Ho Chi Minh City",
  degree: "Bachelor of Engineering in Information Systems",
  avatar: "/image/avatar.jpeg",
  cvPath: "/Tran-Thi-Thanh-Thao-Technical-BA-CV.pdf",
  english: "TOEIC 765/990 (Listening & Reading, B2 equivalent)",
}

export const navLinks = [
  { href: "#snapshot", label: "Snapshot" },
  { href: "#case-studies", label: "Case Studies" },
  { href: "#artifacts", label: "Artifacts" },
  { href: "#experience", label: "Experience" },
  { href: "#approach", label: "Approach" },
  { href: "#toolkit", label: "Toolkit" },
  { href: "#education", label: "Education" },
  { href: "#contact", label: "Contact" },
]

export interface SnapshotItem {
  index: string
  category: string
  title: string
  organization: string
  period: string
  summary: string
}

export const professionalSnapshot: SnapshotItem[] = [
  {
    index: "01",
    category: "Business Analysis",
    title: "Technical Business Analyst Intern",
    organization: "TMA Solutions",
    period: "Jun 2026 – Sep 2026",
    summary:
      "Contributed to BRDs (170-page and 75-page), User Stories, Acceptance Criteria, Figma wireframes, feature specs, UAT tracking, Swagger UI API testing, and AI automation framework evaluation.",
  },
  {
    index: "02",
    category: "Engineering Training",
    title: "Software Engineering Trainee – WeCamp",
    organization: "NAB Innovation Centre Vietnam",
    period: "Oct 2026 – Present",
    summary:
      "Structured software engineering training program building practical fluency in backend/frontend engineering, REST APIs, and collaborative delivery practices.",
  },
  {
    index: "03",
    category: "Data & Mentorship",
    title: "Data Analytics Mentor (Part-time)",
    organization: "MindX Technology Center",
    period: "Sep 2025 – Present",
    summary:
      "Mentor learners in SQL, Python, and Power BI — guiding project-based case studies from problem framing and data modeling to analytical presentation.",
  },
  {
    index: "04",
    category: "Academic Foundation",
    title: "B.E. in Information Systems",
    organization: "Industrial University of Ho Chi Minh City",
    period: "GPA: 3.22/4.00",
    summary:
      "Coursework in Requirements Engineering, Systems Analysis & Design, ERP, and Project Management. Best Presentation Award (Dec 2025).",
  },
]

export interface CaseStudySection {
  id: string
  number: string
  title: string
  summary: string
  points: string[]
  callout?: {
    label: string
    content: string
  }
}

export interface CaseStudy {
  slug: string
  code: string
  number: string
  title: string
  domain: string
  role: string
  contextNote: string
  period: string
  teamScope: string
  headlineSummary: string
  evidenceMetrics: { label: string; value: string }[]
  deliverables: string[]
  sections: CaseStudySection[]
  relatedArtifactIds: string[]
}

export const caseStudies: CaseStudy[] = [
  {
    slug: "risk-compliance",
    code: "CS-01",
    number: "01",
    title: "Risk & Compliance Management Platform",
    domain: "Enterprise Risk & Compliance",
    role: "Technical Business Analyst Intern (TMA Solutions)",
    contextNote: "Enterprise product engagement — client details anonymized for confidentiality",
    period: "June 2026 – September 2026",
    teamScope: "Cross-functional product, engineering & QA team",
    headlineSummary:
      "Contributed to requirements documentation, functional rules, API testing via Swagger UI, and structured UAT validation across seven core modules of an enterprise Risk & Compliance platform.",
    evidenceMetrics: [
      { label: "BRD Scope", value: "170 pages · 7 core areas" },
      { label: "UAT Execution", value: "180 test cases · 11 sessions" },
      { label: "Defect Tracking", value: "~15 reported · 10 retested" },
      { label: "UAT Findings", value: "16 documented · Swagger UI API checks" },
    ],
    deliverables: [
      "170-page Business Requirements Document (contributions across 7 core areas)",
      "User Stories & Acceptance Criteria",
      "Business Rules & Field Validation Specifications",
      "180-case UAT Execution Tracking & 16 UAT Findings",
      "Swagger UI REST API Validation & Defect Retest Logs",
    ],
    sections: [
      {
        id: "product-context",
        number: "01",
        title: "Product Context",
        summary:
          "An enterprise Risk & Compliance Management Platform designed to centralize governance workflows, risk assessments, compliance tracking, and audit readiness across organizational units.",
        points: [
          "Platform spanned 7 interconnected core product areas requiring consistent data structures, status lifecycles, and role-governed actions.",
          "Worked within an agile delivery team alongside product leads, backend/frontend developers, and QA engineers.",
        ],
      },
      {
        id: "business-problem",
        number: "02",
        title: "Business Problem",
        summary:
          "Compliance-heavy enterprise workflows break down when business rules, approval states, and validation constraints are ambiguous across modules.",
        points: [
          "Each of the 7 core product areas carried distinct domain rules, conditional field validations, and cross-module state dependencies.",
          "Without clear acceptance criteria and API-level verification, mismatches between business expectations and backend behavior risk surfacing late in UAT.",
        ],
      },
      {
        id: "requirements-analysis",
        number: "03",
        title: "Requirements Analysis",
        summary:
          "Structured complex compliance rules into clear, testable specifications aligned with system workflows.",
        points: [
          "Analyzed end-to-end business workflows across the 7 core product areas to identify state transitions, actor permissions, and edge cases.",
          "Documented explicit business rules and input/state validation requirements so frontend UI behavior and backend API rules stayed consistent.",
        ],
      },
      {
        id: "documentation-deliverables",
        number: "04",
        title: "Documentation Deliverables",
        summary:
          "Contributed to a comprehensive 170-page BRD alongside sprint-level User Stories and Acceptance Criteria.",
        points: [
          "Contributed structured sections to the 170-page BRD covering workflows, functional behaviors, business rules, and validation criteria across 7 core product areas.",
          "Wrote User Stories with measurable Acceptance Criteria to support sprint refinement and QA test case design.",
        ],
        callout: {
          label: "Confidentiality Note",
          content:
            "Actual BRD files, internal endpoints, and client identifiers are confidential. Sample structures in the Artifact Showcase are anonymized illustrative representations.",
        },
      },
      {
        id: "uat-api-validation",
        number: "05",
        title: "UAT & API Validation",
        summary:
          "Bridged documented requirements with actual system behavior through structured UAT sessions and Swagger UI endpoint verification.",
        points: [
          "Tracked 180 test cases across 11 UAT sessions, logging status, requirement alignment, and execution outcomes.",
          "Reported approximately 15 defects with reproduction steps and expected vs. actual requirement references, then retested 10 backend fixes.",
          "Performed API testing using Swagger UI to verify request payloads, validation responses, and status codes against documented rules.",
          "Documented 16 UAT findings to clarify behavioral gaps, usability issues, and requirement edge cases with the team.",
        ],
      },
      {
        id: "specific-contributions",
        number: "06",
        title: "My Specific Contributions",
        summary:
          "Clear scope of individual BA contributions within the broader product team.",
        points: [
          "Contributed to the 170-page BRD covering 7 core product areas.",
          "Documented business workflows, User Stories, Acceptance Criteria, business rules, and validation requirements.",
          "Tracked 180 test cases across 11 UAT sessions and documented 16 UAT findings.",
          "Reported ~15 defects, retested 10 backend fixes, and verified API endpoints via Swagger UI.",
        ],
      },
      {
        id: "key-learning",
        number: "07",
        title: "Key Learning",
        summary:
          "Validating requirements at the API level early prevents costly misunderstandings between UI expectations and backend logic.",
        points: [
          "Writing precise validation rules alongside Swagger UI verification gave me a concrete feedback loop: seeing how payloads, error codes, and database constraints reflect documented business rules.",
          "Structured UAT tracking turns subjective testing feedback into actionable, traceable findings for engineering teams.",
        ],
      },
    ],
    relatedArtifactIds: ["art-brd-matrix", "art-ac-validation", "art-api-testing", "art-uat-tracker"],
  },
  {
    slug: "healthcare-saas",
    code: "CS-02",
    number: "02",
    title: "Healthcare Multi-Tenant SaaS Platform",
    domain: "Healthcare SaaS",
    role: "Technical Business Analyst Intern (TMA Solutions)",
    contextNote: "Multi-tenant clinical & operational SaaS — internal details anonymized",
    period: "June 2026 – September 2026",
    teamScope: "Product, UX & Engineering team",
    headlineSummary:
      "Contributed to multi-tenant business requirements, Figma wireframes, User Stories, 4 feature specifications, and patient-facing compliance/support documentation for a healthcare SaaS platform.",
    evidenceMetrics: [
      { label: "Multi-Tenant BRD", value: "75 pages" },
      { label: "Core Modules", value: "4 multi-tenant domains" },
      { label: "Feature Specs", value: "4 specifications + Figma wireframes" },
      { label: "User & Legal Docs", value: "32 FAQs · Privacy Policy · 18-clause Agreement" },
    ],
    deliverables: [
      "75-page Multi-Tenant BRD (contributions)",
      "4 Functional Feature Specifications",
      "Figma Wireframes & User Flows",
      "User Stories & Acceptance Criteria",
      "32 Patient FAQ Entries",
      "Privacy Policy & 18-clause User Agreement",
    ],
    sections: [
      {
        id: "product-context",
        number: "01",
        title: "Product Context",
        summary:
          "A multi-tenant Healthcare SaaS platform supporting clinic organizations, health centers, staff administration, and patient questionnaire workflows.",
        points: [
          "Platform needed to serve multiple independent healthcare organizations (tenants) while maintaining clear administrative separation.",
          "Covered both operational back-office workflows (tenant admin, employee management, health centers) and patient-facing experiences (questionnaires, guidance, legal consent).",
        ],
      },
      {
        id: "multi-tenant-requirements",
        number: "02",
        title: "Multi-Tenant Business Requirements",
        summary:
          "Contributed to a 75-page multi-tenant BRD defining how tenant boundaries apply across organizations, staff, health centers, and patient records.",
        points: [
          "Documented requirements across four core pillars: tenant administration, employee management, health centers, and patient questionnaires.",
          "Clarified role scopes and visibility boundaries between platform-level administrators, tenant administrators, staff members, and patients.",
        ],
      },
      {
        id: "user-flows",
        number: "03",
        title: "User Flows",
        summary:
          "Mapped multi-role journeys to ensure seamless handoffs from tenant onboarding and clinic setup to patient questionnaire completion.",
        points: [
          "Defined operational flows for tenant provisioning, staff assignment to health centers, and questionnaire lifecycle states.",
          "Mapped patient questionnaire flows including guidance access, consent acknowledgement, and submission validation.",
        ],
      },
      {
        id: "feature-specifications",
        number: "04",
        title: "Feature Specifications",
        summary:
          "Produced 4 detailed feature specifications paired with User Stories and Acceptance Criteria for engineering handoff.",
        points: [
          "Authored 4 structured feature specifications breaking down screen behavior, data fields, permissions, and edge-case rules.",
          "Developed User Stories and Acceptance Criteria aligned with the 75-page multi-tenant BRD.",
        ],
      },
      {
        id: "ui-ux-wireframes",
        number: "05",
        title: "UI/UX Wireframes",
        summary:
          "Translated written requirements into low-to-mid fidelity Figma wireframes to align stakeholders before implementation.",
        points: [
          "Created Figma wireframes illustrating layout hierarchy, navigation structure, form fields, and error/empty states.",
          "Used wireframes as visual discussion anchors during requirement reviews to catch UX ambiguities early.",
        ],
      },
      {
        id: "documentation",
        number: "06",
        title: "Documentation & Compliance Support",
        summary:
          "Prepared patient-facing help and legal governance documents essential for healthcare SaaS readiness.",
        points: [
          "Drafted 32 patient FAQ entries addressing common onboarding, questionnaire, and privacy questions in plain language.",
          "Prepared a Privacy Policy and an 18-clause User Agreement to establish clear data-handling and service-use terms.",
        ],
      },
      {
        id: "specific-contributions",
        number: "07",
        title: "My Specific Contributions",
        summary:
          "Summary of concrete deliverables contributed to the Healthcare SaaS engagement.",
        points: [
          "Contributed to the 75-page multi-tenant BRD covering tenant administration, employee management, health centers, and patient questionnaires.",
          "Created Figma wireframes and developed User Stories and Acceptance Criteria.",
          "Produced 4 feature specifications, 32 patient FAQ entries, a Privacy Policy, and an 18-clause User Agreement.",
        ],
      },
    ],
    relatedArtifactIds: ["art-user-stories", "art-figma-wireframe", "art-bpmn-flow"],
  },
  {
    slug: "multi-tenant-lakehouse",
    code: "CS-03",
    number: "03",
    title: "Multi-tenant Lakehouse Platform",
    domain: "Data Engineering / Enterprise Data Platform",
    role: "Business Analyst & Collaborative Team Member",
    contextNote: "3-member collaborative project · December 2025 – June 2026",
    period: "December 2025 – June 2026",
    teamScope: "3 members (clear split between BA specs and shared engineering)",
    headlineSummary:
      "Analyzed enterprise data fragmentation and manual ETL bottlenecks, authored PRD, UML/ERD models, RBAC and tenant isolation specifications, and contributed to implementation and API testing in a 3-member team.",
    evidenceMetrics: [
      { label: "Team Scope", value: "3 members" },
      { label: "Project Period", value: "Dec 2025 – Jun 2026" },
      { label: "BA Modeling", value: "PRD · Use Cases · Activity · Sequence · ERD" },
      { label: "Governance & QA", value: "RBAC · Tenant Isolation · NFRs · API Testing" },
    ],
    deliverables: [
      "Comprehensive PRD (Business, System & Functional Requirements)",
      "Use Case Diagrams & Use Case Specifications",
      "Activity & Sequence Diagrams",
      "Entity Relationship Diagram (ERD)",
      "RBAC & Multi-Tenant Isolation Specification",
      "Non-Functional Requirements & API Testing",
    ],
    sections: [
      {
        id: "business-problem",
        number: "01",
        title: "Business Problem",
        summary:
          "Organizations running operational workloads across heterogeneous relational databases face data fragmentation, brittle manual ETL scripts, and high risk of cross-tenant leakage.",
        points: [
          "Analysts and business units struggled with siloed tables across PostgreSQL, MySQL, and SQL Server without unified schema visibility.",
          "Manual ETL configuration slowed onboarding of new data sources and lacked standardized auditing or multi-tenant isolation.",
        ],
      },
      {
        id: "stakeholder-system-requirements",
        number: "02",
        title: "Stakeholder & System Requirements",
        summary:
          "Defined requirements across platform operators, tenant administrators, and downstream data consumers.",
        points: [
          "Elicited needs for self-service source connection setup, automated metadata discovery, and near-real-time synchronization monitoring.",
          "Contributed to a comprehensive PRD incorporating business requirements, system constraints, and functional requirements.",
        ],
      },
      {
        id: "system-scope",
        number: "03",
        title: "System Scope",
        summary:
          "Defined clear system boundaries between source RDBMS connectors, the orchestration control plane, and analytical lakehouse storage.",
        points: [
          "In scope: Heterogeneous RDBMS integration (PostgreSQL, MySQL, SQL Server), metadata cataloging, CDC pipeline orchestration, RBAC, and execution audit logs.",
          "Documented system actors and boundary interactions via Use Case diagrams.",
        ],
      },
      {
        id: "functional-requirements",
        number: "04",
        title: "Functional Requirements",
        summary:
          "Structured functional specifications covering connection management, schema introspection, pipeline lifecycle, and monitoring.",
        points: [
          "Translated user workflows into detailed Use Cases, Activity Diagrams for pipeline execution states, and Sequence Diagrams for event-driven job dispatching.",
          "Defined non-functional requirements (NFRs) covering reliability, auditability, and security handling of database credentials.",
        ],
      },
      {
        id: "data-flow-architecture",
        number: "05",
        title: "Data Flow & Architecture",
        summary:
          "Documented how metadata, transaction logs, and analytical tables flow from operational RDBMS sources into an Apache Iceberg lakehouse.",
        points: [
          "Designed the Control Plane ERD linking tenants, data source connections, discovered schemas, pipeline configurations, and job execution logs.",
          "Mapped sequence flows between the Spring Boot control plane, SeaTunnel (Zeta) ingestion jobs, Project Nessie catalog, and BI/SQL consumers.",
        ],
      },
      {
        id: "rbac-tenant-isolation",
        number: "06",
        title: "RBAC & Tenant Isolation",
        summary:
          "Specified strict Role-Based Access Control and logical tenant isolation rules across both metadata APIs and lakehouse namespaces.",
        points: [
          "Defined permission matrices distinguishing platform administrators, tenant admins, and read-only consumers.",
          "Specified namespace isolation conventions (<zone>.<tenant_slug>.<entity>) and strict credential lifecycle rules.",
        ],
      },
      {
        id: "technical-implementation",
        number: "07",
        title: "Technical Implementation & API Testing",
        summary:
          "Participated alongside team members in building the control plane and validating REST API endpoints.",
        points: [
          "Collaborated on backend orchestration features using Spring Boot, Java JDBC metadata discovery, and WebSocket status updates.",
          "Conducted API testing across connection, schema crawl, and job trigger endpoints to verify contract behavior and RBAC enforcement.",
        ],
      },
      {
        id: "contributions-comparison",
        number: "08",
        title: "My Contributions vs. Team Contributions",
        summary:
          "Transparent breakdown of individual BA ownership versus shared 3-member engineering execution.",
        points: [
          "My BA & Design Focus: Problem analysis (fragmentation & manual ETL), heterogeneous RDBMS integration requirements, PRD authoring, Use Case / Activity / Sequence diagrams, ERD, RBAC & tenant isolation specs, and NFRs.",
          "Shared Team Execution (3 members): Distributed CDC ingestion engine setup (SeaTunnel/Iceberg/Nessie), backend orchestration engineering, frontend dashboarding, and collaborative API testing.",
        ],
      },
    ],
    relatedArtifactIds: ["art-use-case", "art-sequence", "art-erd"],
  },
]

export type ArtifactCategory =
  | "All"
  | "Business Requirements"
  | "User Stories"
  | "Acceptance Criteria"
  | "BPMN / Process Flows"
  | "Use Case Diagrams"
  | "Sequence Diagrams"
  | "ERD / Data Models"
  | "Figma Wireframes"
  | "API Testing"
  | "UAT Documentation"

export const artifactCategories: ArtifactCategory[] = [
  "All",
  "Business Requirements",
  "User Stories",
  "Acceptance Criteria",
  "BPMN / Process Flows",
  "Use Case Diagrams",
  "Sequence Diagrams",
  "ERD / Data Models",
  "Figma Wireframes",
  "API Testing",
  "UAT Documentation",
]

export type ArtifactVisualType =
  | "brd-table"
  | "user-stories"
  | "acceptance-criteria"
  | "bpmn-diagram"
  | "use-case-diagram"
  | "sequence-diagram"
  | "erd-diagram"
  | "wireframe"
  | "api-log"
  | "uat-tracker"

export interface ArtifactItem {
  id: string
  title: string
  category: Exclude<ArtifactCategory, "All">
  projectSlug: string
  projectName: string
  badgeLabel: "Anonymized Illustrative Sample" | "Academic System Model (Illustrative)"
  purpose: string
  context: string
  visualType: ArtifactVisualType
  highlights: string[]
}

export const artifacts: ArtifactItem[] = [
  {
    id: "art-brd-matrix",
    title: "BRD Module & Business Rule Specification Matrix",
    category: "Business Requirements",
    projectSlug: "risk-compliance",
    projectName: "Risk & Compliance Management Platform",
    badgeLabel: "Anonymized Illustrative Sample",
    purpose:
      "Demonstrates how requirements across 7 core product areas were structured with unique rule IDs, validation constraints, and traceability tags inside the 170-page BRD.",
    context:
      "Illustrative excerpt modeled after enterprise compliance rule documentation (all client names and internal rules anonymized).",
    visualType: "brd-table",
    highlights: [
      "Maps Requirement ID → Module → Business Rule → Validation Rule",
      "Enables unambiguous handoff between BA, Backend, Frontend, and QA",
      "Supports requirement traceability during UAT",
    ],
  },
  {
    id: "art-user-stories",
    title: "Multi-Tenant User Story Backlog",
    category: "User Stories",
    projectSlug: "healthcare-saas",
    projectName: "Healthcare Multi-Tenant SaaS Platform",
    badgeLabel: "Anonymized Illustrative Sample",
    purpose:
      "Shows how multi-tenant administration, employee management, and patient questionnaire capabilities were decomposed into role-scoped User Stories.",
    context:
      "Illustrative backlog format derived from the 75-page multi-tenant BRD and 4 feature specifications.",
    visualType: "user-stories",
    highlights: [
      "Explicit persona scoping (Platform Admin, Tenant Admin, Staff, Patient)",
      "Clear business value justification per story",
      "Linked to feature specification IDs and Figma screens",
    ],
  },
  {
    id: "art-ac-validation",
    title: "Given / When / Then Acceptance Criteria & Field Rules",
    category: "Acceptance Criteria",
    projectSlug: "risk-compliance",
    projectName: "Risk & Compliance Management Platform",
    badgeLabel: "Anonymized Illustrative Sample",
    purpose:
      "Illustrates behavior-driven Acceptance Criteria paired with edge-case validation checks so QA and developers share one verifiable definition of done.",
    context:
      "Representative sample showing positive, negative, and boundary test conditions.",
    visualType: "acceptance-criteria",
    highlights: [
      "Structured Given / When / Then scenarios",
      "Covers boundary validations, mandatory field checks, and permission blocks",
      "Directly maps to UAT test cases",
    ],
  },
  {
    id: "art-bpmn-flow",
    title: "Multi-Tenant Questionnaire & Clinical Intake BPMN Flow",
    category: "BPMN / Process Flows",
    projectSlug: "healthcare-saas",
    projectName: "Healthcare Multi-Tenant SaaS Platform",
    badgeLabel: "Anonymized Illustrative Sample",
    purpose:
      "Models cross-lane operational handoffs between Tenant Admin, Health Center Staff, Patient, and System Validation gates.",
    context:
      "Illustrative BPMN-style swimlane diagram showing decision gateways and consent checkpoints.",
    visualType: "bpmn-diagram",
    highlights: [
      "Swimlanes clarify ownership across 3 actors + system rules",
      "Decision gateways handle consent verification & incomplete submissions",
      "Used to align UI flows with backend status transitions",
    ],
  },
  {
    id: "art-use-case",
    title: "Multi-Tenant Lakehouse Use Case Diagram",
    category: "Use Case Diagrams",
    projectSlug: "multi-tenant-lakehouse",
    projectName: "Multi-tenant Lakehouse Platform",
    badgeLabel: "Academic System Model (Illustrative)",
    purpose:
      "Defines system boundaries and actor capabilities across Platform Admin, Tenant Admin, and Data Analyst personas.",
    context:
      "Prepared as part of the PRD and system analysis documentation for the 3-member Lakehouse project (Dec 2025 – Jun 2026).",
    visualType: "use-case-diagram",
    highlights: [
      "Separates platform governance from tenant-scoped pipeline operations",
      "Captures <<include>> and <<extend>> relationships for RBAC & validation",
      "Scoped system deliverables before technical sprint breakdown",
    ],
  },
  {
    id: "art-sequence",
    title: "Event-Driven CDC Pipeline Dispatch Sequence Diagram",
    category: "Sequence Diagrams",
    projectSlug: "multi-tenant-lakehouse",
    projectName: "Multi-tenant Lakehouse Platform",
    badgeLabel: "Academic System Model (Illustrative)",
    purpose:
      "Documents asynchronous interaction between Control Plane API, Transaction Listener, Ingestion Engine, and WebSocket Status Channel.",
    context:
      "Used to align backend orchestration logic with frontend real-time monitoring requirements.",
    visualType: "sequence-diagram",
    highlights: [
      "Shows post-commit event trigger to prevent phantom job dispatches",
      "Clarifies error-handling and status callback states",
      "Guided Swagger API contract testing",
    ],
  },
  {
    id: "art-erd",
    title: "Multi-Tenant Control Plane ERD",
    category: "ERD / Data Models",
    projectSlug: "multi-tenant-lakehouse",
    projectName: "Multi-tenant Lakehouse Platform",
    badgeLabel: "Academic System Model (Illustrative)",
    purpose:
      "Models core entities and tenant-isolation foreign keys for organizations, RDBMS connections, pipeline definitions, and audit logs.",
    context:
      "Designed during system data modeling to enforce strict tenant_id scoping across operational metadata.",
    visualType: "erd-diagram",
    highlights: [
      "Enforces tenant_id isolation from top-level Tenant entity downward",
      "Separates connection metadata from pipeline run audit trails",
      "Supports RBAC user-role mappings",
    ],
  },
  {
    id: "art-figma-wireframe",
    title: "Tenant Admin & Patient Questionnaire Wireframe Schematic",
    category: "Figma Wireframes",
    projectSlug: "healthcare-saas",
    projectName: "Healthcare Multi-Tenant SaaS Platform",
    badgeLabel: "Anonymized Illustrative Sample",
    purpose:
      "Demonstrates structural wireframing for multi-tenant clinic setup and guided patient questionnaire intake with consent gates.",
    context:
      "Illustrative wireframe reconstruction representing layout hierarchy, validation states, and FAQ entry points.",
    visualType: "wireframe",
    highlights: [
      "Clean step-by-step intake hierarchy reduces patient drop-off",
      "Inline validation & FAQ drawer linked to 32 drafted FAQ entries",
      "Explicit Privacy Policy & 18-clause Agreement consent step",
    ],
  },
  {
    id: "art-api-testing",
    title: "Swagger UI REST API Validation & Contract Log",
    category: "API Testing",
    projectSlug: "risk-compliance",
    projectName: "Risk & Compliance Management Platform",
    badgeLabel: "Anonymized Illustrative Sample",
    purpose:
      "Illustrates how endpoints were validated in Swagger UI against documented business rules, HTTP status expectations, and validation messages.",
    context:
      "Representative API test log modeled after Swagger UI validation and backend defect retesting.",
    visualType: "api-log",
    highlights: [
      "Tests valid payloads, missing required fields, and unauthorized role calls",
      "Confirms backend error codes match BRD validation rules",
      "Used to verify 10 backend defect fixes prior to UAT sign-off",
    ],
  },
  {
    id: "art-uat-tracker",
    title: "UAT Session Execution & Defect Retest Log",
    category: "UAT Documentation",
    projectSlug: "risk-compliance",
    projectName: "Risk & Compliance Management Platform",
    badgeLabel: "Anonymized Illustrative Sample",
    purpose:
      "Shows structured tracking across 180 test cases and 11 UAT sessions, capturing defect severity, finding classification, and backend fix retesting.",
    context:
      "Illustrative UAT & findings ledger reflecting the structure used to manage ~15 defects, 10 retests, and 16 UAT findings.",
    visualType: "uat-tracker",
    highlights: [
      "Links every UAT test case back to BRD requirement IDs",
      "Distinguishes functional defects from UX/clarification UAT findings",
      "Tracks retest verification status across sessions",
    ],
  },
]

export interface ExperienceItem {
  company: string
  role: string
  type: string
  duration: string
  location: string
  summary: string
  contributions: string[]
  tags: string[]
}

export const experience: ExperienceItem[] = [
  {
    company: "NAB Innovation Centre Vietnam",
    role: "Software Engineering Trainee – WeCamp Program",
    type: "Structured Training Program",
    duration: "October 2026 – Present",
    location: "Ho Chi Minh City",
    summary:
      "Structured software engineering training program focused on software design, engineering collaboration, and full-stack delivery practices.",
    contributions: [
      "Strengthening practical software engineering fundamentals across Java, Spring Boot, React, REST APIs, and modern engineering workflows.",
      "Applying engineering literacy to bridge business requirement specifications with technical architecture, API contracts, and testability.",
    ],
    tags: ["WeCamp Program", "Software Engineering Fundamentals", "REST APIs", "Agile Delivery"],
  },
  {
    company: "TMA Solutions",
    role: "Technical Business Analyst Intern",
    type: "Internship",
    duration: "June 2026 – September 2026",
    location: "Ho Chi Minh City",
    summary:
      "Contributed to requirements analysis, BRDs, feature specs, Figma wireframes, UAT tracking, API testing, and automation framework evaluation across enterprise products.",
    contributions: [
      "Risk & Compliance Platform: Contributed to a 170-page BRD across 7 core areas; documented workflows, User Stories, Acceptance Criteria, business rules, and validation rules; tracked 180 test cases across 11 UAT sessions, reported ~15 defects, retested 10 backend fixes, performed Swagger UI API testing, and documented 16 UAT findings.",
      "Healthcare Multi-Tenant SaaS Platform: Contributed to a 75-page multi-tenant BRD (tenant admin, employee management, health centers, patient questionnaires), Figma wireframes, User Stories, Acceptance Criteria, 4 feature specifications, 32 patient FAQ entries, a Privacy Policy, and an 18-clause User Agreement.",
      "Enterprise AI Automation & BD Support: Conducted competitor analysis, evaluated UiPath and open-source automation frameworks, performed AI Agent evaluation, prepared product documentation, and supported Business Development at the MTA Vietnam Exhibition (2026).",
    ],
    tags: ["BRD & Feature Specs", "User Stories & AC", "UAT & Swagger UI", "Figma Wireframes", "AI Agent Evaluation"],
  },
  {
    company: "MindX Technology Center",
    role: "Data Analytics Mentor",
    type: "Part-time",
    duration: "September 2025 – Present",
    location: "Ho Chi Minh City",
    summary:
      "Part-time mentor coaching learners in practical analytics workflows using SQL, Python, and Power BI.",
    contributions: [
      "Guide learners through project-based business case studies from requirement framing and data modeling to Power BI dashboard storytelling.",
      "Review SQL queries, Python notebooks, and analytical presentations with structured, actionable feedback.",
    ],
    tags: ["SQL", "Python", "Power BI", "Analytical Coaching"],
  },
]

export interface ApproachStage {
  step: string
  title: string
  subtitle: string
  description: string
  activities: string[]
  outputs: string[]
}

export const baApproach: ApproachStage[] = [
  {
    step: "01",
    title: "Discovery",
    subtitle: "Context & Problem Framing",
    description:
      "Understand stakeholders, business needs, and existing problems before jumping to solution features.",
    activities: [
      "Review existing workflows, system constraints, and domain rules",
      "Clarify stakeholder goals and user pain points with product owners",
      "Benchmark alternatives when evaluating new capabilities (e.g., automation tools)",
    ],
    outputs: ["Stakeholder Context Notes", "As-Is Process Map", "Problem Statement"],
  },
  {
    step: "02",
    title: "Analysis",
    subtitle: "Structure & Rules",
    description:
      "Identify requirements, business rules, dependencies, and constraints across users, data, and permissions.",
    activities: [
      "Decompose workflows into core functional areas and state transitions",
      "Define RBAC boundaries, tenant isolation rules, and edge-case validations",
      "Map technical dependencies across UI screens, APIs, and data models",
    ],
    outputs: ["Business Rules Catalog", "RBAC Matrix", "Gap & Dependency List"],
  },
  {
    step: "03",
    title: "Documentation",
    subtitle: "Actionable Specifications",
    description:
      "Translate findings into structured requirements, User Stories, Acceptance Criteria, and process models that engineering and QA can work from.",
    activities: [
      "Contribute structured sections to BRDs, PRDs, and feature specifications",
      "Write User Stories with testable Given/When/Then Acceptance Criteria",
      "Create BPMN flows, Use Cases, Sequence Diagrams, ERDs, and Figma wireframes",
    ],
    outputs: ["BRD / PRD", "User Stories & AC", "UML / ERD / Wireframes"],
  },
  {
    step: "04",
    title: "Validation",
    subtitle: "Verification & Quality",
    description:
      "Validate requirements against actual system implementation through reviews, test scenarios, UAT, and API testing.",
    activities: [
      "Verify REST API contracts, payloads, and validation errors in Swagger UI / Postman",
      "Track UAT test case execution, log defects with clear reproduction evidence",
      "Retest backend fixes and document UAT findings for team alignment",
    ],
    outputs: ["UAT Execution Tracker", "API Test Log", "Defect & Finding Reports"],
  },
  {
    step: "05",
    title: "Collaboration",
    subtitle: "Shared Delivery",
    description:
      "Work alongside product owners, developers, testers, and stakeholders to clarify requirements and support smooth delivery.",
    activities: [
      "Facilitate backlog refinement and resolve requirement edge cases with engineers",
      "Support end-user readiness through FAQs, user guides, and compliance copy",
      "Iterate specifications based on technical constraints and UAT feedback",
    ],
    outputs: ["Refined Sprint Backlog", "FAQ & Onboarding Docs", "Shared Team Alignment"],
  },
]

export interface ToolkitCategory {
  title: string
  description: string
  items: string[]
}

export const technicalToolkit: ToolkitCategory[] = [
  {
    title: "Business Analysis",
    description: "Structuring business needs, system scope, and verifiable specifications.",
    items: [
      "Requirements Elicitation & Analysis",
      "BRD / PRD",
      "User Stories",
      "Acceptance Criteria",
      "BPMN",
      "Use Cases",
      "Functional Specifications",
      "RBAC",
      "UAT",
    ],
  },
  {
    title: "Product & Testing",
    description: "Validating product behavior across wireframes, APIs, and acceptance cycles.",
    items: [
      "Requirements Validation",
      "Test Case Tracking",
      "API Testing",
      "Defect Reporting",
      "Figma Wireframing",
    ],
  },
  {
    title: "Data & Analytics",
    description: "Supporting analytical reasoning, querying, and BI reporting.",
    items: ["SQL", "Excel", "Power BI", "Power Query", "DAX", "Data Modeling"],
  },
  {
    title: "Technical Foundation",
    description: "Engineering literacy to collaborate effectively with development teams.",
    items: [
      "REST APIs",
      "HTTP",
      "Agile/Scrum",
      "Java",
      "Python",
      "React",
      "Spring Boot",
      "Data Engineering",
      "AI Agent Evaluation",
    ],
  },
  {
    title: "Tools",
    description: "Daily workspace for documentation, modeling, tracking, and testing.",
    items: [
      "Jira",
      "Confluence",
      "Swagger UI",
      "Postman",
      "Draw.io",
      "Miro",
      "Figma",
      "GitHub",
      "ChatGPT",
      "NotebookLM",
    ],
  },
]

export const education = {
  university: "Industrial University of Ho Chi Minh City",
  degree: "Bachelor of Engineering in Information Systems",
  gpa: "3.22/4.00",
  expectedGraduation: "December 2026",
  english: "TOEIC 765/990 (Listening & Reading, B2 equivalent)",
  coursework: [
    "Requirements Engineering",
    "Systems Analysis & Design",
    "Enterprise Resource Planning (ERP)",
    "Project Management",
  ],
}

export const awards = [
  {
    title: "Best Presentation Award",
    venue: "Faculty-level Student Scientific Research Conference",
    date: "December 2025",
    project:
      "Data Analytics Framework for Optimizing Web3 Campaign Strategies: Integrating Contract Risk, Gas Economics and User Behavior",
    image: "/image/Minhchung_GiaitrinhbayXuatsac.jpeg",
    link: "https://github.com/thanhthao2004/Data-Analytics-Framework-for-Optimizing-Web3-Campaign-Strategies",
  },
]

export const certifications = [
  {
    title: "Google Agile Essentials",
    issuer: "Google",
    year: "Dec 2025",
    category: "Agile & Delivery",
    link: "https://coursera.org/share/2b098dc03152404e910370bda814cdb9",
    featured: true,
  },
  {
    title: "Foundations of Data Science",
    issuer: "Google",
    year: "Dec 2025",
    category: "Data",
    link: "https://coursera.org/share/9347eba21aa4b3e52e2c4af457e0f7fc",
    featured: false,
  },
  {
    title: "Assessment for Data Analysis and Visualization Foundation",
    issuer: "Google",
    year: "Jan 2025",
    category: "Analytics",
    link: "https://coursera.org/share/b9b64e5e487af8ca61bd1253a79c41bd",
    featured: false,
  },
  {
    title: "Machine Learning with Python",
    issuer: "IBM",
    year: "Jan 2025",
    category: "Python / ML",
    link: "https://coursera.org/share/04593a3828c7ac9477935f44ad68576c",
    featured: false,
  },
  {
    title: "Data Visualization & Dashboards with Excel and Cognos",
    issuer: "IBM",
    year: "Jan 2025",
    category: "BI & Excel",
    link: "https://coursera.org/share/0076287cb4a22c7d3a4eaf10aa235b99",
    featured: false,
  },
  {
    title: "Python for Data Science, AI & Development",
    issuer: "IBM",
    year: "Dec 2024",
    category: "Python",
    link: "https://coursera.org/share/916722cd11c10b6d429cbc1b8e729c74",
    featured: false,
  },
  {
    title: "Data Analytics & Databases on AWS",
    issuer: "Amazon Web Services",
    year: "Dec 2024",
    category: "Cloud & Data",
    link: "https://coursera.org/share/092cd0aa58e1c9809f568b545f429190",
    featured: false,
  },
  {
    title: "Advanced Relational Database and SQL",
    issuer: "Coursera Project Network",
    year: "Dec 2024",
    category: "SQL",
    link: "https://coursera.org/share/5e4d011f5acfe26b8ac6c8479620edee",
    featured: false,
  },
]

export const activities = [
  {
    organization: "MTA Vietnam Exhibition (representing TMA Solutions)",
    role: "Business Analysis & BD Support Representative",
    duration: "2026",
    summary:
      "Supported Business Development at MTA Vietnam Exhibition by presenting software outsourcing solutions in English to manufacturing industry professionals and executive attendees.",
    images: [{ src: "/image/MTA_exhibit.jpg", caption: "MTA Vietnam Exhibition 2026" }],
  },
  {
    organization: "AI Club — IUH",
    role: "Python Mentor · 6th Python Training",
    duration: "2025",
    summary:
      "Mentored students in Python fundamentals through the AI Club's 6th Python Training course, strengthening technical communication and structured coaching skills.",
    images: [
      {
        src: "/image/certi-teachPython.jpeg",
        caption: "Certificate of Teaching Participation — AI Club IUH",
      },
      {
        src: "/image/celebration-party-finished-course.jpeg",
        caption: "End-of-course celebration — 6th Python Training",
      },
    ],
  },
]

export interface SupportingProject {
  title: string
  category: string
  year: string
  teamScope: string
  summary: string
  url: string
}

export const supportingProjects: SupportingProject[] = [
  {
    title: "Digital Banking Platform & Customer Journey Analysis",
    category: "Business Analysis",
    year: "2024",
    teamScope: "4 members",
    summary:
      "Mapped customer journeys and banking operations; wrote User Stories, Acceptance Criteria, process models, and UAT scenarios.",
    url: "https://docs.google.com/document/d/1Uy1O2WId1GGjFO80UOFEXgCWCv_9ReBc/edit",
  },
  {
    title: "Event Management & Registration System",
    category: "Project Management & SRS",
    year: "2026",
    teamScope: "6 members",
    summary:
      "Authored SRS and QR check-in workflows; managed scope, Change Requests, and sprint tracking in Jira under academic PMBOK framing.",
    url: "https://docs.google.com/document/d/1ez5zTwiSnkpiFrei_5iUrEVZMxRVCx3e/edit",
  },
  {
    title: "Middle School Equipment Management System",
    category: "Systems Analysis & Full-stack",
    year: "2025",
    teamScope: "4 members",
    summary:
      "Requirements analysis, UML modeling, RBAC design, and purchase approval workflow implemented with Node.js and PostgreSQL.",
    url: "https://github.com/thanhthao2004/middle-school-equipment-management",
  },
  {
    title: "Data Analytics Framework for Web3 Campaign Strategies",
    category: "Research & Business Analytics",
    year: "2025",
    teamScope: "Individual research",
    summary:
      "Analytical framework integrating on-chain metrics and user behavior; awarded Best Presentation at the Faculty Scientific Research Conference (Dec 2025).",
    url: "https://github.com/thanhthao2004/Data-Analytics-Framework-for-Optimizing-Web3-Campaign-Strategies",
  },
  {
    title: "Agentic AI — RAG System Evaluation",
    category: "AI Evaluation",
    year: "2025",
    teamScope: "Individual research",
    summary:
      "Comparative implementation and evaluation of Single-Agent, Corrective, and Adaptive RAG retrieval strategies.",
    url: "https://github.com/thanhthao2004/Agentic_AI",
  },
  {
    title: "Customer Churn Prediction & Retention Analysis",
    category: "Data Analytics",
    year: "2024",
    teamScope: "2 members",
    summary:
      "Exploratory data analysis with SQL and Python, churn modeling (XGBoost), and retention visualization in Power BI.",
    url: "https://github.com/thanhthao2004/Churn_prediction",
  },
]
