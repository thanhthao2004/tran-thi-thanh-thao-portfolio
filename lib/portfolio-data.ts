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
  cvPath: "/image/Tran-Thi-Thanh-Thao-Technical-BA-CV.pdf",
  english: "TOEIC 765/990 (Listening & Reading, B2 equivalent)",
}

export const navLinks = [
  { href: "#snapshot", label: "Snapshot" },
  { href: "#case-study", label: "Case Study" },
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
      "Contributed to BRDs, User Stories, Acceptance Criteria, functional specifications, Figma wireframes, UAT tracking, Swagger UI API testing, and automation/AI Agent evaluation.",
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

export interface LakehouseRoleRow {
  role: string
  scope: string
  responsibility: string
  accessBoundary: string
}

export interface LakehouseBusinessRule {
  id: string
  module: string
  rule: string
  sourceRef: string
}

export interface LakehouseTechItem {
  name: string
  layer: string
  role: string
}

export interface LakehouseChallenge {
  title: string
  problem: string
  whyItMattered: string
  decision: string
  myContribution: string
}

export interface LakehouseTestSample {
  feature: string
  scenario: string
  inputSummary: string
  expectedResult: string
}

export const lakehouseCaseStudy = {
  slug: "multi-tenant-lakehouse",
  code: "THESIS CASE STUDY",
  label: "Academic / Team Thesis Project",
  title:
    "Multi-tenant Lakehouse Platform for CDC-based Ingestion and Analytics from Multiple RDBMS Sources",
  shortTitle: "Multi-tenant Lakehouse Platform (Lakehouse Integrator)",
  duration: "January – June 2026",
  teamSize: "3 members",
  myRole: "Junior Technical Business Analyst & Team Member",
  myRoleSummary:
    "Requirements analysis, PRD/SRS/FRS authoring, UML & ERD modeling, RBAC & tenant isolation specification, test scenario verification, and collaborative implementation.",
  summary:
    "An academic team thesis project designing and building Lakehouse Integrator — a multi-tenant data platform that automates Change Data Capture (CDC) ingestion from MySQL, PostgreSQL, and SQL Server into a Bronze–Silver–Gold Apache Iceberg lakehouse with role-based access control and Apache Superset BI integration.",
  techStack: [
    "Apache SeaTunnel (Zeta)",
    "Apache Spark",
    "Apache Iceberg",
    "Project Nessie",
    "MinIO (S3)",
    "Trino",
    "Apache Superset",
    "Spring Boot",
    "PostgreSQL",
    "React",
    "Kubernetes",
  ],
  overviewFacts: [
    { label: "Project Type", value: "Academic / Team Thesis" },
    { label: "Duration", value: "January – June 2026" },
    { label: "Team Size", value: "3 members" },
    { label: "Supported Sources", value: "MySQL, PostgreSQL, SQL Server" },
  ],
  problem: {
    intro:
      "Organizations that adopt separate operational software for different departments often end up with fragmented relational databases that cannot easily support cross-functional reporting.",
    surveyContext:
      "To ground the thesis in a real operational example, our team conducted a survey at Milano Coffee, an F&B chain in Vietnam. To save upfront costs compared to a full ERP suite, the business used separate specialized systems: iPOS for sales, MISA for accounting, and Tinh Hoa for human resources.",
    painPoints: [
      {
        title: "Siloed Departmental Databases",
        detail:
          "Sales, accounting, and HR records lived in disconnected systems with different schemas and update cadences, making unified analysis difficult.",
      },
      {
        title: "Manual Hand-Offs & Reporting Latency",
        detail:
          "For financial forecasting, accounting had to close the books first and manually export/transfer data to finance across intermediate steps — introducing delays and discrepancy risks.",
      },
      {
        title: "Limits of Traditional Warehouses vs. Unmanaged Data Lakes",
        detail:
          "Traditional Data Warehouses handle structured BI well but can be rigid and costly for evolving schemas; raw Data Lakes lower storage cost but quickly become poorly governed 'data swamps' without metadata transactions.",
      },
      {
        title: "Why CDC & Multi-Tenancy Were Chosen",
        detail:
          "Instead of running heavy repeated full-table exports on source databases, Change Data Capture (CDC) reads database transaction logs (binlog, WAL, CDC logs) to sync inserts, updates, and deletes continuously. Multi-tenancy allows separate teams or organizations to run isolated workspaces on one shared deployment.",
      },
    ],
  },
  goalsAndScope: {
    aim: "Design and implement an automated, open-source Lakehouse platform capable of connecting heterogeneous RDBMS sources, refining raw records through a Medallion pipeline, enforcing tenant isolation, and serving curated datasets for BI reporting.",
    objectives: [
      "Connect and manage multiple heterogeneous RDBMS sources (MySQL, PostgreSQL, SQL Server) via reusable JDBC connection references.",
      "Automate end-to-end data pipelines from CDC/Full-Load ingestion (Bronze) through SQL cleaning (Silver) to business-ready publishing (Gold).",
      "Provide scalable, ACID-compliant open table storage using MinIO, Apache Iceberg, and Project Nessie.",
      "Expose curated Data Products to Trino and Apache Superset so Data Analysts and Business Analysts can query and view dashboards safely.",
      "Enforce Role-Based Access Control (RBAC) and logical multi-tenant isolation across workspaces.",
    ],
    inScope: [
      "RDBMS connectors for MySQL, PostgreSQL, and SQL Server (JDBC metadata discovery + CDC/Full Load).",
      "Pipeline orchestration across Bronze (Ingestion), Silver (Transformation), and Gold (Fact, SCD Type 2 Dimension, Aggregation) zones.",
      "5-persona RBAC, tenant onboarding/suspension/deletion, encrypted credential rotation, and audit logging.",
      "Trino SQL querying and tenant-scoped Apache Superset dashboards.",
    ],
    outOfScope: [
      "Advanced machine learning or predictive analytics pipelines (explicitly excluded in thesis scope).",
      "Non-RDBMS / NoSQL sources (e.g., MongoDB), Oracle connectors, or Kafka event streaming (deferred to future work).",
      "Automated Data Quality validation rules and centralized visual Data Lineage graphs (noted as current limitations).",
    ],
  },
  requirements: {
    personas: [
      {
        role: "System Administrator",
        scope: "Global",
        responsibility:
          "Full platform oversight, creating/suspending/deleting tenants, repairing failed tenant integrations, monitoring platform health, and reviewing global audit logs.",
        accessBoundary: "Cross-tenant platform administration.",
      },
      {
        role: "Tenant Administrator",
        scope: "Tenant-level",
        responsibility:
          "Managing workspace members and role groups, administering tenant-scoped connections/pipelines, and inspecting tenant audit logs.",
        accessBoundary: "Strictly scoped to assigned tenant workspace.",
      },
      {
        role: "Data Engineer (DE)",
        scope: "Tenant-level",
        responsibility:
          "Configuring and testing JDBC connections, browsing source metadata, building CDC, Transformation, and Publication pipelines, and debugging run logs.",
        accessBoundary: "Read/write pipeline and staging definitions within tenant.",
      },
      {
        role: "Data Analyst (DA)",
        scope: "Tenant-level",
        responsibility:
          "Exploring curated Silver/Gold Data Products, running Trino SQL queries, and building charts/dashboards in Apache Superset.",
        accessBoundary: "Query and visualization access on tenant-authorized datasets.",
      },
      {
        role: "Business Analyst (BA)",
        scope: "Tenant-level",
        responsibility:
          "Viewing tenant overviews, inspecting published Data Products (freshness/schema), and consuming approved Superset dashboards for reporting.",
        accessBoundary: "View-only consumption; excluded from pipeline creation and Superset chart editing.",
      },
    ] as LakehouseRoleRow[],
    functionalModules: [
      {
        module: "Authentication & User Management",
        summary:
          "Stateless JWT login, single-device refresh token revocation on logout, profile validation rules, password change/reset, and failed-login rate limiting (max 5 failed attempts in 15 minutes).",
      },
      {
        module: "Tenant & Membership Management",
        summary:
          "Tenant lifecycle (onboarding, active, suspended, deletion safety checks), automatic async provisioning of MinIO/Trino/Superset resources, and member role synchronization.",
      },
      {
        module: "Connection Reference & Metadata Discovery",
        summary:
          "Template-driven JDBC connections (MySQL, PostgreSQL, SQL Server), live Test Connection before saving, credential rotation, and hierarchical schema/table metadata caching.",
      },
      {
        module: "CDC & Transformation Pipelines",
        summary:
          "RDBMS-to-Bronze pipelines (Full Load, CDC from now, CDC from logs) and Spark SQL Bronze-to-Silver pipelines with circular-dependency detection.",
      },
      {
        module: "Publication Pipelines (Gold Layer)",
        summary:
          "Three adaptive pipeline variants: Standard Fact Table (Overwrite/Merge/Append), Slowly Changing Dimension (SCD Type 2 with natural key and tracked columns), and Aggregation (mandatory partitioning).",
      },
      {
        module: "Pipeline Operations & Triggers",
        summary:
          "Asynchronous Run/Cancel/Restart controls, inline DAG/Spark metrics, raw log polling, CRON schedules, and event-driven ON DATASET COMMIT triggers.",
      },
      {
        module: "Data Discovery & Superset BI",
        summary:
          "Data Product catalog displaying zone, freshness, schema, and Trino/Superset entry points with SSO/shared credentials scoped to the tenant workspace.",
      },
      {
        module: "Monitoring & Audit Logs",
        summary:
          "System health overview (24h triage, 7-day trends, top tenants) and filterable immutable audit trails for authentication, tenant, connection, and pipeline actions.",
      },
    ],
    nonFunctional: [
      "Near real-time CDC ingestion latency using database transaction logs without placing heavy dump loads on source RDBMS.",
      "Horizontal scalability across distributed query/processing engines (Spark, SeaTunnel, Trino) deployed on Kubernetes.",
      "Credential security: source database passwords encrypted with AES-256-GCM (secrets_encrypted_json), versioned for rotation, never stored or returned in plaintext.",
      "Multi-tenant isolation via dedicated schema naming (<zone>.<tenant_slug>.<table>), API Gateway JWT checks, and MinIO/Trino/Superset policy enforcement.",
      "Operational reliability with queued/running state tracking, retryable integration state records, and Saga-based teardown tracking.",
    ],
    businessRules: [
      {
        id: "RULE-01",
        module: "Tenant Deletion Safety",
        rule: "A tenant cannot be permanently deleted if it still has active members or configured data connections (UC_TENANT_004).",
        sourceRef: "Table 3.8",
      },
      {
        id: "RULE-02",
        module: "CDC Prerequisite Check",
        rule: "CDC ingestion requires source tables to have Primary Keys and logical replication/CDC enabled on the source database (UC_ING_001).",
        sourceRef: "Table 3.23 & Sec 5.2",
      },
      {
        id: "RULE-03",
        module: "No Circular Data Lineage",
        rule: "Transformation pipelines are blocked if the SQL query creates a direct or indirect circular dependency on the target dataset (UC_TRN_001).",
        sourceRef: "Table 3.25",
      },
      {
        id: "RULE-04",
        module: "Dataset Trigger Naming",
        rule: "Event-driven ON DATASET COMMIT triggers must reference a valid 3-part Fully Qualified Name: <zone>.<tenantSlug>.<table> (UC_OPS_005).",
        sourceRef: "Table 3.35",
      },
      {
        id: "RULE-05",
        module: "Read-Only BA Consumption",
        rule: "Business Analyst accounts can view approved dashboards and Data Products but are restricted from chart builder and pipeline creation flows (UC_DASHBOARD_001).",
        sourceRef: "Table 3.38",
      },
    ] as LakehouseBusinessRule[],
    testScenarios: [
      {
        feature: "1. Create Tenant",
        scenario: "1.2 Duplicate slug validation (Exception)",
        inputSummary: "Slug already exists in core.tenants (acme_corp)",
        expectedResult: "Save blocked; returns duplicate slug error message.",
      },
      {
        feature: "2. Create Connection",
        scenario: "2.1 Create & test PostgreSQL JDBC (Happy Path)",
        inputSummary: "Valid host/port/credentials -> Test Connection -> Save",
        expectedResult: "Test returns Success; secret persisted encrypted (secrets_encrypted_json).",
      },
      {
        feature: "3. Create Ingest Pipeline",
        scenario: "3.2 CDC error when replication disabled (Exception)",
        inputSummary: "Select PostgreSQL source without Logical Replication",
        expectedResult: "Blocked with message: Logical Replication is not enabled on source database.",
      },
      {
        feature: "4. Aggregate Pipeline",
        scenario: "4.2 SQL validation on missing table (Exception)",
        inputSummary: "SELECT * FROM raw.fake_table_abc -> Validate SQL",
        expectedResult: "Returns Analysis Exception: Table or view not found; Save stays disabled.",
      },
      {
        feature: "5. Superset Isolation",
        scenario: "5.2 Cross-tenant query isolation (Security)",
        inputSummary: "Tenant 1 user runs SELECT * FROM tenant2_schema.orders",
        expectedResult: "Query rejected by Trino/Superset with Access Denied to tenant2_schema.",
      },
    ] as LakehouseTestSample[],
  },
  systemDesign: {
    isolationLayers: [
      {
        layer: "1. API Gateway & Control Plane",
        mechanism: "Stateless JWT (RFC 7519) + RBAC Group/Permission resolution",
        purpose:
          "Validates token authenticity, tenant membership, and action permissions before requests reach backend services.",
      },
      {
        layer: "2. MinIO Object Storage",
        mechanism: "Policy-Based Access Control (PBAC) JSON policies (Deny overrides Allow)",
        purpose:
          "Restricts bucket/prefix read, write, and delete operations to each tenant's scoped storage space.",
      },
      {
        layer: "3. Apache Iceberg & Trino",
        mechanism: "Logical schema naming (bronze/silver/gold.<tenant_slug>) + table/column rules",
        purpose:
          "Ensures SQL queries only resolve datasets belonging to the authenticated tenant namespace.",
      },
      {
        layer: "4. Apache Superset",
        mechanism: "Synchronized tenant workspace roles & view-only BA permissions",
        purpose:
          "Separates dashboards and datasets per tenant and keeps Business Analysts in view-only mode.",
      },
    ],
    diagrams: [
      {
        id: "diag-arch",
        title: "Overall System Architecture & Data Flow",
        figure: "Figure 2.5 (Source Documentation)",
        src: "/image/lakehouse/system-architecture.jpg",
        caption:
          "End-to-end architecture connecting MySQL, PostgreSQL, and SQL Server via SeaTunnel CDC into Spark, MinIO/Iceberg/Nessie storage, Trino SQL, and Apache Superset.",
      },
      {
        id: "diag-bpmn",
        title: "Main System Process (BPMN)",
        figure: "Figure 4.1 (Source Documentation)",
        src: "/image/lakehouse/bpmn-main-process.png",
        caption:
          "Five-swimlane BPMN workflow linking System Admin onboarding, Tenant Admin role assignment, Data Engineer pipeline creation/validation, Data Analyst dashboard creation, and Business Analyst reporting.",
      },
      {
        id: "diag-uc-overview",
        title: "Overview Use Case Diagram",
        figure: "Figure 3.1 (Source Documentation)",
        src: "/image/lakehouse/use-case-overview.png",
        caption:
          "Original overview use case model from the SRS/FRS mapping actors (Users, System Admin, Tenant Admin, Data Engineer, Data Analyst, Business Analyst) across core modules (labels in Vietnamese in the thesis diagram).",
      },
      {
        id: "diag-uc-cdc",
        title: "CDC Pipeline Decomposed Use Case Diagram",
        figure: "Figure 3.70 (Source Documentation)",
        src: "/image/lakehouse/use-case-cdc.png",
        caption:
          "Decomposed use case diagram showing View, Create, Delete, and Edit CDC Pipeline extensions.",
      },
      {
        id: "diag-act-cdc",
        title: "Create CDC Pipeline — Activity Diagram",
        figure: "Figure 3.71 (Source Documentation)",
        src: "/image/lakehouse/activity-create-cdc.jpg",
        caption:
          "Swimlane activity flow detailing connection selection, table prerequisite validation, sync mode choice, and audit event logging.",
      },
      {
        id: "diag-seq-cdc",
        title: "Create CDC Pipeline — Sequence Diagram",
        figure: "Figure 3.72 (Source Documentation)",
        src: "/image/lakehouse/sequence-create-cdc.jpg",
        caption:
          "Component interaction across UI_PipelineManagement, Pipeline_Service, Pipeline_Repository, and Audit_Service including alt validation branches.",
      },
      {
        id: "diag-seq-run",
        title: "Trigger Pipeline Execution — Sequence Diagram",
        figure: "Figure 3.93 (Source Documentation)",
        src: "/image/lakehouse/sequence-run-pipeline.png",
        caption:
          "Asynchronous run queueing sequence validating pipeline and tenant status before creating a QUEUED run record and audit log entry.",
      },
      {
        id: "diag-erd",
        title: "Control Plane Entity-Relationship Diagram (ERD)",
        figure: "Figure 3.112 (Source Documentation)",
        src: "/image/lakehouse/erd-database.png",
        caption:
          "Complete relational model across four areas: Identity & Access Management, Connection & Metadata Discovery, Pipeline & Dataset, and Integration & System State.",
      },
    ],
  },
  technicalStackDetails: [
    {
      name: "Multi-Tenant Schema Isolation",
      layer: "Governance & Isolation",
      role: "Separates tenant data logically using <zone>.<tenant_slug>.<table> conventions (e.g., bronze.sakila.*, silver.sakila.*, gold.sakila.*) so multiple tenants share one deployment without mixing records.",
    },
    {
      name: "Apache SeaTunnel (Zeta)",
      layer: "CDC Ingestion",
      role: "Reads transaction logs (MySQL binlog, PostgreSQL WAL, SQL Server CDC logs) via Debezium-based connectors to stream inserts, updates, and deletes into Bronze tables without full-table dumps.",
    },
    {
      name: "Medallion Architecture (Bronze → Silver → Gold)",
      layer: "Data Refinement",
      role: "Structures pipelines into immutable raw landing (Bronze), cleaned/deduplicated datasets (Silver), and analytical Fact, SCD Type 2 Dimension, and Aggregation tables (Gold).",
    },
    {
      name: "Apache Iceberg",
      layer: "Open Table Format",
      role: "Manages Parquet files on MinIO with ACID transactions, hidden partitioning, schema evolution, and time travel so concurrent reads/writes stay consistent.",
    },
    {
      name: "Project Nessie",
      layer: "Catalog Service",
      role: "Provides a centralized versioned metadata catalog for Iceberg tables so Spark writes and Trino queries always resolve committed table snapshots cleanly.",
    },
    {
      name: "MinIO",
      layer: "Object Storage",
      role: "Provides S3-compatible physical storage for Parquet/Iceberg files and enforces JSON Policy-Based Access Control (PBAC) per tenant.",
    },
    {
      name: "Apache Spark",
      layer: "Transformation Engine",
      role: "Executes distributed Spark SQL jobs to clean Bronze data into Silver tables and publish Gold-layer Fact, SCD Type 2, and Aggregation datasets.",
    },
    {
      name: "Trino & Apache Superset",
      layer: "Query & BI Layer",
      role: "Trino runs ANSI SQL queries directly against Iceberg tables; Superset connects to Trino in tenant-isolated workspaces for Data Analysts to build charts and Business Analysts to view reports.",
    },
    {
      name: "Spring Boot & PostgreSQL",
      layer: "Control Plane",
      role: "Manages authentication (JWT), RBAC permissions, AES-256-GCM encrypted JDBC credentials, pipeline manifests, execution history, audit logs, and asynchronous external service provisioning.",
    },
  ] as LakehouseTechItem[],
  contributions: {
    note: "This was a 3-member academic thesis project. Below is an honest separation between my primary Business Analysis & modeling work and our shared team implementation.",
    analyzed: [
      "Studied the operational data-silo problem (including the Milano Coffee multi-software survey across iPOS, MISA, and Tinh Hoa) and why manual exports create reporting latency.",
      "Analyzed requirements for integrating heterogeneous RDBMS sources (MySQL, PostgreSQL, SQL Server) and mapped how five user personas interact across global vs. tenant scopes.",
      "Analyzed functional workflows, preconditions, validation edge cases, and non-functional constraints around RBAC, credential protection, and tenant isolation.",
    ],
    documented: [
      "Contributed substantially to the PRD / SRS / FRS documentation covering problem statement, objectives, scope boundaries, functional modules, and NFRs.",
      "Authored structured Use Case descriptions across authentication, tenant/membership management, JDBC connections, pipelines, operations, and BI consumption (including main, alternative, and exception flows).",
      "Documented business rules, RBAC role responsibilities, multi-layer isolation expectations, and software testing scenarios.",
    ],
    designed: [
      "Created and refined Use Case diagrams, BPMN process models, Activity diagrams, and Sequence diagrams to align user flows with backend service behavior.",
      "Contributed to the Control Plane Entity-Relationship Diagram (ERD) and table descriptions linking Tenants, Users/Groups/Permissions, ConnectionReferences, Pipelines, Datasets, and Audit/Saga tracking.",
    ],
    implementedAndValidated: [
      "Participated alongside teammates in technical implementation tasks and verifying frontend/backend behavior against documented requirements.",
      "Tested REST endpoints and executed functional and exception/isolation test scenarios (connection testing, validation errors, and cross-tenant access checks).",
    ],
    teamCollaborative: [
      "Shared 3-member engineering delivery: building the Spring Boot control plane APIs, SeaTunnel CDC and Spark Medallion pipelines, React workspace UI, Kubernetes lab deployment (MinIO, Nessie, Trino, Superset), and conducting the 5-person expert verification survey.",
    ],
  },
  challenges: [
    {
      title: "Protecting Source Database Credentials While Supporting Live Connection Tests",
      problem:
        "Users needed to create, test, edit, and rotate JDBC credentials for external RDBMS servers without exposing passwords in the database or API responses.",
      whyItMattered:
        "Storing plaintext database passwords in metadata tables would create a major security risk across multi-tenant connections.",
      decision:
        "Encrypted credentials with AES-256-GCM (secrets_encrypted_json, secrets_version), added dedicated credential rotation (UC_CONN_003), and specified explicit memory clearing after live test queries.",
      myContribution:
        "Documented the preconditions, postconditions, rotation workflow, and no-plaintext rules in the SRS/use cases and ERD attribute tables.",
    },
    {
      title: "Handling Three Distinct Gold-Layer Publishing Modes Without Ambiguous Inputs",
      problem:
        "Fact tables, Slowly Changing Dimensions (SCD Type 2), and Aggregations require completely different configuration parameters.",
      whyItMattered:
        "Showing all fields at once or failing to validate mode-specific inputs (e.g., missing Row Identifiers for Merge or missing Partitioning for Aggregation) leads to invalid Spark jobs.",
      decision:
        "Designed adaptive form rules per pipeline variant (UC_PUB_001–UC_PUB_004) that dynamically show/hide and validate mode-specific required fields before pipeline creation.",
      myContribution:
        "Specified the dynamic field-visibility rules, validation error flows, and alternative flows for switching pipeline modes.",
    },
    {
      title: "Managing External Provisioning & Safe Tenant Teardown Across Independent Services",
      problem:
        "Creating or deleting a tenant or member affects external systems (MinIO, Trino, Superset) in addition to the core PostgreSQL database.",
      whyItMattered:
        "If an external service is temporarily unreachable during user/tenant creation or deletion, partial state can leave orphaned accounts or broken workspaces.",
      decision:
        "Tracked external sync states asynchronously via IntegrationState (PENDING / READY / ERROR) with manual repair (UC_TENANT_005), blocked deletion of non-vacant tenants (UC_TENANT_004), and used a DeleteSagaExecution table for teardown tracking.",
      myContribution:
        "Documented the asynchronous provisioning phases, partial-failure exception flows, and pre-deletion vacancy rules.",
    },
    {
      title: "Catching CDC Prerequisites Before Pipeline Execution",
      problem:
        "CDC fails at runtime if source tables lack Primary Keys or if Logical Replication / CDC is not enabled on the source database.",
      whyItMattered:
        "Letting users finish pipeline setup only to fail silently later wastes debugging time and breaks trust in the workflow.",
      decision:
        "Enforced explicit validation gates during CDC pipeline creation (UC_ING_001) that flag tables without Primary Keys and surface clear messages when source CDC replication is disabled.",
      myContribution:
        "Defined the validation preconditions and alternative/exception flows in the CDC use case and test matrix.",
    },
  ] as LakehouseChallenge[],
  outcome: {
    implementedSummary:
      "The 3-member team delivered a working multi-tenant prototype deployed on a Kubernetes lab cluster running Spring Boot APIs, React UI, Apache SeaTunnel, Apache Spark, Apache Iceberg, Project Nessie, MinIO, Trino, and Apache Superset.",
    capabilitiesDemonstrated: [
      "End-to-end onboarding of isolated tenants (demonstrated with Sakila and Pagila workspaces) and 5-persona RBAC.",
      "Automated RDBMS CDC ingestion into Bronze, Spark SQL cleaning into Silver, and Fact/SCD2/Aggregation publishing into Gold.",
      "Interactive Data Products catalog, pipeline run/log monitoring, global audit trails, and tenant-scoped Superset dashboards.",
      "Functional & security verification across 14 test scenarios (including blocking cross-tenant SQL queries in Superset) and an exploratory rubric review by 5 domain participants (2 Data Engineers, 1 System Admin, 1 Data Analyst, 1 Business Analyst).",
    ],
    limitations: [
      "Native source connectors are currently scoped to MySQL, PostgreSQL, and SQL Server (no Oracle, MongoDB, or Kafka streaming yet).",
      "No automated Data Quality rule engine or centralized visual Data Lineage graph is integrated yet.",
      "Spark compute parameters require manual tuning for varying data volumes.",
      "Multi-tenancy enforces logical storage/schema isolation rather than runtime compute resource quotas per tenant.",
      "Running the full open-source stack (Spark, Trino, Superset, MinIO, Nessie) carries noticeable baseline hardware overhead.",
    ],
    uiScreenshots: [
      {
        title: "Tenant Lakehouse Medallion Overview",
        src: "/image/lakehouse/ui-lakehouse-workspace.png",
        caption: "Business Analyst workspace showing Sources → Bronze → Silver → Gold flow and recent activity in the Sakila tenant.",
      },
      {
        title: "Pipelines Management & Schedules",
        src: "/image/lakehouse/ui-pipelines-list.png",
        caption: "Data Engineer view listing CDC ingestion, Silver cleaning, and Gold publication pipelines with status and target tables.",
      },
      {
        title: "CDC Pipeline Detail & Execution DAG",
        src: "/image/lakehouse/ui-cdc-pipeline-detail.png",
        caption: "Sakila MySQL CDC pipeline overview showing SeaTunnel / Zeta ingestion into Iceberg Bronze tables.",
      },
      {
        title: "Curated Data Products Catalog",
        src: "/image/lakehouse/ui-data-products.png",
        caption: "Gold and Silver Data Products catalog displaying freshness status, record counts, and fully qualified names.",
      },
      {
        title: "Multi-Tenant Administration Console",
        src: "/image/lakehouse/ui-tenants-admin.png",
        caption: "System Admin view managing isolated workspaces (Pagila, Sakila, System Administration).",
      },
      {
        title: "Global Audit Logs",
        src: "/image/lakehouse/ui-audit-logs.png",
        caption: "Filterable platform audit log tracking authentication, tenant, connection, and pipeline events.",
      },
      {
        title: "Apache Superset BI Exploration",
        src: "/image/lakehouse/ui-superset-chart.png",
        caption: "Tenant-scoped Superset chart builder querying curated Gold datasets (sakila.daily_revenue) via Trino.",
      },
      {
        title: "Kubernetes Lab Deployment",
        src: "/image/lakehouse/k8s-deployment.png",
        caption: "Kubernetes workloads running lakehouse-integrator-api, frontend, Nessie, Superset, and RDBMS test databases.",
      },
    ],
    whatILearned:
      "Working on this thesis showed me how closely Business Analysis decisions affect technical implementation. Defining preconditions, exception flows, and validation rules in the SRS was not just paperwork — those rules directly shaped database constraints, API error handling, and how the UI guides users away from invalid pipeline setups.",
  },
  reflection:
    "As a final-year Information Systems student aiming for a Junior Technical Business Analyst role, this project helped me practice turning an ambiguous data integration problem into concrete requirements, UML/ERD models, and testable workflows. Collaborating with teammates across backend, data pipelines, and UI also taught me how to listen to technical constraints—like CDC primary-key requirements or asynchronous provisioning failures—and reflect them clearly in the requirements documentation.",
}

export type ArtifactCategory =
  | "All"
  | "Architecture & BPMN"
  | "Use Cases"
  | "Activity & Sequence"
  | "ERD / Data Model"
  | "Requirements & Testing"
  | "Implemented UI"

export const artifactCategories: ArtifactCategory[] = [
  "All",
  "Architecture & BPMN",
  "Use Cases",
  "Activity & Sequence",
  "ERD / Data Model",
  "Requirements & Testing",
  "Implemented UI",
]

export interface ArtifactItem {
  id: string
  title: string
  category: Exclude<ArtifactCategory, "All">
  sourceTag: string
  purpose: string
  highlights: string[]
  imageSrc?: string
  tableType?: "rbac" | "testing" | "rules"
}

export const artifacts: ArtifactItem[] = [
  {
    id: "lh-arch",
    title: "Overall System Architecture & Data Flow",
    category: "Architecture & BPMN",
    sourceTag: "Figure 2.5 · Thesis Documentation",
    purpose:
      "Illustrates how heterogeneous RDBMS sources (MySQL, PostgreSQL, SQL Server) flow through SeaTunnel CDC, Spark, MinIO/Iceberg, Trino, and Apache Superset.",
    highlights: [
      "Separates ingestion, processing, open-table storage, and BI consumption layers",
      "Highlights Bronze, Silver, and Gold Medallion stages",
      "Deployed in a containerized Kubernetes environment",
    ],
    imageSrc: "/image/lakehouse/system-architecture.jpg",
  },
  {
    id: "lh-bpmn",
    title: "End-to-End Multi-Role BPMN Process",
    category: "Architecture & BPMN",
    sourceTag: "Figure 4.1 · Thesis Documentation",
    purpose:
      "Maps operational handoffs across all five personas: System Admin, Tenant Admin, Data Engineer, Data Analyst, and Business Analyst.",
    highlights: [
      "Shows tenant creation and role assignment before pipeline setup",
      "Captures validation gateways for ingestion, transformation, and publication pipelines",
      "Clarifies separation between Data Analyst dashboard creation and Business Analyst consumption",
    ],
    imageSrc: "/image/lakehouse/bpmn-main-process.png",
  },
  {
    id: "lh-uc-overview",
    title: "Overview Use Case Diagram",
    category: "Use Cases",
    sourceTag: "Figure 3.1 · Thesis Documentation",
    purpose:
      "Defines system boundaries and actor permissions across authentication, tenant management, pipelines, monitoring, and BI usage (labeled in Vietnamese in the thesis diagram).",
    highlights: [
      "Covers 5 primary personas plus base User inheritance",
      "Includes <<Include>> authentication dependencies across protected features",
    ],
    imageSrc: "/image/lakehouse/use-case-overview.png",
  },
  {
    id: "lh-uc-cdc",
    title: "CDC Pipeline Decomposed Use Case Diagram",
    category: "Use Cases",
    sourceTag: "Figure 3.70 · Thesis Documentation",
    purpose:
      "Breaks down CDC pipeline management into View, Create, Edit, and Delete extension points.",
    highlights: [
      "Documents extension relationships for CDC lifecycle actions",
      "Maps directly to UC_ING_001 and UC_ING_002 specifications",
    ],
    imageSrc: "/image/lakehouse/use-case-cdc.png",
  },
  {
    id: "lh-act-cdc",
    title: "Create CDC Pipeline — Activity Diagram",
    category: "Activity & Sequence",
    sourceTag: "Figure 3.71 · Thesis Documentation",
    purpose:
      "Models user-system interaction and validation decision points when configuring a new RDBMS CDC ingestion pipeline.",
    highlights: [
      "Validates connection accessibility and source table primary-key prerequisites",
      "Shows inline error loops before final pipeline registration and audit logging",
    ],
    imageSrc: "/image/lakehouse/activity-create-cdc.jpg",
  },
  {
    id: "lh-seq-cdc",
    title: "Create CDC Pipeline — Sequence Diagram",
    category: "Activity & Sequence",
    sourceTag: "Figure 3.72 · Thesis Documentation",
    purpose:
      "Details message flow across UI_PipelineManagement, Pipeline_Service, Pipeline_Repository, and Audit_Service including alternative validation paths.",
    highlights: [
      "Explicit [Connection not accessible] and [Invalid configuration] alt blocks",
      "Persists pipeline manifest and triggers Audit_Service logging on success",
    ],
    imageSrc: "/image/lakehouse/sequence-create-cdc.jpg",
  },
  {
    id: "lh-seq-run",
    title: "Trigger Pipeline Execution — Sequence Diagram",
    category: "Activity & Sequence",
    sourceTag: "Figure 3.93 · Thesis Documentation",
    purpose:
      "Shows synchronous run queueing validation before asynchronous execution submission and audit recording.",
    highlights: [
      "Validates pipeline and tenant active status prior to queueing",
      "Creates QUEUED run record and logs execution trigger event",
    ],
    imageSrc: "/image/lakehouse/sequence-run-pipeline.png",
  },
  {
    id: "lh-erd",
    title: "Control Plane Entity-Relationship Diagram (ERD)",
    category: "ERD / Data Model",
    sourceTag: "Figure 3.112 · Thesis Documentation",
    purpose:
      "Models relational entities across Identity & RBAC, Connection & Metadata Discovery, Pipeline & Dataset, and Integration & System State.",
    highlights: [
      "Enforces tenant_id foreign keys across workspace resources",
      "Includes encrypted secret versioning, CatalogSyncState, and DeleteSagaExecution",
    ],
    imageSrc: "/image/lakehouse/erd-database.png",
  },
  {
    id: "lh-rbac-matrix",
    title: "5-Persona RBAC & Business Rules Specification",
    category: "Requirements & Testing",
    sourceTag: "Tables 1.1, 2.1 & Use Case Specs",
    purpose:
      "Summarizes role scopes, access boundaries, and key documented business rules governing tenant safety, CDC prerequisites, and read-only BA access.",
    highlights: [
      "Distinguishes Global System Admin from Tenant-level roles",
      "Captures hard validation rules from UC_TENANT_004, UC_ING_001, UC_TRN_001, and UC_DASHBOARD_001",
    ],
    tableType: "rules",
  },
  {
    id: "lh-test-matrix",
    title: "Functional & Cross-Tenant Isolation Test Matrix",
    category: "Requirements & Testing",
    sourceTag: "Section 5.2 · Thesis Documentation",
    purpose:
      "Documents happy-path and exception/security test cases covering tenant slug uniqueness, encrypted JDBC storage, CDC prerequisites, SQL validation, and Superset isolation.",
    highlights: [
      "14 structured test scenarios across 5 core platform features",
      "Includes explicit cross-tenant query rejection verification",
    ],
    tableType: "testing",
  },
  {
    id: "lh-ui-workspace",
    title: "Implemented UI: Tenant Lakehouse Overview",
    category: "Implemented UI",
    sourceTag: "Figure 4.15 · Running Prototype",
    purpose:
      "Shows the implemented workspace overview for the Sakila demo tenant visualizing Sources → Bronze → Silver → Gold data flow.",
    highlights: [
      "Displays pipeline counts, recent runs, and Medallion layer mapping",
      "Logged in as Sakila Business Analyst role",
    ],
    imageSrc: "/image/lakehouse/ui-lakehouse-workspace.png",
  },
  {
    id: "lh-ui-dataproducts",
    title: "Implemented UI: Curated Data Products Catalog",
    category: "Implemented UI",
    sourceTag: "Figure 4.14 · Running Prototype",
    purpose:
      "Allows analysts to inspect curated Silver and Gold datasets, check freshness status, and launch BI exploration.",
    highlights: [
      "Tracks Fresh / Stale / Failing dataset statuses",
      "Displays fully qualified names such as gold.sakila.daily_revenue",
    ],
    imageSrc: "/image/lakehouse/ui-data-products.png",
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
      "Building practical fluency in Java, Spring Boot, React, REST APIs, and modern engineering workflows.",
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
      "Contributed to requirements documentation, functional specifications, wireframing, UAT tracking, API validation, and automation/AI evaluation across software engagements.",
    contributions: [
      "Contributed to Business Requirements Documents (BRDs), User Stories, Acceptance Criteria, business rules, and functional specifications within cross-functional agile teams.",
      "Created UI/UX wireframes in Figma and drafted supporting user-facing product documentation, FAQs, and compliance policy materials.",
      "Supported UAT execution, test case tracking, defect reporting, backend fix retesting, and REST API verification using Swagger UI.",
      "Conducted competitor analysis, evaluated UiPath and open-source automation frameworks, performed AI Agent evaluation, and supported Business Development at the MTA Vietnam Exhibition (2026).",
    ],
    tags: ["BRD & Functional Specs", "User Stories & AC", "UAT & Swagger UI", "Figma Wireframes", "AI Agent Evaluation"],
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
      "Clarify stakeholder goals and user pain points with product owners or users",
      "Benchmark alternatives when evaluating new capabilities or tools",
    ],
    outputs: ["Problem Context Notes", "As-Is Process Map", "Scope Boundaries"],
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
    outputs: ["Business Rules Catalog", "RBAC Matrix", "Constraint & Edge-Case List"],
  },
  {
    step: "03",
    title: "Documentation",
    subtitle: "Actionable Specifications",
    description:
      "Translate findings into structured requirements, User Stories, Acceptance Criteria, and process models that engineering and QA can work from.",
    activities: [
      "Contribute structured sections to BRDs, PRDs/SRSs, and feature specifications",
      "Write Use Cases, User Stories, and testable Acceptance Criteria",
      "Create BPMN flows, Activity/Sequence diagrams, ERDs, and Figma wireframes",
    ],
    outputs: ["BRD / PRD / SRS", "Use Cases & User Stories", "UML / ERD / Wireframes"],
  },
  {
    step: "04",
    title: "Validation",
    subtitle: "Verification & Quality",
    description:
      "Validate requirements against actual system implementation through reviews, test scenarios, UAT, and API testing.",
    activities: [
      "Verify REST API contracts, payloads, and validation errors in Swagger UI / Postman",
      "Track test case execution, log defects with clear reproduction evidence",
      "Retest backend fixes and document UAT findings for team alignment",
    ],
    outputs: ["Test Case Matrix", "API Test Checks", "Defect & Finding Logs"],
  },
  {
    step: "05",
    title: "Collaboration",
    subtitle: "Shared Delivery",
    description:
      "Work alongside product owners, developers, testers, and stakeholders to clarify requirements and support smooth delivery.",
    activities: [
      "Clarify requirement edge cases with engineers during implementation",
      "Support end-user readiness through FAQs, user guides, and onboarding docs",
      "Iterate specifications based on technical constraints and testing feedback",
    ],
    outputs: ["Refined Backlog Items", "User Documentation", "Shared Team Alignment"],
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
