export const personalInfo = {
  name: "Tran Thi Thanh Thao",
  role: "Business Analyst | Business Data Analyst | Product Management",
  positioning:
    "Business Analyst and Data Analytics professional with experience in enterprise software projects at TMA Solutions and NAB Innovation Centre Vietnam. Skilled in requirements analysis, product delivery, SQL and Power BI with hands-on experience building a credit risk warehouse processing 1.53M loan applications.",
  supportingStatement:
    "Business Analyst and Data Analytics professional with experience in enterprise software projects at TMA Solutions and NAB Innovation Centre Vietnam. Skilled in requirements analysis, product delivery, SQL and Power BI with hands-on experience building a credit risk warehouse processing 1.53M loan applications.",
  email: "thaotran.analyst@gmail.com",
  phone: "+84 812 794 270",
  linkedin: "https://www.linkedin.com/in/thao-tran-98b4812a8/",
  github: "https://github.com/thanhthao2004",
  portfolio: "https://thanhthao2004.github.io/tran-thi-thanh-thao-portfolio/",
  location: "HCM City, Vietnam",
  university: "Industrial University of Ho Chi Minh City",
  degree: "Bachelor of Engineering in Information Systems",
  avatar: "/image/avatar.jpeg",
  cvPath: "/docs/TranThiThanhThao.pdf",
  english: "TOEIC Listening & Reading 765/990 (B2 equivalent)",
}

export const navLinks = [
  { href: "#snapshot", label: "Snapshot" },
  { href: "#case-study", label: "Case Study" },
  { href: "#experience", label: "Experience" },
  { href: "#approach", label: "Approach" },
  { href: "#skills", label: "Skills" },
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
    category: "Product & BA Delivery",
    title: "Software Engineering Trainee — WeCamp",
    organization: "NAB Innovation Centre Vietnam",
    period: "Oct 2026 – Present",
    summary:
      "Team Leader, Product Owner & Business Analyst for a 7-member Scrum team — owning the Product Backlog, authoring BRD/SRS, BPMN, Use Cases, Figma wireframes, and supporting testing & Java/Spring Boot/SQL implementation.",
  },
  {
    index: "02",
    category: "Business Analysis",
    title: "Technical Business Analyst Intern — Full-time",
    organization: "TMA Solutions",
    period: "Jun 2026 – Nov 2026",
    summary:
      "Contributed to Risk & Compliance (AI Hazard Scoring, 180 UAT cases), Healthcare Multi-Tenant SaaS (75-page BRD, 4 feature specs, Figma), AIPA AI Agent evaluation, and MTA Exhibition 2026 client engagement.",
  },
  {
    index: "03",
    category: "Data & Mentorship",
    title: "Data Analytics Mentor — Part-time",
    organization: "MindX Technology Center",
    period: "Sep 2025 – Present",
    summary:
      "Mentored 30+ learners in SQL, data modeling, Excel, Power BI, Power Query and DAX, supporting a 100% project completion rate and translating datasets into structured business insights.",
  },
  {
    index: "04",
    category: "Academic Foundation",
    title: "B.E. in Information Systems",
    organization: "Industrial University of Ho Chi Minh City",
    period: "Aug 2022 – Dec 2026 · GPA 3.22/4.00",
    summary:
      "Overall GPA 3.22/4.00 (Very Good). Best Presentation Award at the Faculty-Level Student Scientific Research Conference (December 2025).",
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
      "Based on real-world observation at Milano Coffee, the business faces a fragmented data problem across operational departments.",
    surveyContext:
      "Because implementing a full-scale commercial ERP system requires prohibitive licensing and deployment costs, Milano Coffee relies on separate, single-purpose applications across departments: iPOS.VN for Sales, MISA for Accounting, and Tinh Hoa Solutions for Human Resources. Without an integrated system, teams exchange and consolidate operational data manually by exporting and sharing static Microsoft Excel files.",
    visuals: [
      {
        title: "AS-IS Operational Context — Milano Coffee",
        src: "/image/lakehouse/Problem_MilanoCoffee.png",
        caption:
          "Separate single-purpose applications (MISA Accounting, iPOS.VN Sales, Tinh Hoa HR) communicating manually via exported Microsoft Excel files.",
      },
      {
        title: "Distributed RDBMS Problem & Solution Motivation",
        src: "/image/lakehouse/Context_Lakehouse.png",
        caption:
          "Distributed relational databases across business functions (SalesDB, InventoryDB, HRDB, FinanceDB, CRMDB) create isolated data, integration difficulty, and slow retrieval for analytics.",
      },
    ],
    painPoints: [
      {
        title: "Budget Barrier to Commercial ERP",
        detail:
          "Full-scale commercial ERP licensing and deployment costs are prohibitive, leading the business to adopt specialized single-purpose software per department.",
      },
      {
        title: "Manual Excel-Based Cross-Department Sharing",
        detail:
          "Departments export and share static Microsoft Excel files to exchange data between Sales, Accounting, and HR — causing version inconsistencies, manual reconciliation overhead, and delayed reporting.",
      },
      {
        title: "Distributed, Isolated Relational Databases",
        detail:
          "Across Sales, Warehouse, HR, Accounting, and Customer Care operations, separate relational databases make it difficult to integrate, aggregate, and conduct comprehensive cross-functional analysis.",
      },
      {
        title: "Motivation for Open-Source Multi-Tenant Lakehouse",
        detail:
          "Automates ingestion from isolated operational RDBMS sources into unified Bronze–Silver–Gold layers for centralized analytics without enterprise ERP licensing overhead.",
      },
    ],
  },
  factTableUseCase: {
    id: "UC_PUB_002",
    name: "Create Fact Table Pipeline",
    summary:
      "Allows authorized users to create a Gold-layer transactional or event-based fact table pipeline from Silver-layer datasets using a predefined template, Standard SQL transformation logic, and explicit write-mode controls.",
    actors: ["Tenant Administrator", "Data Engineer", "System Administrator"],
    preconditions: [
      "The user is authenticated and has permission to create pipelines.",
      "The user understands the transformation logic, fact table structure, and write mode implications.",
      "At least one dataset exists in the Silver layer.",
    ],
    postconditions: [
      "The fact table pipeline is created and stored in Inactive status, ready for manual or scheduled execution.",
      "Source-to-target Data Lineage between Silver and Gold datasets is established.",
      "The pipeline creation event is recorded in the Audit Log and dataset relationships remain consistent.",
    ],
    writeModes: ["Overwrite", "Merge", "Append"],
    mainFlow: [
      "User navigates to Create Pipeline and the system displays the pipeline creation form.",
      "User enters pipeline name, specifies the Gold-layer target dataset, enters the SQL transformation query, and selects 'Standard SQL transform' in the Variant field.",
      "System dynamically adjusts the form: shows 'How to write' and 'Row identifier columns' while hiding SCD2 and Aggregation fields.",
      "User selects the write mode (Overwrite, Merge, or Append), enters row identifier columns when using Merge, optionally configures partitioning/runtime properties, and clicks Next.",
      "System displays the Review page; user reviews configuration and clicks Create Pipeline.",
      "System validates required fields, write mode, row identifier presence (for Merge), and SQL syntax; stores the pipeline as Inactive, establishes Data Lineage, shows success confirmation, and logs the event in the Audit Log.",
    ],
    alternativeFlow:
      "A1 — Missing Row Identifier (Merge Mode): When 'Update existing rows, insert new ones' (Merge) is selected without row identifier columns, the system displays an error message, highlights the row identifier field, and returns the user to step 9.",
    exceptionFlow:
      "E1 — Invalid SQL Syntax: When the SQL query contains syntax errors, the system displays a descriptive syntax error, highlights the incorrect query section, and returns the user to the SQL configuration step.",
    userStories: [
      {
        id: "US-01",
        title: "Core Fact Table Pipeline Creation",
        story:
          "As a Data Engineer, Tenant Administrator, or System Administrator, I want to create a Gold-layer fact table pipeline from Silver-layer datasets using the Standard SQL transform variant so that curated transactional or event-based datasets are prepared for downstream analytics.",
        acceptanceCriteria: [
          "Given an authenticated user with pipeline creation permission and at least one Silver-layer dataset, when 'Standard SQL transform' is selected, then the form shows 'How to write' (Overwrite, Merge, Append) and 'Row identifier columns' while hiding SCD2 and Aggregation fields.",
          "When valid configuration is reviewed and submitted via Create Pipeline, then the system stores the pipeline with Inactive status, establishes source-to-target Data Lineage, displays a confirmation message, and records the event in the Audit Log.",
        ],
      },
      {
        id: "US-02",
        title: "Merge Write-Mode Row Identifier Validation (A1)",
        story:
          "As a Data Engineer or Administrator selecting Merge ('Update existing rows, insert new ones'), I want the system to validate that row identifier columns are provided before saving so that merge operations do not fail or corrupt target records.",
        acceptanceCriteria: [
          "Given Merge write mode is selected, when the user submits Create Pipeline with empty row identifier columns, then the system blocks creation, displays a missing row identifier error, highlights the row identifier field, and returns the user to the configuration step.",
        ],
      },
      {
        id: "US-03",
        title: "SQL Syntax Validation Before Persistence (E1)",
        story:
          "As a Data Engineer or Administrator entering SQL transformation logic, I want the system to validate SQL syntax prior to saving so that invalid queries are caught immediately.",
        acceptanceCriteria: [
          "Given a SQL transformation query with syntax errors, when the user submits Create Pipeline, then the system halts persistence, displays a descriptive SQL syntax error, highlights the invalid SQL section, and returns the user to the SQL configuration step.",
        ],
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
        id: "diag-act-fact",
        title: "Create Fact Table Pipeline — Activity Diagram (UC_PUB_002)",
        figure: "Figure 3.83 (Create Fact Table Pipeline Doc)",
        src: "/image/lakehouse/activity-create-fact-table.png",
        caption:
          "Activity flow for UC_PUB_002 showing Gold-layer fact pipeline form adjustment, Merge row-identifier branching, SQL syntax validation, Inactive persistence, Data Lineage, and Audit Log recording.",
      },
      {
        id: "diag-seq-fact",
        title: "Create Fact Table Pipeline — Sequence Diagram (UC_PUB_002)",
        figure: "Figure 3.84 (Create Fact Table Pipeline Doc)",
        src: "/image/lakehouse/sequence-create-fact-table.png",
        caption:
          "System interaction across UI_Create_Pipeline, Pipeline_Service, Pipeline_Repository, and Audit_Service including client-side validation, SQL/zone verification, and alt error/success branches.",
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

export interface ExperienceSubProject {
  name: string
  context: string
  highlights: string[]
  images?: { src: string; caption: string }[]
}

export interface ExperienceItem {
  company: string
  role: string
  type: string
  duration: string
  location: string
  subtitle?: string
  summary: string
  contributions: string[]
  subProjects?: ExperienceSubProject[]
  tags: string[]
}

export const experience: ExperienceItem[] = [
  {
    company: "NAB Innovation Centre Vietnam",
    role: "Software Engineering Trainee — WeCamp Program",
    type: "WeCamp Program",
    duration: "October 2026 – Present",
    location: "HCM City, Vietnam",
    subtitle: "7-member Scrum team | Core Roles: Team Leader, Product Owner & Business Analyst",
    summary:
      "7-member Scrum team | Core Roles: Team Leader, Product Owner & Business Analyst",
    contributions: [
      "Owned the Product Backlog for a 7-member Scrum team, defined and prioritized user stories and coordinated sprint delivery against agreed requirements and acceptance criteria.",
      "Translated requirements into BRD/SRS, User Stories, Acceptance Criteria, BPMN workflows and Use Case Diagrams, providing structured specifications for development; designed Figma wireframes.",
      "Prepared test cases and performed functional, integration and API testing to support sprint validation; contributed to implementation using Java, Spring Boot and SQL.",
    ],
    tags: [
      "Product Owner",
      "Scrum",
      "BRD/SRS",
      "BPMN & Use Cases",
      "Figma",
      "Java / Spring Boot / SQL",
    ],
  },
  {
    company: "TMA Solutions",
    role: "Technical Business Analyst Intern — Full-time",
    type: "Internship · Full-time",
    duration: "June 2026 – November 2026",
    location: "HCM City, Vietnam",
    summary:
      "Contributed across enterprise Australian client Scrum projects, AI automation solution research, and client engagement.",
    contributions: [],
    subProjects: [
      {
        name: "Risk & Compliance Management Platform",
        context: "8-member Scrum team | Australian Client Project",
        highlights: [
          "Analyzed client documentation for the AI Hazard Scoring module, translating hazard-related requirements and business rules into BRD specifications and validation criteria.",
          "Executed 180 UAT test cases across 11 sessions, reported 15 defects (13 backend, 2 frontend) and retested 10 backend fixes to support functional validation.",
          "Analyzed and consolidated 16 client UAT findings received through the support team into a structured finding register, supporting the BA Lead in issue clarification and systematic team follow-up.",
        ],
      },
      {
        name: "Healthcare Multi-Tenant SaaS",
        context: "10-member Scrum team | Australian Client Project",
        highlights: [
          "Authored the questionnaire, patient dashboard and patient mobile sections of a 75-page BRD defining the transition from a single-tenant to a multi-tenant SaaS model; sections reviewed by the BA lead.",
          "Created Figma wireframes, 4 feature specifications, User Stories and Acceptance Criteria for questionnaire tagging, result display, analysis configuration and patient news UI, supporting feature-level development.",
          "Drafted 32 patient FAQ entries, a Privacy Policy and an 18-clause User Agreement; prepared Sprint Review minutes and demo materials to support user guidance and project communication.",
        ],
      },
      {
        name: "AIPA (Automation Invoice Platform Agent)",
        context: "6-member team | Solution Research & Technical Evaluation",
        highlights: [
          "Tested browser automation using Browser Use by reproducing automation workflows and executing test scenarios, including edge cases, to evaluate its suitability for invoice automation.",
          "Researched UiPath as a competing invoice automation service and identified features and advanced workflows it offers that AIPA lacked, giving the tech lead a basis to consider further technology research.",
          "Designed a 6-layer AI Agent evaluation framework and assessed 3 UI Agent models using 18 execution traces, recording 50% task accuracy for VISTA-4B and 9.2s P50 latency in evaluated tests to support solution assessment.",
        ],
      },
      {
        name: "Client Engagement — MTA Exhibition 2026",
        context:
          "Exhibition Booth Representative | Saigon Exhibition and Convention Center (SECC), Ho Chi Minh City, Vietnam",
        highlights: [
          "Engaged with business owners and managers to identify business needs and operational pain points, presenting Smart Factory solutions and delivering live demonstrations to communicate solution capabilities.",
        ],
        images: [
          {
            src: "/image/MTA_exhibit.jpg",
            caption:
              "MTA Vietnam Exhibition 2026 — Presenting TMA Smart Manufacturing Solutions at SECC",
          },
        ],
      },
    ],
    tags: [
      "BRD & Feature Specs",
      "User Stories & AC",
      "UAT (180 Cases)",
      "Figma Wireframes",
      "AI Agent Evaluation",
      "Client Engagement",
    ],
  },
  {
    company: "MindX Technology Center",
    role: "Data Analytics Mentor — Part-time",
    type: "Part-time",
    duration: "September 2025 – Present",
    location: "HCM City, Vietnam",
    summary:
      "Part-time Data Analytics Mentor coaching learners through SQL, data modeling, Excel, and Power BI business projects.",
    contributions: [
      "Mentored 30+ learners in SQL, data modeling, Excel, Power BI, Power Query and DAX, supporting a 100% project completion rate.",
      "Guided learners through data exploration, validation, analysis and visualization, helping them translate datasets into structured business insights.",
    ],
    tags: ["SQL", "Data Modeling", "Excel", "Power BI", "Power Query", "DAX"],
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
    items: ["Requirements Elicitation & Analysis", "BRD/SRS", "BPMN", "UML"],
  },
  {
    title: "Product & Agile Delivery",
    description: "Managing backlogs, prioritizing value, and coordinating Agile sprints.",
    items: ["Product Backlog Management", "Backlog Prioritization", "Scrum", "SDLC"],
  },
  {
    title: "Data Analytics & BI",
    description: "Querying, modeling, and visualizing data for business decision-making.",
    items: ["SQL", "Python", "Excel", "DuckDB", "Power BI", "Power Query", "DAX", "Data Modeling"],
  },
  {
    title: "AI Collaboration",
    description: "Evaluating AI agents, designing prompts, and verifying outputs responsibly.",
    items: ["AI Agent Evaluation", "Prompt Design", "AI Output Verification", "Responsible AI Use"],
  },
  {
    title: "Testing & Quality",
    description: "Validating functional behavior, API contracts, and acceptance criteria.",
    items: ["UAT", "Functional and Non-functional Testing", "API Testing", "Test Case Design"],
  },
  {
    title: "Tools",
    description: "Daily workspace for documentation, modeling, API testing, and visual communication.",
    items: ["Swagger UI", "Postman", "Figma", "Miro", "Draw.io", "Git", "PowerPoint", "Canva"],
  },
]

export const education = {
  university: "Industrial University of Ho Chi Minh City",
  degree: "Bachelor of Engineering in Information Systems",
  period: "August 2022 – December 2026",
  gpa: "3.22/4.00 (Very Good)",
  expectedGraduation: "December 2026",
  english: "TOEIC Listening & Reading 765/990 (B2 equivalent)",
  coursework: [
    "Requirements Engineering",
    "Systems Analysis & Design",
    "Enterprise Resource Planning (ERP)",
    "Project Management",
  ],
}

export const languages = {
  english: "TOEIC Listening & Reading 765/990 (B2 equivalent)",
  speaking:
    "Spoke English in the NAB WeCamp program, presented solutions to foreign visitors at MTA Exhibition and hosted English club sessions.",
  writing: "Wrote BRD sections and feature specifications in English at TMA Solutions.",
}

export const awards = [
  {
    title: "Best Presentation Award",
    venue: "Faculty-Level Student Scientific Research Conference",
    date: "December 2025",
    project: "Data Analytics Framework for Optimizing Web3 Campaign Strategies",
    image: "/image/Minhchung_GiaitrinhbayXuatsac.jpeg",
    link: "https://github.com/thanhthao2004/Data-Analytics-Framework-for-Optimizing-Web3-Campaign-Strategies",
  },
]

export const certifications = [
  {
    title: "AI Fluency: Framework and Foundations",
    issuer: "Anthropic",
    year: "December 2026",
    category: "AI Collaboration",
    link: "https://academy.claude.com/verify/2f81b6567cc1d00074be71ef318a4a55",
    featured: true,
  },
  {
    title: "Google Agile Essentials",
    issuer: "Google",
    year: "December 2025",
    category: "Agile & Delivery",
    link: "https://coursera.org/share/2b098dc03152404e910370bda814cdb9",
    featured: true,
  },
  {
    title: "Python for Data Science, AI & Development",
    issuer: "IBM",
    year: "February 2025",
    category: "Python & AI",
    link: "https://coursera.org/share/916722cd11c10b6d429cbc1b8e729c74",
    featured: false,
  },
  {
    title: "Data Visualization & Dashboards with Excel and Cognos",
    issuer: "IBM",
    year: "January 2025",
    category: "BI & Excel",
    link: "https://coursera.org/share/0076287cb4a22c7d3a4eaf10aa235b99",
    featured: false,
  },
  {
    title: "Advanced Relational Database and SQL",
    issuer: "Coursera Project Network",
    year: "December 2024",
    category: "SQL",
    link: "https://coursera.org/share/5e4d011f5acfe26b8ac6c8479620edee",
    featured: false,
  },
]

export interface ActivityItem {
  organization: string
  role: string
  duration: string
  summary: string
  images?: { src: string; caption: string }[]
}

export const activities: ActivityItem[] = [
  {
    organization: "WoW English Club",
    role: "Session Host & Event Organizer",
    duration: "June 2025 – Present",
    summary:
      "Hosted English sessions and organized monthly community events, supporting recurring club activities.",
    images: [
      {
        src: "/image/wow-english-club.jpg",
        caption: "WoW English Club — Session Host & Event Organizer",
      },
      {
        src: "/image/wow-english-club-miro.jpg",
        caption:
          "Interactive Miro session board ('The Surprising Habits of Original Thinkers') with vocabulary, TED talk listening prompts, and a Vuja de discussion game.",
      },
    ],
  },
  {
    organization: "AI Club — Data Innovation IUH Lab",
    role: "Member & Python Mentor",
    duration: "March 2023 – Present",
    summary: "Mentored junior students in Python, debugging and data analysis.",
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
