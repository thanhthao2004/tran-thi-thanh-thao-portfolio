export const HOME_CREDIT_SLUG = "home-credit-risk-intelligence"

const BASE_IMG = "/home-credit-risk-product-intelligence-analytics/portfolio-image"

export interface HypothesisItem {
  id: string
  title: string
  businessConcern: string
  analyticalQuestion: string
  kpis: string[]
  dataRequired: string
  evidenceSource: string
  decisionValue: string
  validationLimitation: string
}

export interface DashboardImageAnalysis {
  id: string
  number: string
  title: string
  dashboardPage: string
  folder: string
  src: string
  filterContext: string
  businessQuestion: string
  kpiInterpretation: string[]
  deepAnalyticalNote: string[]
  evidenceObservation: string
  businessInsight: string
  businessImplication: string
  limitations: string
  recommendedFollowUp: string
  validationMethod: string
}

export interface CrossDashboardSynthesis {
  id: string
  title: string
  evidenceRefs: string
  findings: string[]
  conclusion: string
}

export interface StrategicRecommendation {
  id: string
  title: string
  priority: "High" | "Medium"
  priorityReason: string
  supportingEvidence: string[]
  businessProblem: string
  proposedActions: string[]
  targetStakeholders: string[]
  expectedValue: string
  kpis: string[]
  validationMethod: string
  risksAndLimitations: string
}

export const homeCreditMeta = {
  slug: HOME_CREDIT_SLUG,
  title: "Home Credit — Consumer Lending Portfolio & Credit Risk Intelligence",
  subtitle: "End-to-End Business Data Analytics & Product Analytics Case Study",
  projectType: "Independent Business Data Analytics & Product Analytics Case Study",
  dataset: "Home Credit — Credit Risk Model Stability (Kaggle)",
  domain: "Consumer Lending / Fintech / Credit Risk / Product Analytics",
  tools: ["DuckDB 2.0.1", "DuckDB SQL", "Python 3.11", "Parquet", "CSV", "Power BI Desktop", "Git / GitHub"],
  centralQuestion:
    "How can a consumer lending business improve portfolio visibility and make more informed product and risk-management decisions by integrating application, product, applicant, historical credit, and financial behavior data into a reliable analytical framework?",
  positioningNotice:
    "This is an independent portfolio project built on the public Home Credit — Credit Risk Model Stability Kaggle dataset to simulate a professional lending analytics engagement. It was not commissioned by Home Credit, does not represent Home Credit's current operational performance, and is not deployed in Home Credit's production environment.",
}

export const datasetFacts = [
  { attribute: "Applications (case_id grain)", value: "1,526,659" },
  { attribute: "Observed historical defaults (target = 1)", value: "47,994" },
  { attribute: "Non-default applications (target = 0)", value: "1,478,665" },
  { attribute: "Observed historical default rate", value: "3.1437%" },
  { attribute: "Observed non-default rate", value: "96.8563%" },
  { attribute: "Total credit amount", value: "76,134,728,341.74" },
  { attribute: "Average credit amount", value: "49,870.16" },
  { attribute: "Observation window", value: "2019-01-01 to 2020-10-05" },
  { attribute: "Selected Parquet source files", value: "15 (of 138 competition files)" },
  { attribute: "Logical entities & source size", value: "10 entities (~859.7 MB)" },
]

export const productPerformanceTable = [
  {
    product: "Cash Loan",
    applications: "345,980",
    share: "22.66%",
    defaults: "11,559",
    defaultRate: "3.3409%",
    avgCredit: "79,402.50",
  },
  {
    product: "Consumer POS Loan",
    applications: "988,376",
    share: "64.74%",
    defaults: "30,689",
    defaultRate: "3.1050%",
    avgCredit: "38,323.91",
  },
  {
    product: "Revolving Credit",
    applications: "192,302",
    share: "12.60%",
    defaults: "5,746",
    defaultRate: "2.9880%",
    avgCredit: "56,081.47",
  },
  {
    product: "Unknown",
    applications: "1",
    share: "0.00%",
    defaults: "0",
    defaultRate: "0.0000%",
    avgCredit: "35,798.80",
  },
]

export const crossSellTable = [
  { segment: "Cross-sell", applications: "176,610", share: "11.57%", defaultRate: "3.3701%" },
  { segment: "Non-cross-sell", applications: "1,350,049", share: "88.43%", defaultRate: "3.1141%" },
]

export const dpdTierTable = [
  {
    tier: "No Prior HC DPD",
    applications: "306,019",
    defaultRate: "2.1910%",
    cbDebt: "40,735,007,434.21",
    cbOverdue: "316,962,297",
  },
  {
    tier: "0 DPD",
    applications: "590,411",
    defaultRate: "2.4503%",
    cbDebt: "111,459,790,819.10",
    cbOverdue: "1,925,053,535",
  },
  {
    tier: "1–30 DPD",
    applications: "487,297",
    defaultRate: "3.3156%",
    cbDebt: "103,738,609,034.38",
    cbOverdue: "832,604,569",
  },
  {
    tier: "More than 30 DPD",
    applications: "142,932",
    defaultRate: "7.4616%",
    cbDebt: "24,294,965,514.70",
    cbOverdue: "511,076,754",
  },
]

export const stakeholderQuestions = [
  {
    domain: "Portfolio Management",
    questions: [
      "What is the overall lending portfolio scale?",
      "How is application volume distributed across products?",
      "Which products contribute most to total credit exposure?",
      "How does observed historical default performance differ across products?",
      "How has portfolio performance evolved over time?",
    ],
  },
  {
    domain: "Product Management",
    questions: [
      "Which products dominate the portfolio?",
      "How do average credit amounts differ across products?",
      "How does cross-sell participation relate to observed historical outcomes?",
      "Which product and channel combinations deserve further investigation?",
      "Where should product analytics focus next?",
    ],
  },
  {
    domain: "Credit Risk Management",
    questions: [
      "Which historical credit indicators are associated with different observed outcomes?",
      "How does historical delinquency relate to observed default?",
      "What does external credit bureau coverage reveal?",
      "Are missing credit records concentrated in specific periods?",
      "What data limitations should be considered before changing risk policies?",
    ],
  },
  {
    domain: "Business Intelligence",
    questions: [
      "How can management access consistent portfolio KPIs?",
      "How should product and risk performance be monitored?",
      "How should incomplete reporting periods be handled?",
      "What dashboard structure would support different business stakeholders?",
      "How can analytical findings be converted into measurable business actions?",
    ],
  },
]

export const hypothesisRegister: HypothesisItem[] = [
  {
    id: "H1",
    title: "Product Portfolio Concentration",
    businessConcern:
      "A single lending product may dominate application volume and disproportionately drive aggregate portfolio metrics.",
    analyticalQuestion:
      "How concentrated is application volume versus credit exposure across Cash Loan, Consumer POS Loan, and Revolving Credit?",
    kpis: ["Product application share", "Product exposure share", "Average credit amount", "Product observed default rate"],
    dataRequired: "Application product category, credit amount, historical outcome flag.",
    evidenceSource: "Images 01, 04, 05–07 (fact_application & dim_credit_product).",
    decisionValue: "Identifies which product categories require dedicated volume vs. exposure monitoring.",
    validationLimitation: "Aggregate shares mask channel, cohort, and underwriting differences.",
  },
  {
    id: "H2",
    title: "Product Ticket Size and Historical Risk",
    businessConcern:
      "Products with larger average ticket sizes may exhibit different observed historical default rates and higher exposure per default.",
    analyticalQuestion:
      "How do average credit amounts and observed historical default rates compare across products?",
    kpis: ["Average credit amount", "Observed historical default rate", "Application count", "Risk vs. ticket-size position"],
    dataRequired: "Product category, credit amount, observed default indicator.",
    evidenceSource: "Images 04–07 (Risk vs. Ticket Size scatter & product drill-downs).",
    decisionValue: "Highlights ticket-size and product segments needing deeper risk segmentation.",
    validationLimitation: "Descriptive differences do not imply higher ticket size causes default.",
  },
  {
    id: "H3",
    title: "Cross-sell and Portfolio Risk",
    businessConcern:
      "Cross-sell applications may carry different applicant compositions and observed historical outcomes than non-cross-sell applications.",
    analyticalQuestion:
      "How does cross-sell share and observed historical default rate differ overall and within each product?",
    kpis: ["Cross-sell application share", "Cross-sell observed default rate", "Non-cross-sell observed default rate"],
    dataRequired: "is_cross_sell_flag, product_category, credit amount, target.",
    evidenceSource: "Images 04–07 (Product × Cross-sell Matrix & Cross-sell bars).",
    decisionValue: "Determines whether cross-sell requires product-stratified analysis or controlled experimentation.",
    validationLimitation: "Aggregate difference does not prove cross-selling causes default; product mix confounds overall rates.",
  },
  {
    id: "H4",
    title: "Applicant Segment Differences",
    businessConcern:
      "Applicant age, income, and employment tenure may correlate with different observed outcomes and data completeness risks.",
    analyticalQuestion:
      "How do observed default rates vary across age, income, age × income, and sex-filtered views, and where are attributes missing?",
    kpis: ["Applications by age/income", "Observed default rate by segment", "Employment tenure completeness"],
    dataRequired: "Primary applicant age band, income band, income type, employment tenure, sex.",
    evidenceSource: "Images 08–10 (Applicant Segmentation).",
    decisionValue: "Prioritizes data collection improvements and responsible multidimensional segmentation.",
    validationLimitation: "~65.39% unknown employment tenure; demographic variables cannot be used as automatic adverse lending rules.",
  },
  {
    id: "H5",
    title: "Historical Delinquency",
    businessConcern:
      "Prior repayment delinquency may indicate higher historical risk and help prioritize monitoring indicators.",
    analyticalQuestion:
      "How strongly do observed historical default rates differ across Home Credit historical DPD tiers?",
    kpis: ["Application volume by DPD tier", "Observed historical default rate by DPD tier", "Previous app status counts"],
    dataRequired: "Prior HC max DPD tier, previous application approved/rejected counts, target.",
    evidenceSource: "Image 11 (Credit Risk Profile Analysis).",
    decisionValue: "Confirms historical DPD as a primary monitoring dimension.",
    validationLimitation: "Historical DPD is a descriptive indicator, not a forward-looking predictive PD model.",
  },
  {
    id: "H6",
    title: "External Credit Bureau Coverage",
    businessConcern:
      "Incomplete external credit bureau records can create blind spots and distort period-over-period comparisons.",
    analyticalQuestion:
      "What is external credit bureau coverage, and are missing records concentrated in specific historical months?",
    kpis: ["Credit bureau summary coverage %", "Unmatched application count", "Missingness concentration by month"],
    dataRequired: "CB summary match flag, CB-A/CB-B availability, decision month.",
    evidenceSource: "Images 11, 12 (Credit Bureau Coverage & CB-A Exposure).",
    decisionValue: "Establishes source coverage monitoring and early-period data caveats.",
    validationLimitation: "26,183 unmatched applications (95.06% in Jan–Feb 2019); CB-A missing for 9.20% of applications.",
  },
  {
    id: "H7",
    title: "Portfolio Trend Reliability",
    businessConcern:
      "Incomplete reporting periods (such as a 5-day partial month) can make cumulative volume or default trends look artificially low.",
    analyticalQuestion:
      "How do monthly volume, exposure, ticket size, and weighted default rates change when partial October 2020 is included vs. excluded?",
    kpis: ["Monthly application volume", "Monthly credit amount", "Weighted monthly default rate", "Partial-month flag"],
    dataRequired: "dim_date, fact_monthly_portfolio_snapshot, partial_month_flag.",
    evidenceSource: "Images 02–03, 12–14 (Portfolio Trends & Partial Month filters).",
    decisionValue: "Establishes complete-month reporting standards for management reviews.",
    validationLimitation: "2020 ends on 2020-10-05; 2019 and 2020 do not have equal observation lengths.",
  },
]

export const criticalTerminologyRules = [
  "case_id represents a credit application, NOT a persistent customer identifier (there is no persistent customer ID).",
  "target = 1 represents an observed historical default outcome; 3.1437% is an observed historical default rate, NOT predicted Probability of Default (PD).",
  "No completed production credit-scoring model exists in this project (machine learning is future scope only).",
  "Descriptive differences across segments do not prove causation.",
  "October 2020 contains only five observation days (through 2020-10-05); 2020 is an incomplete calendar year.",
  "Unknown employment tenure (~65.39%, 998,344 rows) represents missing data, NOT zero tenure.",
  "External Credit Bureau A (CB-A) debt and overdue figures reflect external bureau exposure, not Home Credit lending exposure.",
]

export const architectureDiagramSrc =
  "/home-credit-risk-product-intelligence-analytics/home_credit_data_warehouse_architecture.svg"

export interface WarehouseLayerDetail {
  layer: string
  technology: string
  implemented: string
  why: string
  output: string
}

export const warehouseLayers: WarehouseLayerDetail[] = [
  {
    layer: "Source",
    technology: "Kaggle Parquet Files",
    implemented: "15 selected Parquet files (~859.7 MB) covering 10 logical entities.",
    why: "Focuses analytical engineering on credit, product, applicant, and historical behavior tables within local compute limits.",
    output: "15 immutable source Parquet files.",
  },
  {
    layer: "RAW",
    technology: "DuckDB 2.0.1 Views",
    implemented: "15 zero-copy DuckDB views registering source Parquet files.",
    why: "Provides non-destructive SQL read access without duplicating 859.7 MB of raw files.",
    output: "15 raw.* zero-copy views.",
  },
  {
    layer: "STAGING",
    technology: "DuckDB SQL Views",
    implemented: "10 zero-copy views with partition consolidation, column standardization, safe TRY_CAST dates, and sentinel/blank normalization (a55475b1 → NULL).",
    why: "Separates raw schema quirks and multi-part Parquet partitions from relational modeling.",
    output: "10 staging.* standardized views.",
  },
  {
    layer: "CORE",
    technology: "DuckDB Materialized Tables",
    implemented: "10 materialized relational tables at verified entity grains with PK and FK integrity.",
    why: "Establishes a validated, reconciled relational layer prior to star-schema aggregation.",
    output: "10 core.* relational tables.",
  },
  {
    layer: "MART",
    technology: "DuckDB Star Schema",
    implemented: "4 dimensions, 2 fact tables (fact_application & fact_monthly_portfolio_snapshot), and 5 zero-copy historical audit views.",
    why: "Eliminates 1-to-many join fan-out while preserving granular drill-through auditability.",
    output: "6 star-schema tables + 5 audit views.",
  },
  {
    layer: "BI",
    technology: "CSV Exports → Power BI Desktop",
    implemented: "File-based CSV exports from DuckDB MART loaded into Power BI Desktop semantic model.",
    why: "Delivers 5 completed, interactive dashboard pages (14 documented states) without requiring cloud or live DB infrastructure.",
    output: "5 completed Power BI dashboard pages.",
  },
]

export const martSchema = {
  dimensions: [
    { name: "dim_date", role: "Calendar & reporting-month attributes including partial-month flags (Oct 2020)." },
    { name: "dim_credit_product", role: "Product category (Cash Loan, Consumer POS Loan, Revolving Credit, Unknown), channel, process type, cross-sell." },
    { name: "dim_applicant_segment", role: "Primary applicant age band, income band, income type, sex, and employment tenure status." },
    { name: "dim_risk_profile", role: "Historical Home Credit DPD tier, previous application history, and credit bureau coverage flags." },
  ],
  facts: [
    {
      name: "fact_application",
      grain: "1,526,659 rows × 64 columns (case_id application grain)",
      role: "Core analytical fact holding credit amount, historical target outcome, and pre-aggregated child credit/financial metrics.",
    },
    {
      name: "fact_monthly_portfolio_snapshot",
      grain: "315 rows (month × product snapshot grain)",
      role: "Pre-aggregated longitudinal monthly metrics for volume, total credit amount, weighted default rate, and partial-period filtering.",
    },
  ],
  auditViews: [
    "mart.fact_previous_application",
    "mart.fact_credit_bureau_a",
    "mart.fact_credit_bureau_b",
    "mart.fact_deposit_account",
    "mart.fact_debit_card",
  ],
}

export const section06Data = {
  sourceEntities: [
    { entity: "train_base", rows: "1,526,659", naturalGrain: "One credit application (case_id)", relationship: "Root (1)" },
    { entity: "train_static_0", rows: "1,526,659", naturalGrain: "One credit application (case_id)", relationship: "1:1" },
    { entity: "train_static_cb_0", rows: "1,500,476", naturalGrain: "One CB-matched application (case_id)", relationship: "0..1:1" },
    { entity: "train_person_1", rows: "2,973,991", naturalGrain: "Application + person role (case_id, num_group1)", relationship: "1:N" },
    { entity: "train_applprev_1", rows: "6,525,979", naturalGrain: "Application + previous application (case_id, num_group1)", relationship: "1:N" },
    { entity: "train_credit_bureau_a_1", rows: "15,940,537", naturalGrain: "Application + CB-A indexed slot (case_id, num_group1)", relationship: "1:N" },
    { entity: "train_credit_bureau_b_1", rows: "85,791", naturalGrain: "Application + CB-B contract (case_id, num_group1)", relationship: "1:N" },
    { entity: "train_deposit_1", rows: "145,086", naturalGrain: "Application + deposit account (case_id, num_group1)", relationship: "1:N" },
    { entity: "train_debitcard_1", rows: "157,302", naturalGrain: "Application + debit card (case_id, num_group1)", relationship: "1:N" },
    { entity: "train_other_1", rows: "51,109", naturalGrain: "Application + other-product summary (case_id, num_group1)", relationship: "1:N" },
  ],
  profilingTechniques: [
    "COUNT(*) vs. COUNT(DISTINCT case_id) grain verification",
    "Composite-key duplicate checks on (case_id, num_group1)",
    "Orphan case_id foreign-key detection against core.application",
    "Schema consistency checks across multi-file Parquet partitions",
    "Sentinel-value profiling (a55475b1 and blanks normalized to NULL)",
  ],
  profilingBaseline: "Verified across all 10 source entities: zero orphan case_id values and zero duplicate natural keys.",
  cbaExcerptSql: `-- Excerpt from sql/04_mart/05_fact_application.sql (cba_agg CTE)
MAX(existing_debt_outstanding) AS cba_existing_debt_outstanding,
MAX(existing_debt_overdue)     AS cba_existing_debt_overdue,
SUM(total_active_outstand_debt) AS cba_slot_active_outstand_sum,
SUM(total_active_overdue_debt)  AS cba_slot_active_overdue_sum`,
  factCteExcerptSql: `-- Faithful excerpt from sql/04_mart/05_fact_application.sql
INSERT INTO mart.fact_application
WITH prev_agg AS (
    SELECT
        case_id,
        COUNT(*)::INTEGER AS prev_app_cnt,
        COUNT(*) FILTER (WHERE status_code IN ('A','K','N','Q','S','L','H'))::INTEGER AS prev_approved_cnt,
        COALESCE(SUM(credit_amount), 0.0) AS prev_total_credit_amount,
        MAX(max_dpd_tolerance) AS prev_max_dpd_tolerance
    FROM core.previous_application
    GROUP BY case_id
),
cba_agg AS (
    SELECT
        case_id,
        COUNT(*)::INTEGER AS cba_slot_cnt,
        MAX(existing_debt_outstanding) AS cba_existing_debt_outstanding,
        MAX(existing_debt_overdue)     AS cba_existing_debt_overdue,
        SUM(total_active_outstand_debt) AS cba_slot_active_outstand_sum,
        SUM(total_active_overdue_debt)  AS cba_slot_active_overdue_sum
    FROM core.credit_bureau_a_record
    GROUP BY case_id
),
dep_agg AS (
    SELECT
        case_id,
        COUNT(*)::INTEGER AS deposit_acct_cnt,
        COALESCE(SUM(deposit_amount), 0.0) AS deposit_net_balance,
        COALESCE(SUM(GREATEST(deposit_amount, 0.0)), 0.0) AS deposit_positive_balance,
        (MAX(CASE WHEN deposit_amount < 0 THEN 1 ELSE 0 END) = 1) AS has_negative_deposit_flag
    FROM core.deposit_account
    GROUP BY case_id
)
-- ... (cbb_agg, deb_agg, oth_agg follow the same case_id rollup pattern)
SELECT
    b.case_id, b.date_key, COALESCE(dp.product_key, -1) AS product_key, ...
FROM base_enriched b
LEFT JOIN mart.dim_credit_product dp ON ...
LEFT JOIN mart.dim_applicant_segment das ON ...
LEFT JOIN mart.dim_risk_profile drp ON ...
LEFT JOIN prev_agg pa USING (case_id)
LEFT JOIN cba_agg cba USING (case_id)
LEFT JOIN cbb_agg cbb USING (case_id)
LEFT JOIN dep_agg dep USING (case_id)
LEFT JOIN deb_agg deb USING (case_id)
LEFT JOIN oth_agg oth USING (case_id);`,
  sixChildRollups: [
    "1. Previous applications (core.previous_application → prev_agg)",
    "2. Credit Bureau A (core.credit_bureau_a_record → cba_agg)",
    "3. Credit Bureau B (core.credit_bureau_b_record → cbb_agg)",
    "4. Deposit accounts (core.deposit_account → dep_agg)",
    "5. Debit cards (core.debit_card → deb_agg)",
    "6. Other-product summaries (core.other_product → oth_agg)",
  ],
  validationScripts: [
    "sql/05_validation/01_profile_train_base.sql",
    "sql/05_validation/02_validate_relational_core.sql",
    "sql/05_validation/03_validate_mart.sql",
  ],
  qcTechniques: [
    "Row-count reconciliation across RAW → STAGING → CORE → MART",
    "Distinct-key comparison (COUNT(*) vs. COUNT(DISTINCT case_id))",
    "Duplicate-key and orphan foreign-key detection",
    "NULL and unknown-member (-1) dimension resolution checks via LEFT JOIN",
    "Star-schema join multiplicity / fan-out delta check (expected fanout_delta = 0)",
    "Aggregate metric reconciliation (credit amounts, defaults, deposits, debit turnover)",
  ],
}

export interface AnalyticalMethod {
  id: string
  name: string
  objective: string
  businessQuestion: string
  techniques: string[]
  dimensionsOrSegments: string
  metrics: string[]
  dashboardOutput: string
  limitation: string
}

export const analyticalMethods: AnalyticalMethod[] = [
  {
    id: "Method 1",
    name: "Descriptive Portfolio Analysis",
    objective: "Understand the scale, composition, and overall performance of the portfolio.",
    businessQuestion:
      "How is the portfolio distributed across products, and how do volume, exposure, and historical performance differ?",
    techniques: ["Descriptive aggregation", "KPI decomposition", "Portfolio contribution analysis"],
    dimensionsOrSegments: "Total portfolio, Decision Year (2019 vs. 2020), Product Category.",
    metrics: [
      "Application volume",
      "Credit exposure",
      "Average ticket size",
      "Observed historical default rate",
      "Product application & exposure share",
    ],
    dashboardOutput: "01 Portfolio Overview & 02 Credit Product Analysis",
    limitation: "Aggregate rates blend heterogeneous product mixes and unequal observation periods.",
  },
  {
    id: "Method 2",
    name: "Comparative & Product Performance Analysis",
    objective: "Compare product performance and commercial composition.",
    businessQuestion:
      "Which products contribute most to application volume and credit exposure, and how does their observed historical performance differ?",
    techniques: [
      "Product-level comparison",
      "Cross-sell vs. non-cross-sell stratification",
      "Disbursement channel & process comparison",
      "Product mix analysis",
    ],
    dimensionsOrSegments: "Cash Loan, Consumer POS Loan, Revolving Credit, Cross-sell status, Channel (SBA/GBA/DD), Process (FO/BO).",
    metrics: ["Application share", "Credit exposure", "Average ticket size", "Observed historical default rate"],
    dashboardOutput: "02 Credit Product Analysis",
    limitation: "Descriptive differences cannot isolate product design from applicant selection without controlled testing.",
  },
  {
    id: "Method 3",
    name: "Multidimensional Applicant Segmentation",
    objective: "Understand portfolio composition and descriptive performance across applicant segments.",
    businessQuestion:
      "How does portfolio composition and observed historical performance differ across applicant segments?",
    techniques: ["Categorical segmentation", "Cross-segmentation", "Age × Income matrix", "Segment-level KPI comparison"],
    dimensionsOrSegments: "Age band, Income band, Income type, Employment tenure, Sex.",
    metrics: ["Application volume", "Segment share", "Average credit amount", "Observed historical default rate"],
    dashboardOutput: "03 Applicant Segmentation",
    limitation: "~65.39% unknown employment tenure; demographic variables are descriptive only and must not be used as automatic adverse rules.",
  },
  {
    id: "Method 4",
    name: "Historical Risk Profiling",
    objective: "Investigate historical credit behavior and available external risk information.",
    businessQuestion:
      "How does observed historical default differ across applicants with different historical credit characteristics?",
    techniques: [
      "Historical delinquency tiering",
      "Previous application outcome comparison",
      "Credit bureau coverage analysis",
      "Existing debt and overdue indicator analysis",
    ],
    dimensionsOrSegments: "Historical HC DPD tiers, Previous app status, Credit bureau coverage, Reject history (9m).",
    metrics: ["Application count", "Observed historical default rate", "Bureau coverage %", "CB-A debt and overdue indicators"],
    dashboardOutput: "04 Credit Risk Profile Analysis",
    limitation: "Historical DPD is a descriptive indicator, not a predictive PD score; 26,183 early-2019 apps lack bureau summary.",
  },
  {
    id: "Method 5",
    name: "Cohort & Time-Series Analysis",
    objective: "Understand portfolio evolution while controlling for incomplete reporting periods.",
    businessQuestion:
      "How do monthly volume, exposure, ticket size, and weighted default rates evolve over time?",
    techniques: [
      "Monthly trend analysis",
      "Period-over-period comparison",
      "Month × product snapshot analysis",
      "Complete vs. partial-month filtering",
    ],
    dimensionsOrSegments: "Decision month (2019-01 to 2020-10), Partial Month Flag (True/False), Product Category.",
    metrics: [
      "Monthly application volume",
      "Monthly credit amount",
      "Weighted observed historical default rate",
      "CB-A exposure & deposit/debit indicators",
    ],
    dashboardOutput: "05 Portfolio Trends & Credit Exposure",
    limitation: "Observation period ends 2020-10-05: Oct 2020 is a 5-day partial month, and 2020 is an incomplete year.",
  },
  {
    id: "Method 6",
    name: "Hypothesis-Driven Investigation",
    objective: "Structure analysis around explicit business questions instead of disconnected dashboard metrics.",
    businessQuestion:
      "Which portfolio, product, applicant, risk, and reporting hypotheses (H1–H7) are supported by descriptive evidence?",
    techniques: ["Structured hypothesis register (H1–H7)", "KPI-to-evidence traceability", "Limitation & follow-up scoping"],
    dimensionsOrSegments: "Mapped across H1–H7 in Section 03 (Hypothesis Register).",
    metrics: ["Defined per hypothesis in KPI Governance Dictionary (Section 13)."],
    dashboardOutput: "Cross-references all 5 Power BI dashboard pages (Section 08–10).",
    limitation: "Descriptive investigation establishes monitoring priorities, not causal proof.",
  },
]

export const methodologyScopeBoundary = {
  implemented: [
    "Descriptive portfolio analysis",
    "Comparative product & cross-sell analysis",
    "Multidimensional applicant segmentation",
    "Historical risk profiling",
    "Cohort & time-series analysis with partial-month controls",
    "Hypothesis-driven descriptive investigation (H1–H7)",
  ],
  futureScope: [
    "Statistical significance testing",
    "Multivariate regression",
    "Causal inference",
    "Controlled experimentation (A/B testing)",
    "Predictive credit scoring (LightGBM / XGBoost)",
    "Probability calibration and SHAP explainability",
  ],
}

export const dashboardImages: DashboardImageAnalysis[] = [
  {
    id: "img-01",
    number: "Image 01",
    title: "Portfolio Overview: All Applications",
    dashboardPage: "01 Portfolio Overview",
    folder: "1_Overview",
    src: `${BASE_IMG}/1_Overview/1796751857725_193909550758095653_4221212551081817857_bd9273832931ad4d1e7c2706b16c2360.jpg`,
    filterContext: "Decision Year: All | Product Category: All | Income Band: All | Historical DPD Tier: All",
    businessQuestion:
      "What does the overall consumer lending portfolio look like, and what is its historical performance baseline?",
    kpiInterpretation: [
      "Total Applications: 1,526,659 exact (displayed rounded as 2M on the top card) with 47,994 observed historical defaults.",
      "Observed Historical Default Rate: 3.1437% | Observed Repayment Rate: 96.8563%.",
      "Total Credit Amount: 76.13bn (exact: 76,134,728,341.74) | Average Credit Amount: 49.87K (exact: 49,870.16).",
      "Product Mix: Consumer POS Loan 988,376 (64.74%), Cash Loan 345,980 (22.66%), Revolving Credit 192,302 (12.60%), Unknown 1 (0.00%).",
      "Monthly Application Volume peaks at 126K in 2019-12, drops sharply to 8K in 2020-04, recovers to 62K in 2020-09, and shows 9K in the 5-day partial month 2020-10.",
    ],
    deepAnalyticalNote: [
      "Portfolio scale (application count) differs from credit exposure (total credit amount): Consumer POS Loan drives 64.74% of applications, but its smaller average ticket (38,323.91) means Cash Loan (22.66% of applications, 79,402.50 average ticket) accounts for a much larger share of exposure than its application share alone suggests.",
      "The 3.1437% overall default rate is a weighted portfolio ratio (47,994 / 1,526,659), heavily anchored by Consumer POS Loan's 3.1050% rate across nearly one million applications.",
      "Because product mix shifts over time, aggregate default changes cannot be interpreted without decomposing product-level rates and exposure.",
    ],
    evidenceObservation:
      "Cash Loan exhibits the highest observed default rate (3.3409%) and highest average ticket size (79,402.50), whereas Consumer POS Loan dominates application volume (64.74%).",
    businessInsight:
      "Volume concentration sits in Consumer POS Loan, while exposure-per-application and observed default concentration sit higher in Cash Loan.",
    businessImplication:
      "Management needs this baseline to avoid evaluating product performance using a single KPI such as volume or default rate in isolation.",
    limitations:
      "Top KPI card rounds 1,526,659 to '2M'; exact table figures (1,526,659) must be used in written analysis. Aggregate rates do not control for applicant risk or period mix.",
    recommendedFollowUp:
      "Drill into Product Analysis (Image 04) and Year comparisons (Images 02–03) to separate mix shifts from product-level performance.",
    validationMethod:
      "Verify exact CORE-to-MART reconciliation (1,526,659 rows) and calculate weighted default ratios per product.",
  },
  {
    id: "img-02",
    number: "Image 02",
    title: "Portfolio Overview: 2019 Baseline",
    dashboardPage: "01 Portfolio Overview",
    folder: "1_Overview",
    src: `${BASE_IMG}/1_Overview/1796751885233_193909550758095653_4221212551081817857_5168e9565745d1a69aa4a2c5203104ae.jpg`,
    filterContext: "Decision Year: 2019 | Product Category: All | Income Band: All | Historical DPD Tier: All",
    businessQuestion: "What was the portfolio's observed performance during the complete 2019 calendar year?",
    kpiInterpretation: [
      "Total Applications: 1,070,762 (rounded as 1M) with 33,048 observed defaults (3.0864% observed default rate; 96.9136% repayment rate).",
      "Total Credit Amount: 51.48bn | Average Credit Amount: 48.07K (exact: 48,074.94).",
      "Product Mix: Consumer POS Loan 706,699 (66.00%, 3.0572%), Cash Loan 226,361 (21.14%, 3.3036%), Revolving Credit 137,701 (12.86%, 2.8794%).",
      "Monthly Volume: rose from 63K–76K in early 2019 to 94K–99K mid-year and peaked at 116K (2019-11) and 126K (2019-12).",
    ],
    deepAnalyticalNote: [
      "2019 represents the only full 12-month calendar year in the dataset and accounts for ~70.1% of all observed applications.",
      "Compared with the full-period baseline, 2019 had a slightly higher Consumer POS share (66.00% vs. 64.74%), slightly smaller average ticket size (48,074.94 vs. 49,870.16), and slightly lower observed default rate (3.0864% vs. 3.1437%).",
    ],
    evidenceObservation:
      "Every product category recorded a lower observed historical default rate in 2019 than in 2020, while monthly volume expanded steadily through Q4 2019.",
    businessInsight:
      "2019 provides a clean full-year reference cohort for comparing product mix and monthly run-rates.",
    businessImplication:
      "Management can use 2019 as a historical baseline, provided comparisons against 2020 account for unequal observation windows.",
    limitations:
      "Does not prove 2019 underwriting was 'better' than 2020 without controlling for macroeconomic shifts and observation maturity.",
    recommendedFollowUp:
      "Compare 2019 against 2020 (Image 03) using normalized monthly intensity and complete-month cohorts.",
    validationMethod:
      "Compare Jan–Sep 2019 vs. Jan–Sep 2020 cohort slices before drawing year-over-year performance conclusions.",
  },
  {
    id: "img-03",
    number: "Image 03",
    title: "Portfolio Overview: 2020 (Incomplete Year)",
    dashboardPage: "01 Portfolio Overview",
    folder: "1_Overview",
    src: `${BASE_IMG}/1_Overview/1796751904245_193909550758095653_4221212551081817857_7853a901d26c8bc57b7bc4314e7ffd20.jpg`,
    filterContext: "Decision Year: 2020 | Product Category: All | Income Band: All | Historical DPD Tier: All",
    businessQuestion: "How does the 2020 portfolio compare with the 2019 baseline, accounting for the partial year?",
    kpiInterpretation: [
      "Total Applications: 455,897 (456K) with 14,946 observed defaults (3.2784% observed default rate; 96.7216% repayment rate).",
      "Total Credit Amount: 24.66bn | Average Credit Amount: 54.09K (exact: 54,086.57, up from 48,074.94 in 2019).",
      "Product Mix shifted toward Cash Loan (26.24% vs. 21.14% in 2019) and away from Consumer POS Loan (61.79% vs. 66.00%).",
      "Monthly Volume fell from 87K (2020-01) to 8K (2020-04), recovered to 62K (2020-09), and shows 9K in partial 2020-10.",
    ],
    deepAnalyticalNote: [
      "Because the dataset ends on October 5, 2020, 2020 contains only ~9.16 months of observations; cumulative volume (455,897 vs. 1,070,762) cannot be treated as a full-year comparison.",
      "The higher 2020 average ticket size (54,086.57) and higher observed default rate (3.2784% vs. 3.0864%) coincide with a larger Cash Loan share (26.24%) and higher product-level default rates across all three products (Cash Loan 3.4117%, Consumer POS 3.2250%, Revolving Credit 3.2618%).",
    ],
    evidenceObservation:
      "In 2020, portfolio mix shifted toward higher-ticket Cash Loans while monthly application volume experienced a sharp April 2020 trough (8K) before partial recovery.",
    businessInsight:
      "Both product-mix shift and higher within-product default rates contributed to the 2020 observed default rate increase.",
    businessImplication:
      "Management must normalize for observation-period length and separate mix effects from underlying risk shifts.",
    limitations:
      "Incomplete 2020 observation window (ends 2020-10-05); lower total volume does not equal a full-year downturn.",
    recommendedFollowUp:
      "Inspect monthly trend completeness in Portfolio Trends (Images 12–14) with partial-month filtering.",
    validationMethod:
      "Evaluate Jan–Sep complete months only via Partial Month Flag = False.",
  },
  {
    id: "img-04",
    number: "Image 04",
    title: "Credit Product Analysis: All Products",
    dashboardPage: "02 Credit Product",
    folder: "2_Credit_Product",
    src: `${BASE_IMG}/2_Credit_Product/1796751942406_193909550758095653_4221212551081817857_bae653eb2d8a1cec708b08b9c5a00ba6.jpg`,
    filterContext: "Product Category: All | Cross-sell Status: All | Disbursement Channel: All",
    businessQuestion:
      "Which lending products contribute most to application volume and credit exposure, and how do product characteristics relate to observed historical outcomes?",
    kpiInterpretation: [
      "Product Application Count: 2M (1,526,659) | Average Ticket Size: 49.87K | Observed Default Rate: 3.14% | Cross-sell Share: 11.57%.",
      "Observed Default Rate gap: Cash Loan (3.3409%) is +0.2359 percentage points above Consumer POS Loan (3.1050%) and +0.3529 pp above Revolving Credit (2.9880%).",
      "Cross-sell Observed Default Rate: Cross-sell (true, 11.57%) is 3.3701% vs. Non-cross-sell (false, 88.43%) at 3.1141% (+0.2560 pp difference).",
      "Disbursement Channel: SBA (~1.1M), GBA (~0.3M), DD (small share). Process Type: Front Office (FO) 1.48M vs. Back Office (BO) 0.05M.",
    ],
    deepAnalyticalNote: [
      "Consumer POS Loan dominates volume (64.74%) via the SBA channel and FO process, whereas Cash Loan sits at the upper-right of the Risk vs. Ticket Size scatter plot (highest average ticket ~79.40K and highest observed default 3.3409%).",
      "Aggregate cross-sell shows higher observed default (3.3701% vs. 3.1141%), but cross-sell is heavily concentrated in Cash Loan (45.39% cross-sell share) and Revolving Credit (10.13%), while Consumer POS has virtually no cross-sell (0.01%). Thus, product mix confounds the aggregate cross-sell comparison.",
    ],
    evidenceObservation:
      "Products occupy distinct operational niches across ticket size, disbursement channel (SBA vs. GBA vs. DD), and cross-sell participation.",
    businessInsight:
      "Evaluating cross-sell or channel risk at the total-portfolio level blends fundamentally different product populations.",
    businessImplication:
      "Product analytics must stratify cross-sell, channel, and ticket-size metrics within each product category.",
    limitations:
      "Scatter plot shows three product aggregates; within-product variance requires product-specific drill-downs (Images 05–07).",
    recommendedFollowUp:
      "Inspect Cash Loan, Consumer POS Loan, and Revolving Credit individually and design controlled comparisons for cross-sell.",
    validationMethod:
      "Stratify cross-sell default rates by product_category before proposing any cross-sell policy change.",
  },
  {
    id: "img-05",
    number: "Image 05",
    title: "Credit Product Analysis: Cash Loan",
    dashboardPage: "02 Credit Product",
    folder: "2_Credit_Product",
    src: `${BASE_IMG}/2_Credit_Product/1796751984001_193909550758095653_4221212551081817857_56cb4bcc1c34d32bcdb2c88dec284c85.jpg`,
    filterContext: "Product Category: Cash Loan | Cross-sell Status: All | Disbursement Channel: All",
    businessQuestion: "What is distinctive about Cash Loan's contribution to the portfolio and historical risk profile?",
    kpiInterpretation: [
      "Applications: 346K (exact: 345,980; 22.66% portfolio share) | Average Ticket Size: 79.40K (exact: 79,402.50).",
      "Observed Default Rate: 3.34% (exact: 3.3409%) | Cross-sell Application Share: 45.39%.",
      "Within Cash Loan, non-cross-sell (false, 188,933 apps) has a 3.4536% observed default rate, while cross-sell (true) has a lower 3.2054% rate.",
      "Disbursement Channel: concentrated in GBA (0.35M). Process Type: FO 0.31M, BO 0.04M.",
    ],
    deepAnalyticalNote: [
      "Despite representing 22.66% of applications, Cash Loan carries more than double the average ticket size of Consumer POS Loan (79,402.50 vs. 38,323.91), making it disproportionately important to total credit exposure.",
      "Crucially, within Cash Loan itself, cross-sell applications show a LOWER observed default rate (3.2054%) than non-cross-sell applications (3.4536%) — reversing the aggregate portfolio pattern seen in Image 04.",
    ],
    evidenceObservation:
      "Cash Loan combines the highest ticket size, highest product-level default rate, and 45.39% cross-sell share, yet cross-sell Cash Loans outperformed non-cross-sell Cash Loans historically.",
    businessInsight:
      "Simpson's-paradox-style composition effects are present: aggregate cross-sell looked riskier only because Cash Loan has higher base default and high cross-sell share.",
    businessImplication:
      "Investigate Cash Loan exposure by ticket-size bands, channel/process (FO vs. BO), and applicant DPD before adjusting credit limits.",
    limitations:
      "Does not establish that higher ticket size causes default or that cross-sell is causal without controlling for applicant selection.",
    recommendedFollowUp:
      "Segment Cash Loan into ticket-size tiers and cross-tabulate against historical DPD and income.",
    validationMethod:
      "Multivariate segmentation controlling for age, income, and historical DPD within Cash Loan.",
  },
  {
    id: "img-06",
    number: "Image 06",
    title: "Credit Product Analysis: Consumer POS Loan",
    dashboardPage: "02 Credit Product",
    folder: "2_Credit_Product",
    src: `${BASE_IMG}/2_Credit_Product/1796752003267_193909550758095653_4221212551081817857_e2bc4e75320fd42de0257f5c83b6eece.jpg`,
    filterContext: "Product Category: Consumer POS Loan | Cross-sell Status: All | Disbursement Channel: All",
    businessQuestion: "How does the largest lending product contribute to portfolio scale and historical performance?",
    kpiInterpretation: [
      "Applications: 988K (exact: 988,376; 64.74% portfolio share) | Average Ticket Size: 38.32K (exact: 38,323.91).",
      "Observed Default Rate: 3.10% (exact: 3.1050%) | Cross-sell Application Share: 0.01%.",
      "Non-cross-sell represents 988,288 applications (3.1052% default rate); cross-sell is negligible (0.01%, ~88 applications, 1.1364%).",
      "Disbursement Channel: concentrated in SBA (0.99M). Process Type: almost exclusively FO (0.99M).",
    ],
    deepAnalyticalNote: [
      "Because Consumer POS Loan accounts for nearly two-thirds of all applications (64.74%), even small shifts in its observed default rate materially move the overall portfolio default rate.",
      "Its smaller ticket size (38.32K) spreads exposure across many point-of-sale transactions, making operational and merchant/channel monitoring essential.",
    ],
    evidenceObservation:
      "Consumer POS Loan is a high-volume, low-ticket, SBA-disbursed Front Office product with almost zero cross-sell.",
    businessInsight:
      "Portfolio-wide application stability depends heavily on Consumer POS Loan volume and underwriting consistency.",
    businessImplication:
      "Establish recurring product-level monitoring for Consumer POS Loan volume, ticket size, and observed default shifts.",
    limitations:
      "Cross-sell default rate (1.1364%) is based on ~0.01% of POS applications and is too small a sample for policy conclusions.",
    recommendedFollowUp:
      "Track monthly Consumer POS Loan default rates and applicant composition separately from Cash Loan.",
    validationMethod:
      "Monitor rolling monthly weighted default rates and application share in the Product Performance dashboard.",
  },
  {
    id: "img-07",
    number: "Image 07",
    title: "Credit Product Analysis: Revolving Credit",
    dashboardPage: "02 Credit Product",
    folder: "2_Credit_Product",
    src: `${BASE_IMG}/2_Credit_Product/1796752043847_193909550758095653_4221212551081817857_f4e2e0ddf202fd332d00a26caf55ad96.jpg`,
    filterContext: "Product Category: Revolving Credit | Cross-sell Status: All | Disbursement Channel: All",
    businessQuestion: "How does Revolving Credit compare with other lending products in portfolio contribution and historical risk?",
    kpiInterpretation: [
      "Applications: 192K (exact: 192,302; 12.60% portfolio share) | Average Ticket Size: 56.08K (exact: 56,081.47).",
      "Observed Default Rate: 2.99% (exact: 2.9880%) | Cross-sell Application Share: 10.13%.",
      "Within Revolving Credit, cross-sell (true) shows a substantially higher observed default rate (4.7086%) than non-cross-sell (false, 2.7941%).",
      "Disbursement Channel: SBA 0.15M and DD 0.04M. Process Type: FO 188K, BO 4K.",
    ],
    deepAnalyticalNote: [
      "Revolving Credit sits between Consumer POS and Cash Loan in ticket size (56.08K) and has the lowest aggregate observed default rate (2.9880%).",
      "However, its cross-sell segment (10.13% of Revolving Credit) exhibits a 4.7086% observed default rate — 1.9145 percentage points higher than non-cross-sell Revolving Credit (2.7941%).",
    ],
    evidenceObservation:
      "While Revolving Credit has the lowest overall observed default rate, its cross-sell sub-segment shows the highest observed default rate (4.7086%) among product cross-sell slices.",
    businessInsight:
      "The apparently lower overall default rate of Revolving Credit does not mean every sub-segment is uniformly low-risk.",
    businessImplication:
      "Product teams should investigate why cross-sell Revolving Credit differs from non-cross-sell before expanding cross-sell offers.",
    limitations:
      "Current descriptive view cannot determine whether product design, channel (SBA vs. DD), or applicant selection explains the 4.7086% rate.",
    recommendedFollowUp:
      "Compare Revolving Credit cross-sell vs. non-cross-sell across channels (SBA vs. DD), income, and historical DPD.",
    validationMethod:
      "Comparable-segment cohort analysis and controlled testing before changing Revolving Credit cross-sell targeting.",
  },
  {
    id: "img-08",
    number: "Image 08",
    title: "Applicant Segmentation: All Applicants",
    dashboardPage: "03 Applicant Segmentation",
    folder: "3_Applicant_Segmentation",
    src: `${BASE_IMG}/3_Applicant_Segmentation/1796752105392_193909550758095653_4221212551081817857_2f6d3bf9d1555870be7eb846d3ae4044.jpg`,
    filterContext: "Age Band: All | Income Band: All | Employment Tenure: All | Sex: All",
    businessQuestion: "How do applicant demographic and financial characteristics relate to observed historical credit outcomes?",
    kpiInterpretation: [
      "Total Applications: 2M (1,526,659) | Average Primary Income: 57.71K | Average Credit Amount: 49.87K | Observed Default Rate: 3.1437%.",
      "Age Band Default Rate declines monotonically with age: 20–25 (5.5824%, 0.11M), 26–35 (3.8544%, 0.38M), 36–45 (3.2296%, 0.36M), 46–55 (2.8060%, 0.27M), 56–76 (1.9244%, 0.40M).",
      "Income Band Default Rate: <= 0 / Unspecified (11.1111%, tiny volume 0.00M), 1–25K (3.0394%, 0.16M), 25K–45K (3.0920%, 0.48M), 45K–70K (3.0926%, 0.52M), 70K–100K (3.2549%, 0.24M), > 100K (3.5064%, 0.11M).",
      "Employment Tenure: Known 528,315 | Unknown 998,344 (65.39% missing tenure, NOT zero tenure).",
    ],
    deepAnalyticalNote: [
      "Age shows a 3.6580 percentage-point spread between 20–25 (5.5824%) and 56–76 (1.9244%), and the Age × Income matrix confirms this downward age gradient persists across every income bracket.",
      "Employment tenure is missing ('Unknown') for 65.39% of applications (998,344 records), which severely limits employment-stability analysis. Income is also capped at 200,000 in the source data.",
      "In 'Average Credit Amount by Income Type', HANDICAPPED shows 150K (likely small sample), while SELFEMPLOYED and RETIRED_PENSIONER average 55K and PRIVATE_SECTOR_EMPLOYEE averages 49K.",
    ],
    evidenceObservation:
      "Younger age bands show higher observed default rates across income brackets, while two-thirds of applications lack employment tenure.",
    businessInsight:
      "Multidimensional segmentation (Age × Income) is more informative than one-dimensional cuts, but missing employment data restricts deeper underwriting insights.",
    businessImplication:
      "Prioritize improving employment-tenure data capture and investigating repayment burden (credit-to-income) rather than relying on demographic proxies.",
    limitations:
      "65.39% unknown employment tenure; descriptive correlations are non-causal; age and sex must not be used as automatic adverse lending rules.",
    recommendedFollowUp:
      "Audit why employment tenure is missing in 65.39% of records and verify sample sizes for small categories like '<= 0 / Unspecified' income and 'HANDICAPPED'.",
    validationMethod:
      "Track employment-tenure completeness rate over time and test whether income-type differences hold after controlling for product mix.",
  },
  {
    id: "img-09",
    number: "Image 09",
    title: "Applicant Segmentation: Female Applicants (Sex = F)",
    dashboardPage: "03 Applicant Segmentation",
    folder: "3_Applicant_Segmentation",
    src: `${BASE_IMG}/3_Applicant_Segmentation/1796752151317_193909550758095653_4221212551081817857_eee14b65a3a100abf029c797d016a13f.jpg`,
    filterContext: "Age Band: All | Income Band: All | Employment Tenure: All | Sex: F",
    businessQuestion: "How does the applicant and observed outcome distribution look within the female applicant segment?",
    kpiInterpretation: [
      "Total Applications: 953K (~62.4% of total) | Average Primary Income: 56.72K | Average Credit Amount: 51.07K | Observed Default Rate: 2.6464%.",
      "Age distribution skews older: 56–76 is the largest age band (0.29M, 1.7258% default rate) while 20–25 is smallest (0.06M, 4.6470%).",
      "Income distribution centers in 25K–45K (0.30M, 2.5467%) and 45K–70K (0.32M, 2.6175%).",
      "Employment Tenure Unknown: ~0.65M applications.",
    ],
    deepAnalyticalNote: [
      "Within the female segment, the same age-band gradient appears (4.6470% for 20–25 down to 1.7258% for 56–76), and 56–76 applicants make up the largest single age cohort (0.29M).",
      "Observing this segment alone establishes portfolio composition; comparative conclusions require pairing with Image 10 (Male) and controlling for age and product mix.",
    ],
    evidenceObservation:
      "Female applicants represent the majority of applications (953K) with a 2.6464% observed default rate and an older age distribution.",
    businessInsight:
      "Age composition (high share of 56–76 applicants) and product/income mix must be considered when interpreting segment-level default rates.",
    businessImplication:
      "Use sex-filtered views solely for descriptive portfolio monitoring and fairness oversight, never as an underwriting rule.",
    limitations:
      "High unknown employment tenure (~0.65M) and unadjusted product-mix differences.",
    recommendedFollowUp:
      "Compare against Male segment (Image 10) across matched age bands and product categories.",
    validationMethod:
      "Fairness and composition audit controlling for age, income, product, and historical DPD.",
  },
  {
    id: "img-10",
    number: "Image 10",
    title: "Applicant Segmentation: Male Applicants (Sex = M)",
    dashboardPage: "03 Applicant Segmentation",
    folder: "3_Applicant_Segmentation",
    src: `${BASE_IMG}/3_Applicant_Segmentation/1796752208670_193909550758095653_4221212551081817857_b78c5e3cd0dfd4740bde45c344cd007c.jpg`,
    filterContext: "Age Band: All | Income Band: All | Employment Tenure: All | Sex: M",
    businessQuestion: "How does the male applicant segment compare with the female applicant segment using consistent metrics?",
    kpiInterpretation: [
      "Total Applications: 574K (~37.6% of total) | Average Primary Income: 59.35K | Average Credit Amount: 47.87K | Observed Default Rate: 3.9695%.",
      "Age distribution skews younger than Female: peak volume is 26–35 (171K, 4.5906%) and 36–45 (140K, 3.8783%), with 56–76 at 112K (2.4309%).",
      "Every age band shows higher observed default than the corresponding Female band (e.g., 20–25: 6.6468% vs. 4.6470%; 56–76: 2.4309% vs. 1.7258%).",
      "Employment Tenure Unknown: ~0.35M applications.",
    ],
    deepAnalyticalNote: [
      "Compared with Female applicants (Image 09), Male applicants have lower volume (574K vs. 953K), slightly higher average primary income (59.35K vs. 56.72K), slightly lower average credit amount (47.87K vs. 51.07K), and a higher observed historical default rate (3.9695% vs. 2.6464%).",
      "Part of the aggregate difference reflects age composition (Male applicants skew younger into 26–35, whereas Female applicants skew older into 56–76), alongside potential differences in product, occupation, and prior delinquency.",
    ],
    evidenceObservation:
      "Male applicants skew younger (peak 26–35) and show a 3.9695% observed default rate vs. 2.6464% for Female applicants.",
    businessInsight:
      "Demographic composition differences exist in the historical portfolio, reinforcing why aggregate comparisons must account for age and product mix.",
    businessImplication:
      "Monitor for descriptive portfolio understanding and responsible fairness governance; do not convert sex-based differences into automated credit restrictions.",
    limitations:
      "Descriptive comparison only; does not control for product category, channel, or historical DPD, and does not imply causation.",
    recommendedFollowUp:
      "Evaluate whether observed differences persist after controlling for age, product, income, and historical DPD.",
    validationMethod:
      "Stratified cohort comparison and fairness guardrail review.",
  },
  {
    id: "img-11",
    number: "Image 11",
    title: "Credit Risk Profile Analysis",
    dashboardPage: "04 Credit Risk Profile",
    folder: "4_Credit_Risk_Profile",
    src: `${BASE_IMG}/4_Credit_Risk_Profile/1796752284774_193909550758095653_4221212551081817857_f15c167feacbb9b89b312bd70f36c6da.jpg`,
    filterContext: "Historical DPD Tier: All | Previous App Status: All | Credit Bureau Coverage: All",
    businessQuestion:
      "Which historical credit indicators and external credit information are associated with different observed outcomes?",
    kpiInterpretation: [
      "Observed Default Rate by Historical DPD Tier: No Prior HC DPD 2.1910% (306,019 apps), 0 DPD 2.4503% (590,411 apps), 1–30 DPD 3.3156% (487,297 apps), > 30 DPD 7.4616% (142,932 apps).",
      "Absolute spread between highest (> 30 DPD) and lowest (No Prior HC DPD) tier: 5.2706 percentage points (nearly 3.4× relative rate).",
      "External Credit Bureau Coverage: 98.28% matched; 26,183 applications (1.72%) have no CB summary and no CB-A/CB-B records (95.06% concentrated in Jan–Feb 2019; 2.9752% observed default rate).",
      "CB-A Average Existing Debt by DPD Tier: 0.18M–0.22M across tiers; CB-A Average Overdue by Risk Profile: No Rejects (9m) 2.6K vs. Prior Rejects (9m) 2.7K.",
    ],
    deepAnalyticalNote: [
      "Historical Home Credit DPD is the clearest descriptive risk differentiator in the dataset: moving from 0 DPD (2.4503%) to > 30 DPD (7.4616%) adds +5.0113 percentage points in observed default.",
      "The 26,183 applications missing external bureau coverage are heavily clustered in Jan–Feb 2019 (95.06%). Dropping missing-bureau rows silently via INNER JOIN would disproportionately remove early-2019 cohorts and distort historical trends; preserving them via LEFT JOIN and explicit missingness flags avoids that bias.",
      "CB-A Existing Debt (280.23bn total across matched apps) and CB-A Overdue (3.59bn total) represent external bureau balances aggregated via MAX per case_id, not Home Credit's own loan exposure.",
    ],
    evidenceObservation:
      "Observed default rises sharply above 30 historical DPD (7.4616%), while external bureau missingness is concentrated in Jan–Feb 2019 (95.06% of unmatched apps).",
    businessInsight:
      "Historical repayment behavior is strongly associated with observed outcomes, and external bureau coverage must be monitored over time to prevent cohort bias.",
    businessImplication:
      "Prioritize historical DPD monitoring and investigate early-2019 bureau integration gaps while preserving missing-data flags.",
    limitations:
      "Historical DPD is not a forward-looking PD score; CB-A is missing for 9.20% of applications overall and dates include +/-14-day anonymization jitter.",
    recommendedFollowUp:
      "Monitor monthly bureau coverage rates and inspect why CB-A/CB-B records were absent in Jan–Feb 2019.",
    validationMethod:
      "Monthly data-completeness alerts tracking CB summary and CB-A match rates against the 98.28% baseline.",
  },
  {
    id: "img-12",
    number: "Image 12",
    title: "Portfolio Trends & Credit Exposure: All Months",
    dashboardPage: "05 Portfolio Trends",
    folder: "5_Portfolio_Trends",
    src: `${BASE_IMG}/5_Portfolio_Trends/1796752463996_193909550758095653_4221212551081817857_ca2ae3abaec36e6c2fd4e97656010e34.jpg`,
    filterContext: "Reporting Month: All | Product Category: All | Partial Month Flag (Oct 2020): All",
    businessQuestion:
      "How does portfolio performance evolve over time, and what financial exposure indicators are visible?",
    kpiInterpretation: [
      "Monthly Application Count: 2M (1,526,659) | Total Credit Amount: 76.13bn | Average Credit Amount: 49.87K | Weighted Observed Default Rate: 3.14%.",
      "Monthly Observed Default Rate trend: rose from 2.60% (2019-01) to 3.85% (2019-10), peaked at 4.56%–4.68% (early 2020), then dropped to 2.16%–2.45% (Apr–Jun 2020).",
      "Monthly Average Credit Amount: rose from 43.9K (2019-01) to 56.0K (2020-02), dipped to 45.4K (2020-04), and rebounded to 54.7K (2020-06).",
      "Debit Card Activity: 111,772 holders | Deposit Balance: 105,111 holders (6.89% of applications; preserves 10 negative deposit accounts separately).",
      "Reported CB-A Existing Debt vs. Overdue (1,385,691 matched apps): Consumer POS 182bn debt / 3bn overdue; Cash Loan 52bn / 0bn; Revolving Credit 47bn / 0bn.",
    ],
    deepAnalyticalNote: [
      "Volume and observed default rate do not move identically: default peaked in early 2020 (4.56%–4.68%) as volume was already tapering from its Dec 2019 high (126K), and both volume (8K) and default (2.21%) dropped sharply in April 2020.",
      "Deposit records cover only 6.89% of applications (105,111 holders), and CB-A debt/overdue reflects external bureau obligations rather than Home Credit loan balances.",
      "Because October 2020 contains only 5 observation days (through 2020-10-05), including it in unflagged monthly trend comparisons creates an artificial end-of-series drop.",
    ],
    evidenceObservation:
      "Portfolio volume, average ticket size, and weighted observed default rate fluctuate independently across 2019–2020, with a sharp April 2020 contraction and a 5-day partial Oct 2020 cutoff.",
    businessInsight:
      "Management requires longitudinal monitoring that separates volume, exposure, ticket size, and weighted default rates — and isolates partial periods.",
    businessImplication:
      "Adopt weighted default calculations (SUM(default_cnt)/SUM(application_cnt)) and complete-month controls for management reporting.",
    limitations:
      "Deposit coverage is only 6.89%; Oct 2020 is partial (5 days); external CB-A exposure is not Home Credit balance.",
    recommendedFollowUp:
      "Compare Image 12 against Image 13 (excluding partial month) and Image 14 (partial month only).",
    validationMethod:
      "Verify snapshot table grain (315 rows) and enforce partial_month_flag filtering in monthly executive reviews.",
  },
  {
    id: "img-13",
    number: "Image 13",
    title: "Portfolio Trends: Excluding Partial Month",
    dashboardPage: "05 Portfolio Trends",
    folder: "5_Portfolio_Trends",
    src: `${BASE_IMG}/5_Portfolio_Trends/1796752485016_193909550758095653_4221212551081817857_48e757b54841428f6956cfd20f118c91.jpg`,
    filterContext: "Reporting Month: All | Product Category: All | Partial Month Flag (Oct 2020): False",
    businessQuestion: "How does the portfolio trend look when the incomplete October 2020 observation is excluded?",
    kpiInterpretation: [
      "Complete-Month Total Credit Amount: 75.65bn (vs. 76.13bn full) | Average Credit Amount: 49.83K (vs. 49.87K) | Observed Default Rate: 3.15% (vs. 3.14%).",
      "Debit Card Holders: 111,088 (vs. 111,772) | Consumer POS CB-A Debt: 181bn (vs. 182bn), Cash Loan 52bn, Revolving Credit 46bn.",
    ],
    deepAnalyticalNote: [
      "Excluding the 5-day October 2020 period removes the artificial volume cliff at the end of the timeline without distorting portfolio averages (avg ticket changes slightly from 49.87K to 49.83K).",
      "Complete-month filtering ensures month-over-month management comparisons compare apples to apples, while still preserving valid October records in the warehouse for operational tracking.",
    ],
    evidenceObservation:
      "Excluding October 2020 removes 8,592 partial-month applications and 486.73M in credit amount, leaving clean complete-month comparisons.",
    businessInsight:
      "Complete-month reporting should be the default for management trend reviews.",
    businessImplication:
      "Standardize reporting calendars with a partial_month_flag so incomplete months never trigger false downturn alarms.",
    limitations:
      "Does not change underlying data maturity for mid-2020 cohorts.",
    recommendedFollowUp:
      "Inspect the isolated October 2020 cohort (Image 14) to verify its composition.",
    validationMethod:
      "Compare complete-month totals (75.65bn) + partial-month totals (486.73M) = full-period 76.13bn.",
  },
  {
    id: "img-14",
    number: "Image 14",
    title: "Portfolio Trends: Partial Month Only (Oct 2020)",
    dashboardPage: "05 Portfolio Trends",
    folder: "5_Portfolio_Trends",
    src: `${BASE_IMG}/5_Portfolio_Trends/1796752528633_193909550758095653_4221212551081817857_c8d78a11e8b81214f243ea7e3ee76893.jpg`,
    filterContext: "Reporting Month: All | Product Category: All | Partial Month Flag (Oct 2020): True",
    businessQuestion: "What happens when the incomplete October 2020 period is isolated?",
    kpiInterpretation: [
      "Applications: 8,592 (5 days through 2020-10-05) | Total Credit Amount: 486.73M | Average Credit Amount: 56.65K | Observed Default Rate: 2.20%.",
      "Debit Card Holders: 684 (Cash Loan 286, Consumer POS 341, Revolving Credit 57).",
      "CB-A Debt: Consumer POS 1.18bn (0.01bn overdue), Cash Loan 0.36bn, Revolving Credit 0.29bn. Deposit Balance: Consumer POS 7.4M, Cash Loan 1.3M, Revolving Credit 0.9M.",
    ],
    deepAnalyticalNote: [
      "Isolating October 2020 confirms why it cannot be compared to full months: 8,592 applications over 5 days is a ~1.7K/day pace, not a full-month collapse.",
      "Its 2.20% observed default rate and higher average ticket size (56.65K) reflect a tiny 5-day cohort sample and must not be extrapolated as a structural risk improvement.",
    ],
    evidenceObservation:
      "October 2020 contains 8,592 applications (486.73M credit amount) over a 5-day window with a 2.20% observed default rate.",
    businessInsight:
      "Separating partial-month data prevents misinterpreting cutoff artifacts as business trends.",
    businessImplication:
      "Enforce reporting-period completeness controls in all automated BI views.",
    limitations:
      "5-day observation window only; small sample size.",
    recommendedFollowUp:
      "Retain partial-month flag in dim_date and exclude True rows from standard MoM trend KPIs.",
    validationMethod:
      "Automated check verifying max(decision_date) vs. calendar month-end before publishing monthly snapshots.",
  },
]

export const crossDashboardSyntheses: CrossDashboardSynthesis[] = [
  {
    id: "S1",
    title: "Product Concentration vs. Credit Exposure",
    evidenceRefs: "Images 01, 04, 05–07",
    findings: [
      "Consumer POS Loan dominates application volume at 64.74% (988,376 applications), anchoring the portfolio's overall 3.1437% default rate.",
      "Cash Loan represents 22.66% of applications (345,980) yet carries the highest average ticket size (79,402.50 vs. 38,323.91 for Consumer POS) and the highest observed default rate (3.3409%).",
      "Revolving Credit represents 12.60% of applications (192,302) with a 56,081.47 average ticket and 2.9880% observed default rate.",
    ],
    conclusion:
      "Application volume and credit exposure are concentrated in different products. Management must monitor volume, exposure, ticket size, and observed default separately by product rather than relying on a single portfolio KPI.",
  },
  {
    id: "S2",
    title: "Cross-sell Performance & Product Composition Effects",
    evidenceRefs: "Images 04, 05–07",
    findings: [
      "At the aggregate portfolio level, cross-sell (11.57% share, 176,610 apps) shows a higher observed default rate (3.3701%) than non-cross-sell (3.1141%).",
      "Product drill-downs reveal opposing patterns: within Cash Loan (45.39% cross-sell), cross-sell default is lower (3.2054% vs. 3.4536%), whereas within Revolving Credit (10.13% cross-sell), cross-sell default is notably higher (4.7086% vs. 2.7941%). Consumer POS has almost no cross-sell (0.01%).",
    ],
    conclusion:
      "Aggregate cross-sell risk is confounded by product mix. This is a clear signal for product-stratified segmentation and controlled testing — not proof that cross-selling causes default.",
  },
  {
    id: "S3",
    title: "Applicant Composition, Missingness & Outcome Patterns",
    evidenceRefs: "Images 08, 09–10",
    findings: [
      "Observed default declines monotonically across age bands from 5.5824% (20–25) to 1.9244% (56–76), a pattern that holds across income bands in the Age × Income matrix.",
      "Male applicants (3.9695% observed default, 574K apps) skew younger into 26–35, while Female applicants (2.6464% observed default, 953K apps) skew older into 56–76.",
      "Employment tenure is 'Unknown' for 65.39% of all applications (998,344 rows), and income is capped at 200,000 in the source data.",
    ],
    conclusion:
      "Multidimensional segmentation is essential, but heavy missingness in employment tenure limits causal or underwriting conclusions. Demographic attributes must be used only for descriptive monitoring and fairness oversight.",
  },
  {
    id: "S4",
    title: "Historical Delinquency & External Bureau Visibility",
    evidenceRefs: "Images 11, 12",
    findings: [
      "Observed default escalates across historical Home Credit DPD tiers: 2.1910% (No Prior HC DPD) → 2.4503% (0 DPD) → 3.3156% (1–30 DPD) → 7.4616% (> 30 DPD), a 5.2706 pp spread.",
      "External credit bureau summary coverage is 98.28%, leaving 26,183 unmatched applications — 95.06% of which are concentrated in January–February 2019 (2.9752% default rate).",
    ],
    conclusion:
      "Historical DPD is a key descriptive monitoring indicator, while early-2019 bureau gaps demonstrate why missing-data flags and LEFT JOIN preservation are mandatory to avoid historical bias.",
  },
  {
    id: "S5",
    title: "Portfolio Evolution & Reporting-Period Integrity",
    evidenceRefs: "Images 02–03, 12–14",
    findings: [
      "2019 is a complete 12-month cohort (1,070,762 apps, 3.0864% default, 48,074.94 avg ticket), whereas 2020 ends on October 5 (455,897 apps, 3.2784% default, 54,086.57 avg ticket) and includes a sharp April 2020 volume trough (8K).",
      "Isolating October 2020 (Image 14) shows 8,592 applications over 5 days (2.20% default); excluding it (Image 13) yields clean complete-month comparisons (75.65bn exposure, 3.15% default).",
    ],
    conclusion:
      "Monthly comparisons require consistent observation windows, explicit partial-month flags, and weighted default calculations (SUM(defaults)/SUM(applications)).",
  },
  {
    id: "S6",
    title: "Data Coverage as a Core Business Intelligence KPI",
    evidenceRefs: "Images 08, 11, 12",
    findings: [
      "Three distinct data-coverage gaps affect interpretation: 65.39% unknown employment tenure, 9.20% missing CB-A records (plus 1.72% total missing bureau summary concentrated in Jan–Feb 2019), and 93.11% missing deposit records (only 6.89% coverage).",
    ],
    conclusion:
      "Data availability is itself a business intelligence governance metric and must be surfaced alongside portfolio KPIs.",
  },
]

export const businessDiagnosis = {
  dimensions: [
    {
      title: "8.1 Portfolio Structure",
      summary:
        "The 1,526,659-application portfolio (76.13bn total credit) is volume-concentrated in Consumer POS Loan (64.74%), while Cash Loan (22.66% of apps) carries more than double the average ticket size (79,402.50) and drives disproportionate credit exposure.",
    },
    {
      title: "8.2 Product Performance",
      summary:
        "Observed historical default ranges from 2.9880% (Revolving Credit) to 3.1050% (Consumer POS) and 3.3409% (Cash Loan). Cross-sell performs better inside Cash Loan (3.2054% vs. 3.4536%) but substantially worse inside Revolving Credit (4.7086% vs. 2.7941%).",
    },
    {
      title: "8.3 Applicant & Risk Profile",
      summary:
        "Historical Home Credit DPD strongly differentiates outcomes (2.1910% with no prior DPD vs. 7.4616% for > 30 DPD), and younger cohorts (20–25 at 5.5824%) show higher observed default than older cohorts (56–76 at 1.9244%). However, 65.39% unknown employment tenure limits deeper stability profiling.",
    },
    {
      title: "8.4 Portfolio Monitoring",
      summary:
        "Monthly volume, average ticket size, and weighted observed default moved asynchronously across 2019–2020 (including a Feb 2020 default peak and Apr 2020 volume trough). Partial-month controls are essential because Oct 2020 covers only 5 days.",
    },
    {
      title: "8.5 Data & Decision Limitations",
      summary:
        "No persistent customer ID exists (application grain only); 3.1437% is historical observed default rather than predicted PD; no causal model or production ML scoring exists; and bureau/tenure/deposit coverage gaps require explicit caveats.",
    },
  ],
  summaryVerdict: {
    working:
      "A reconciled 4-layer DuckDB warehouse and 5-page Power BI model deliver consistent, fan-out-free visibility across 1.53M applications, products, historical DPD, and reporting periods.",
    requiresAttention:
      "Product-level monitoring of Cash Loan exposure, Revolving Credit cross-sell behavior, early-2019 credit bureau gaps, employment tenure missingness (65.39%), and partial-month reporting controls.",
    notYetKnown:
      "Customer-level repeat borrowing/LTV (no customer ID), causal drivers of cross-sell or ticket-size default differences, and forward-looking Probability of Default.",
    investigateNext:
      "Ticket-size and channel segmentation within Cash Loan, product-stratified cross-sell cohorts, and the root cause of employment-tenure and early-2019 bureau missingness.",
  },
}

export const strategicRecommendations: StrategicRecommendation[] = [
  {
    id: "REC-1",
    title: "Product-Level Portfolio Monitoring",
    priority: "High",
    priorityReason: "Improves recurring executive and product visibility across volume and exposure.",
    supportingEvidence: [
      "Consumer POS Loan accounts for 64.74% of application volume.",
      "Cash Loan carries the highest average credit amount (79,402.50) and highest observed default rate (3.3409%).",
    ],
    businessProblem:
      "Aggregate portfolio metrics mask diverging product dynamics between high-volume POS loans and high-ticket Cash Loans.",
    proposedActions: [
      "Monitor volume, credit exposure, average ticket size, and observed historical default separately by product.",
      "Establish investigation thresholds for product mix shifts and product-level default spikes.",
      "Introduce recurring monthly product performance reviews.",
    ],
    targetStakeholders: ["Product Manager", "Portfolio Manager", "Credit Risk Analyst"],
    expectedValue: "Earlier detection of product mix shifts and localized risk changes.",
    kpis: ["Application share by product", "Exposure share by product", "Average ticket size", "Observed historical default rate", "Default count by product"],
    validationMethod: "Track timeliness of detecting mix/default shifts across monthly review cycles against historical baseline.",
    risksAndLimitations: "Descriptive monitoring highlights where to investigate; it does not diagnose root causes automatically.",
  },
  {
    id: "REC-2",
    title: "Cash Loan Exposure and Risk Investigation",
    priority: "High",
    priorityReason: "Targets the highest average ticket size (79,402.50) and highest observed default rate (3.3409%).",
    supportingEvidence: [
      "345,980 applications (22.66% share), average credit 79,402.50, observed default 3.3409%.",
      "Concentrated in GBA channel (0.35M) with 45.39% cross-sell share.",
    ],
    businessProblem:
      "Cash Loan's combination of larger ticket size and higher observed default creates disproportionate exposure sensitivity.",
    proposedActions: [
      "Segment Cash Loan applications by ticket-size bands.",
      "Compare outcomes across applicant income brackets and historical DPD tiers.",
      "Investigate channel (GBA) and process-type (FO vs. BO) differences after controlling for observable traits.",
    ],
    targetStakeholders: ["Credit Risk Analyst", "Product Manager", "Portfolio Manager"],
    expectedValue: "Identifies whether higher observed default is concentrated in specific ticket bands or risk tiers before any policy change.",
    kpis: ["Observed default rate by ticket-size band", "Average credit amount by risk segment", "Exposure share by ticket-size band", "Application volume by channel"],
    validationMethod: "Multivariate cohort comparison controlling for income, age, and historical DPD; do not reduce credit limits based solely on descriptive averages.",
    risksAndLimitations: "Higher ticket size is not proven to cause default; premature limit cuts could reduce healthy volume.",
  },
  {
    id: "REC-3",
    title: "Cross-sell Performance Investigation",
    priority: "Medium",
    priorityReason: "Requires product-level segmentation before any product or targeting intervention.",
    supportingEvidence: [
      "Aggregate cross-sell share is 11.57% with 3.3701% observed default vs. 3.1141% non-cross-sell.",
      "Within Cash Loan cross-sell is lower (3.2054% vs. 3.4536%), while within Revolving Credit it is higher (4.7086% vs. 2.7941%).",
    ],
    businessProblem:
      "Aggregate cross-sell metrics are confounded by product mix and cannot guide cross-sell targeting safely.",
    proposedActions: [
      "Break down cross-sell outcomes strictly by product category and channel.",
      "Compare applicant composition, ticket size, and historical DPD between cross-sell and non-cross-sell cohorts.",
      "Design a controlled experiment if a targeted cross-sell intervention is proposed.",
    ],
    targetStakeholders: ["Product Manager", "Product Analytics", "Credit Risk Analyst"],
    expectedValue: "Prevents flawed portfolio-wide cross-sell decisions and isolates Revolving Credit cross-sell risk.",
    kpis: ["Cross-sell share", "Incremental conversion", "Incremental credit exposure", "Observed historical default by comparable segment"],
    validationMethod: "Matched-segment comparison or controlled A/B experiment with risk guardrails.",
    risksAndLimitations: "No customer ID limits longitudinal repeat-borrower tracking; financial margin data is not in the dataset.",
  },
  {
    id: "REC-4",
    title: "Improve Applicant Data Coverage",
    priority: "Medium",
    priorityReason: "Addresses 65.39% unknown employment tenure to improve future analytical reliability.",
    supportingEvidence: [
      "Employment tenure is Unknown for 998,344 of 1,526,659 applications (65.39%).",
      "Income is capped at 200,000 and '<= 0 / Unspecified' income shows anomalous 11.1111% default on tiny volume.",
    ],
    businessProblem:
      "Missing employment tenure weakens applicant stability analysis and risks misinterpretation if treated as zero.",
    proposedActions: [
      "Monitor completeness rates for employment tenure and income continuously.",
      "Keep 'Unknown' explicitly separated from zero tenure in all semantic models.",
      "Investigate missingness patterns by period, product, and channel; improve capture where justified.",
    ],
    targetStakeholders: ["Data Product Owner", "Product Analytics", "Data Engineering", "Risk Analytics"],
    expectedValue: "Stronger feature reliability for future segmentation and predictive modeling.",
    kpis: ["Employment tenure completeness %", "Income completeness %", "Unknown-value share", "Segment application volume"],
    validationMethod: "Track completeness rate before/after intake form or upstream pipeline changes.",
    risksAndLimitations: "Demographic attributes (age, sex) must never be used as automatic adverse lending criteria.",
  },
  {
    id: "REC-5",
    title: "Historical Risk and Credit Bureau Monitoring",
    priority: "High",
    priorityReason: "Addresses verified early-2019 bureau gaps and tracks the strongest historical risk signal (DPD).",
    supportingEvidence: [
      "Observed default rises from 2.1910% (No Prior HC DPD) to 7.4616% (> 30 DPD).",
      "Credit bureau coverage is 98.28%, with 26,183 unmatched applications (95.06% in Jan–Feb 2019).",
    ],
    businessProblem:
      "Unmonitored bureau coverage drops can silently bias historical risk trends and downstream models.",
    proposedActions: [
      "Monitor historical DPD tier distribution across monthly cohorts.",
      "Monitor credit bureau summary and CB-A/CB-B availability by month.",
      "Investigate early-2019 missing-record root causes and configure data-quality alerts while preserving missingness flags.",
    ],
    targetStakeholders: ["Credit Risk Analytics", "Data Engineering", "Data Governance", "Portfolio Management"],
    expectedValue: "Prevents silent cohort bias and improves external data reliability.",
    kpis: ["Credit bureau coverage %", "Missing record share by month", "DPD tier distribution", "Observed historical default by DPD tier"],
    validationMethod: "Automated monthly coverage threshold checks against the 98.28% baseline.",
    risksAndLimitations: "Historical DPD is descriptive only; missing CB-A records (9.20%) must not be imputed as zero debt.",
  },
  {
    id: "REC-6",
    title: "Standardize Portfolio Reporting & Period Controls",
    priority: "High",
    priorityReason: "Prevents misleading monthly comparisons caused by partial-period cutoffs and unweighted averaging.",
    supportingEvidence: [
      "October 2020 contains only 5 observation days (8,592 apps vs. 62K–126K in full months).",
      "Dashboard proves the value of Partial Month Flag (All vs. False vs. True).",
    ],
    businessProblem:
      "Unflagged partial months and unweighted averages of monthly default rates distort executive trend interpretation.",
    proposedActions: [
      "Establish a formal reporting calendar with automated partial-month flags.",
      "Default management comparisons to complete months while retaining partial-month data for operational checks.",
      "Mandate weighted observed default calculation (SUM(defaults) / SUM(applications)) instead of averaging monthly percentages.",
    ],
    targetStakeholders: ["Business Intelligence", "Portfolio Analytics", "Management Reporting"],
    expectedValue: "Consistent, audit-ready monthly trend reporting across stakeholders.",
    kpis: ["Monthly application count", "Monthly exposure", "Monthly average ticket size", "Weighted observed historical default rate", "Reporting-period completeness"],
    validationMethod: "Reconcile snapshot totals against application-grain totals on every refresh.",
    risksAndLimitations: "Requires discipline across ad-hoc Power BI and SQL queries to enforce complete-month defaults.",
  },
]

export const targetBiArchitecture = [
  {
    biLayer: "Data Sources",
    responsibility: "Application, product, applicant, credit history, and financial behavior records",
    existingImplementation: "15 selected Home Credit Parquet sources (~859.7 MB, 10 logical entities) [Implemented]",
  },
  {
    biLayer: "Data Transformation",
    responsibility: "Standardization, sentinel normalization, type casting, grain aggregation",
    existingImplementation: "DuckDB RAW (15 views) & STAGING (10 views) [Implemented]",
  },
  {
    biLayer: "Analytical Warehouse",
    responsibility: "Validated relational storage with key integrity and reconciliation",
    existingImplementation: "DuckDB CORE (10 materialized tables) [Implemented]",
  },
  {
    biLayer: "Business Data Marts",
    responsibility: "Reusable star-schema facts and dimensions without join fan-out",
    existingImplementation: "DuckDB MART (4 dims, 2 facts, 5 audit views) + CSV exports [Implemented]",
  },
  {
    biLayer: "BI Semantic Layer",
    responsibility: "Centralized KPI formulas, relationships, and partial-month filters",
    existingImplementation: "Power BI Desktop semantic model [Implemented]",
  },
  {
    biLayer: "Role-Based Dashboards",
    responsibility: "Portfolio, product, applicant, risk, and trend intelligence views",
    existingImplementation: "5 completed Power BI dashboard pages (14 documented states) [Implemented]",
  },
  {
    biLayer: "Decision Support & Operating Model",
    responsibility: "Recurring KPI governance, alerts, business reviews, and experiment tracking",
    existingImplementation: "Proposed target-state operating framework [Proposed Future State]",
  },
]

export const kpiGovernanceDictionary = [
  {
    kpi: "Application Volume",
    definition: "Count of distinct application IDs (case_id) — not unique customers.",
    formula: "COUNT(DISTINCT case_id)",
    grain: "Application (fact_application)",
    caveat: "Do not interpret as unique borrowers.",
  },
  {
    kpi: "Observed Historical Default Rate",
    definition: "Weighted share of eligible applications with observed historical default.",
    formula: "SUM(default_cnt) / SUM(application_cnt)",
    grain: "Application / Snapshot",
    caveat: "Never average subgroup percentages; not a predicted PD.",
  },
  {
    kpi: "Average Credit Amount",
    definition: "Mean credit exposure per application.",
    formula: "SUM(credit_amount) / COUNT(case_id)",
    grain: "Application / Snapshot",
    caveat: "Sensitivity to Cash Loan mix shifts.",
  },
  {
    kpi: "Product Application & Exposure Share",
    definition: "Product share of total applications vs. share of total credit amount.",
    formula: "Product Metric / Portfolio Total",
    grain: "Product × Portfolio",
    caveat: "Monitor both together; volume share != exposure share.",
  },
  {
    kpi: "Credit Bureau Coverage",
    definition: "Share of applications with matched external credit bureau summary.",
    formula: "SUM(has_cb_summary) / COUNT(case_id)",
    grain: "Application",
    caveat: "Missingness concentrated in Jan–Feb 2019 (95.06% of unmatched).",
  },
  {
    kpi: "Employment Tenure Completeness",
    definition: "Share of applications with known (non-Unknown) employment tenure.",
    formula: "SUM(known_tenure_flag) / COUNT(case_id)",
    grain: "Application",
    caveat: "Currently ~34.61% known / 65.39% Unknown; never treat Unknown as 0.",
  },
]

export const biOperatingModelSteps = [
  {
    step: "01",
    title: "Data Refresh & Quality Validation",
    items: [
      "Validate source file availability and row-count reconciliation across RAW → STAGING → CORE → MART.",
      "Verify zero duplicate primary keys, zero orphan foreign keys, and zero join fan-out.",
      "Monitor missing-data rates (CB summary, CB-A, employment tenure) and flag partial reporting months.",
    ],
  },
  {
    step: "02",
    title: "KPI & Portfolio Monitoring",
    items: [
      "Review Executive Portfolio, Product Performance, and Portfolio Trends dashboards using complete-month defaults.",
      "Track volume share vs. exposure share, average ticket size, and weighted observed default rates.",
      "Flag material shifts in product mix or historical DPD distribution.",
    ],
  },
  {
    step: "03",
    title: "Analytical Investigation",
    items: [
      "Drill down into specific products (e.g., Cash Loan), channels, cross-sell slices, and Age × Income matrices.",
      "Compare comparable periods (e.g., matching observation months) and check composition effects.",
      "Document analytical caveats and missing-data limitations.",
    ],
  },
  {
    step: "04",
    title: "Business Review",
    items: [
      "Present evidence to Product, Portfolio, and Credit Risk stakeholders.",
      "Agree on investigation priorities and assign accountable owners.",
      "Record decisions and required validation guardrails.",
    ],
  },
  {
    step: "05",
    title: "Measurement & Iteration",
    items: [
      "Monitor agreed KPIs against pre-intervention baselines.",
      "Evaluate controlled product experiments or data-quality fixes.",
      "Revisit hypotheses in the Hypothesis Register when new evidence arrives.",
    ],
  },
]

export const implementationRoadmap = [
  {
    workstream: "Workstream 1 — Portfolio Intelligence",
    horizon: "Short Term",
    status: "Foundation Proposed",
    activities: [
      "Standardize portfolio KPIs and publish the centralized KPI dictionary.",
      "Establish recurring product-level monitoring for volume, exposure, ticket size, and weighted default.",
      "Enforce complete-month vs. partial-month reporting controls.",
    ],
    deliverables: ["Portfolio KPI Dictionary", "Product Monitoring Cadence", "Monthly Portfolio Review Template"],
  },
  {
    workstream: "Workstream 2 — Risk & Data Quality Monitoring",
    horizon: "Short to Medium Term",
    status: "Foundation Proposed",
    activities: [
      "Monitor historical DPD tier distribution and monthly credit bureau coverage.",
      "Investigate early-2019 bureau gaps and 65.39% unknown employment tenure.",
      "Define automated data-quality alert thresholds and preserve missingness flags.",
    ],
    deliverables: ["Historical Risk Monitoring Framework", "Credit Bureau Coverage Report", "Data-Quality Alert Specification"],
  },
  {
    workstream: "Workstream 3 — Product & Cross-sell Investigation",
    horizon: "Medium Term",
    status: "Investigation Proposed",
    activities: [
      "Segment Cash Loan by ticket-size bands, channel, and historical DPD.",
      "Analyze cross-sell applicant composition within Cash Loan and Revolving Credit.",
      "Design a controlled experiment before changing cross-sell targeting.",
    ],
    deliverables: ["Cash Loan Deep-Dive Analysis", "Cross-sell Hypothesis Report", "Controlled Experiment Design"],
  },
  {
    workstream: "Workstream 4 — Advanced Analytics (Future Scope)",
    horizon: "Long Term",
    status: "Future Scope Only",
    activities: [
      "Establish strict out-of-time validation splits.",
      "Evaluate LightGBM / XGBoost as future candidate models using PR-AUC and probability calibration.",
      "Apply SHAP for explainability and validate model stability under data/governance readiness.",
    ],
    deliverables: ["Model Evaluation Report (Future Scope)", "Calibration & Stability Analysis", "Model Governance Proposal"],
  },
]

export const measurementFramework = [
  {
    initiative: "Product-Level Portfolio Monitoring",
    baseline: "Current product shares (POS 64.74%, Cash 22.66%, Revolving 12.60%), avg ticket sizes, and observed default rates.",
    intervention: "Recurring monthly product-level monitoring with mix and threshold reviews.",
    comparisonMethod: "Month-over-month complete-month tracking and product variance decomposition.",
    successKpi: "Timely identification of material product mix or default-rate shifts (targets to be agreed after baseline).",
    monitoringPeriod: "Monthly review cycles (period agreed by Product & Portfolio stakeholders).",
    unintendedConsequences: "Over-reacting to single-month noise without checking sample size or cohort composition.",
  },
  {
    initiative: "Cash Loan & Cross-sell Investigation",
    baseline: "Cash Loan 3.3409% default (79.40K ticket); Cross-sell 3.3701% vs. Non-cross-sell 3.1141% (Revolving cross-sell 4.7086%).",
    intervention: "Ticket-band segmentation and controlled A/B experiment (if targeting change is proposed).",
    comparisonMethod: "Comparable-segment analysis controlling for DPD/income, or randomized control vs. treatment cohorts.",
    successKpi: "Incremental product adoption with risk and exposure guardrails (targets agreed post-baseline).",
    monitoringPeriod: "Defined experiment window + outcome maturation period agreed by Risk & Product.",
    unintendedConsequences: "Restricting healthy Cash Loan volume or misattributing mix effects to cross-sell mechanics.",
  },
  {
    initiative: "Credit Bureau & Tenure Coverage Monitoring",
    baseline: "98.28% CB summary coverage (26,183 unmatched, 95.06% in Jan–Feb 2019); 34.61% known employment tenure.",
    intervention: "Automated monthly coverage tracking by source, product, and period.",
    comparisonMethod: "Pre/post completeness trend comparison against 98.28% CB and 34.61% tenure baselines.",
    successKpi: "Earlier detection of unexpected bureau drops and improved tenure capture.",
    monitoringPeriod: "Every warehouse refresh and monthly governance review.",
    unintendedConsequences: "Using incomplete attributes or demographic proxies in automated decisions before coverage is verified.",
  },
  {
    initiative: "Partial-Period Reporting Controls",
    baseline: "Oct 2020 partial period (5 days, 8,592 apps, 2.20% default) vs. complete-month total (75.65bn).",
    intervention: "Default complete-month filter (partial_month_flag = False) on trend reports + weighted default formula.",
    comparisonMethod: "Reconciliation of complete-month + partial-month snapshots against fact_application totals.",
    successKpi: "Zero misinterpretation of cutoff artifacts in management reviews.",
    monitoringPeriod: "Every monthly close and dashboard refresh.",
    unintendedConsequences: "Delayed visibility into current-month operational pace if partial-month operational view is hidden completely.",
  },
]
