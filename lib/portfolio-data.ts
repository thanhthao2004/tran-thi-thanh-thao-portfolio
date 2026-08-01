export const personalInfo = {
  name: "Tran Thi Thanh Thao",
  title: "Technical Business Analyst · Data Engineer · Data Analyst",
  tagline: "Open to new opportunities as a Technical Business Analyst — I translate complex requirements into solutions that teams can actually deliver.",
  email: "thaotran.analyst@gmail.com",
  phone: "+84 812 794 270",
  linkedin: "https://www.linkedin.com/in/tran-thi-thanh-thao-98b4812a8/",
  github: "https://github.com/thanhthao2004",
  location: "Ho Chi Minh City, Vietnam",
}

export const about = {
  headline: "Available now — I'm a Technical Business Analyst who turns ambiguous requirements into specifications engineering teams can actually build.",
  story: [
    {
      icon: "graduation",
      title: "Proven BA experience at TMA Solutions",
      text: "Authored BRDs, SRS and BPMN models for enterprise AI automation and a healthcare SaaS platform serving the EU market. Zero critical requirement misses in the first release — delivered within a cross-functional Agile team.",
    },
    {
      icon: "code",
      title: "Where business meets technology",
      text: "From requirements elicitation and BPMN process modelling to acceptance criteria and Role-Based Access Control — I connect the dots between what stakeholders need and what systems can deliver.",
    },
    {
      icon: "people",
      title: "Educator & community builder",
      text: "Data Analytics Mentor at MindX — designed practical curricula training 30+ learners in SQL, Python and Power BI, achieving a 100% project completion rate through structured feedback.",
    },
  ],
  highlights: [
    { label: "GPA", value: "3.2/4.0 (very good)", detail: "(overall)" },
    { label: "Certifications", value: "8+", detail: "Google, IBM, AWS, Coursera Network" },
    { label: "Learners Mentored", value: "30+", detail: "At MindX center" },
    { label: "English", value: "Fluent", detail: "Professional working proficiency" },
  ],
  focus: [
    "Business Analysis & Requirements",
    "AI Automation & SaaS",
    "BPMN & Process Modelling",
    "Data Engineering & ETL",
    "BI Dashboards & Reporting",
  ],
}

export const education = {
  university: "Industrial University of Ho Chi Minh City",
  universityShort: "IUH",
  degree: "Bachelor of Information Systems",
  gpa: "3.2/4.0 (very good)",
  gpaNote: "overall",
  expectedGraduation: "December 2026",
  coursework: [
    "Requirements Engineering",
    "Systems Analysis & Design",
    "Enterprise Resource Planning (ERP)",
    "Project Management",
  ],
}

export const experience = [
  {
    company: "TMA Solutions",
    role: "Technical Business Analyst",
    type: "Full-time",
    duration: "June 2026 – Present",
    responsibilities: [
      "Led requirements analysis for an enterprise AI automation platform — evaluated AI frameworks against functional criteria and translated technical constraints into prioritised Non-Functional Requirements (NFRs), directly supporting leadership's strategic decision-making.",
      "Authored BRDs, SRS documents and BPMN process models for two major product modules, eliminating requirement ambiguity and achieving zero critical requirement misses in the first release.",
      "Drove business analysis for a healthcare multi-tenant SaaS platform serving the EU market — mapped current-state and future-state workflows for migrating a clinical assessment tool into a scalable SaaS architecture.",
      "Defined user flows, business rules, acceptance criteria and Role-Based Access Control (RBAC) specifications for questionnaire engines and AI-assisted document generation features.",
      "Established requirement traceability matrices and coordinated UI specifications, ensuring full alignment with GDPR and healthcare EMR interoperability standards.",
      "Collaborated with product owners and engineers in Agile sprints to clarify requirements, refine user stories and maintain backlog alignment.",
      "Produced comprehensive user guides, FAQs and process documentation to support end-user training and post-implementation operations."
    ],
  },
  {
    company: "MindX Technology Center",
    role: "Data Analytics Mentor",
    type: "Part-time",
    duration: "Sep 2025 – Present",
    responsibilities: [
      "Designed and delivered practical analytics curricula — training 30+ learners to solve real business problems using SQL, Python and Power BI.",
      "Developed project-based business case studies, guiding learners end-to-end: from requirement analysis and data modelling through dashboard development to business presentation.",
      "Achieved a 100% project completion rate through structured feedback loops, personalised coaching and progress tracking."
    ],
  }
]

export const featuredProject = {
  title: "Lakehouse Integrator: Event-Driven CDC Orchestration Plane (scope: 2 members)",
  subtitle: "Engineering Thesis | Real-Time Data Infrastructure",
  description:
    "Multi-tenant orchestration layer engineered to automate Change Data Capture (CDC) from heterogeneous RDBMS sources into an Apache Iceberg lakehouse. The platform serves as a high-performance control plane, transforming database transaction logs into actionable analytical datasets via SeaTunnel (Zeta) and the Nessie catalog.",
  role: "Data Architect & Lead Platform Engineer",
  duration: "Dec 2025 — May 2026",
  impact: "Streamlines real-time data ingestion for multi-tenant environments with automated schema discovery and resilient job orchestration.",
  privateNote: "This project is a collaborative thesis and the GitHub repository is kept private during the submission period.",
  githubUrl: "https://github.com/thanhthao2004",
  architectureZones: [
    {
      name: "Orchestration Plane",
      purpose: "Metadata & Lifecycle Management",
      engine: "Spring Boot",
      description: "Centralized orchestrator managing JDBC metadata discovery, asynchronous job scheduling and live execution monitoring.",
    },
    {
      name: "Data Ingestion Engine",
      purpose: "CDC & Stream Processing",
      engine: "SeaTunnel (Zeta)",
      description: "Distributed execution engine that dynamically compiles job manifests to synchronize SQL Server transaction logs with Iceberg tables.",
    }
  ],
  capabilities: [
    {
      title: "Reactive Pipeline Orchestration",
      description:
        "Leverages an asynchronous event-driven model to dispatch SeaTunnel jobs post-commit, ensuring high system availability and real-time status updates via WebSockets.",
    },
    {
      title: "Self-Service Metadata Discovery",
      description:
        "Automated JDBC-based crawler that introspects MySQL, PostgreSQL and SQL Server schemas to build a dynamic inventory of business entities for rapid integration.",
    },
    {
      title: "Enterprise-Grade Tenancy",
      description:
        "Strict resource isolation via thread-local TenantContexts and high-security credential management, featuring explicit memory purging of sensitive JDBC secrets.",
    }
  ],
  highlights: [
    "COLABORATIVE WITH TEAM (SCOPE: 2 MEMBERS)",
    "Engineered a resilient SQL Server CDC source to facilitate near-instantaneous data synchronization with Iceberg",
    "Designed a high-throughput metadata discovery engine to automate the cataloging of heterogeneous RDBMS schemas",
    "Architected an event-driven control plane using Spring transaction listeners for robust, non-blocking job dispatching",
    "Implemented a zero-leak security model to manage multi-tenant database credentials with cryptographic integrity",
  ],
  technologies: [
    "SeaTunnel (Zeta)",
    "Apache Iceberg",
    "Project Nessie",
    "Spring Boot",
    "SQL Server CDC",
    "PostgreSQL and MySQL",
    "WebSockets (STOMP)",
    "Java JDBC",
    "Docker",
  ],
}

// Career role types
export type CareerRole = "Business Analyst" | "Data Engineer" | "Data Analyst"

export const projects = [
  {
    id: 1,
    title: "Customer Analytics Lakehouse Pipeline (self research)",
    description:
      "Lakehouse pipeline for customer analytics — ingesting, transforming and surfacing insights across the full data lifecycle. Currently in active development.",
    category: "Data Engineering",
    roles: ["Data Engineer", "Data Analyst"] as CareerRole[],
    role: "Data Engineer / Data Analyst",
    year: "2025",
    status: "in-progress" as const,
    githubUrl: "https://github.com/thanhthao2004/Customer-Analytics-Lakehouse-Pipeline",
    technologies: ["Python", "Apache Spark", "PostgreSQL", "MinIO", "Docker"],
    achievements: [
      "Lakehouse architecture for customer data",
      "Automated ingestion and transformation layers",
      "BI-ready data model for analytics consumers",
      "Active development — implementation in progress",
    ],
  },
  {
    id: 2,
    title: "Automated Data Warehouse & Analytics (VnExpress) (scope: 4 members)",
    description:
      "Engineered an automated ETL pipeline using Docker, Selenium and PySpark to ingest and process 1,000+ daily search records into PostgreSQL with Power BI dashboards.",
    category: "Data Engineering",
    roles: ["Data Engineer"] as CareerRole[],
    role: "Data Engineer / Analyst",
    year: "2024",
    status: "completed" as const,
    githubUrl: "https://github.com/thanhthao2004/Data_Engineer_VnExpress",
    technologies: ["Docker", "Selenium", "PySpark", "PostgreSQL", "Power BI"],
    achievements: [
      "Automated ETL pipeline processing 1,000+ daily records",
      "Power BI executive dashboard for search trend visualization",
      "Identified 'Pediatrics' as primary traffic driver",
      "Data-backed recommendation to increase specialized health content by 20%",
    ],
  },
  {
    id: 3,
    title: "Agentic AI — RAG System with Multiple Agent Strategies (self research)",
    description:
      "Implemented three Agentic AI architectures: Single-Agent RAG, Corrective Agent RAG and Adaptive Agent RAG — comparing retrieval accuracy and response quality across strategies.",
    category: "Data Engineering",
    roles: ["Data Engineer"] as CareerRole[],
    role: "AI Engineer",
    year: "2025",
    status: "completed" as const,
    githubUrl: "https://github.com/thanhthao2004/Agentic_AI",
    technologies: ["Python", "LangChain", "RAG", "Vector DB", "Jupyter"],
    achievements: [
      "3 agent architectures: Single, Corrective, Adaptive RAG",
      "Comparative evaluation of retrieval quality",
      "Modular design for swappable LLM backends",
      "Documented performance tradeoffs per strategy",
    ],
  },
  {
    id: 4,
    title: "Customer Churn Prediction & Retention Analysis (scope: 2 members)",
    description:
      "EDA on 10K+ customer records using SQL and Pandas to identify behavioral patterns. Developed ML models for churn prediction, reaching 86% accuracy with XGBoost and visualized on Power BI.",
    category: "Machine Learning",
    roles: ["Data Analyst"] as CareerRole[],
    role: "Data Analyst",
    year: "2024",
    status: "completed" as const,
    githubUrl: "https://github.com/thanhthao2004/Churn_prediction",
    technologies: ["Python", "SQL", "Pandas", "Random Forest", "XGBoost", "Scikit-learn"],
    achievements: [
      "EDA on 10K+ customer records",
      "86% accuracy in predicting customer churn",
      "Identified contract type and tenure as critical churn drivers",
      "Designed targeted retention campaigns for high-risk segments",
    ],
  },
  {
    id: 5,
    title: "Vietnam University Admission Score Prediction (scope: 2 members)",
    description:
      "Applied regression models on crawled admission data to forecast university admission trends and support data-driven decision-making.",
    category: "Data Analysis & Research",
    roles: ["Data Analyst"] as CareerRole[],
    role: "Data Analyst / Researcher",
    year: "2024",
    status: "completed" as const,
    githubUrl: "https://github.com/thanhthao2004/CrawlData_Vietnam_University_Admission_Scores_in2024",
    technologies: ["Python", "Selenium", "Random Forest", "XGBoost", "Pandas", "Matplotlib"],
    achievements: [
      "Web-scraped 2024 university admission score dataset",
      "Applied ML regression models on historical data",
      "Forecasted admission trends with measurable accuracy",
      "Published findings to support prospective students",
    ],
  },
  {
    id: 6,
    title: "Data Analytics Framework for Web3 Campaign Strategies (self research)",
    description:
      "Analytical framework for optimizing Web3 marketing campaigns — integrating on-chain data, user behavior metrics and campaign analytics into a unified dashboard.",
    category: "Business Analytics",
    roles: ["Business Analyst", "Data Analyst"] as CareerRole[],
    role: "Business Analyst / Data Analyst",
    year: "2025",
    status: "completed" as const,
    githubUrl: "https://github.com/thanhthao2004/Data-Analytics-Framework-for-Optimizing-Web3-Campaign-Strategies",
    technologies: ["Python", "SQL", "Pandas", "Power BI", "On-chain Data"],
    achievements: [
      "Unified framework across on-chain and off-chain data",
      "Campaign performance KPI dashboard",
      "Segmented audience analysis for targeted Web3 campaigns",
      "Strategy recommendations backed by data evidence",
    ],
  },
  {
    id: 7,
    title: "Middle School Equipment Management System (scope: 4 members)",
    description:
      "Full-stack web application for managing school equipment inventory, purchase orders and maintenance records — designed for real-world institutional use.",
    category: "Business Analysis & Systems",
    roles: ["Business Analyst"] as CareerRole[],
    role: "Business Analyst / Full-stack Developer",
    year: "2025",
    status: "completed" as const,
    githubUrl: "https://github.com/thanhthao2004/middle-school-equipment-management",
    technologies: ["Node.js", "EJS", "PostgreSQL", "Express", "Docker"],
    achievements: [
      "Full requirements analysis and system design (UML)",
      "Role-based access control for admin, staff and viewer",
      "Purchase plan workflow with approval stages",
      "Deployed via Docker for institutional use",
    ],
  },
  {
    id: 8,
    title: "AES-Encrypted Student Management System (scope: 2 members)",
    description:
      "PHP-based student management system with AES encryption to protect sensitive student data — demonstrating security-aware application design and data privacy best practices.",
    category: "Security & Systems",
    roles: ["Business Analyst"] as CareerRole[],
    role: "Developer / Security Implementer",
    year: "2025",
    status: "completed" as const,
    githubUrl: "https://github.com/thanhthao2004/AES-Encrypted-Student-Management-System-by-PHP",
    technologies: ["PHP", "MySQL", "AES Encryption", "Bootstrap"],
    achievements: [
      "AES-256 encryption for sensitive student records",
      "Secure login with session management",
      "CRUD operations with encrypted storage layer",
      "Demonstrated data privacy and security knowledge",
    ],
  },
  {
    id: 9,
    title: "EProject Phase 1 — Microservices & CI/CD (self research)",
    description:
      "Microservices-based web project with a fully automated CI/CD pipeline using GitHub Actions — showcasing DevOps practices, containerization and service orchestration.",
    category: "DevOps & Systems",
    roles: ["Business Analyst"] as CareerRole[],
    role: "Developer",
    year: "2025",
    status: "completed" as const,
    githubUrl: "https://github.com/thanhthao2004/EProject-Phase-1",
    technologies: ["JavaScript", "Docker", "GitHub Actions", "Microservices", "REST API"],
    achievements: [
      "Microservices architecture with independent service deployment",
      "GitHub Actions CI/CD pipeline — automated build, test, deploy",
      "Containerized services with Docker Compose",
      "API gateway pattern for inter-service communication",
    ],
  },
  {
    id: 10,
    title: "Digital Banking Platform & Customer Journey Analysis (scope: 4 members)",
    description:
      "Mapped customer journeys and banking operations to elicit business and functional requirements for a digital banking platform.",
    category: "Business Analysis",
    roles: ["Business Analyst"] as CareerRole[],
    role: "Business Analyst",
    year: "2024",
    status: "completed" as const,
    githubUrl: "https://docs.google.com/document/d/1Uy1O2WId1GGjFO80UOFEXgCWCv_9ReBc/edit",
    technologies: ["User Stories", "UAT", "Process Modeling", "Requirements Elicitation"],
    achievements: [
      "Mapped customer journeys and banking operations",
      "Translated complex needs into 20+ structured user stories and acceptance criteria",
      "Developed process models and defined UAT scenarios for strict business compliance",
    ],
  },
  {
    id: 11,
    title: "Event Management & Registration System (scope: 6 members)",
    description:
      "Directed the lifecycle of a web-based event management platform (simulated 500M VND budget) utilizing PMBOK frameworks.",
    category: "Project Management",
    roles: ["Business Analyst"] as CareerRole[],
    role: "Project Manager",
    year: "2026",
    status: "completed" as const,
    githubUrl: "https://docs.google.com/document/d/1ez5zTwiSnkpiFrei_5iUrEVZMxRVCx3e/edit",
    technologies: ["PMBOK", "WBS", "Jira", "SRS", "Stakeholder Management"],
    achievements: [
      "Directed project lifecycle with a simulated 500M VND budget (Academy project) using PMBOK frameworks",
      "Elicited business requirements to author comprehensive SRS and map complex QR check-in workflows",
      "Mitigated critical project risks via strict Change Request protocols and tracked sprint progress in Jira",
    ],
  },
]

export const skillCategories = [
  {
    title: "Business Analysis",
    skills: [
      "Requirements Elicitation",
      "BRD / FRD / SRS Authoring",
      "BPMN Process Modelling",
      "User Story Mapping",
      "Acceptance Criteria Definition",
      "Requirement Traceability Matrix",
      "RBAC Specification",
      "Stakeholder Communication",
      "Agile (Scrum)",
      "UAT & Test Scenarios",
      "Prompt Engineering Skills",
      "Cost-Benefit Analysis",
      "REST API Testing (used Postman)"
    ],
  },
  {
    title: "AI & Automation domain knowledge",
    skills: [
      "AI Agent Evaluation",
      "Generative AI",
      "LLMs (process evaluation open-sources)",
      "VLMs and VLAs (process evaluation open-sources)",
      "Browser Automation",
      "RPA (in SaaS)",
      "Workflow Automation",
      "Process Automation Identification",
      "AI-Assisted Development",
    ],
  },
  {
    title: "Data Analysis & BI",
    skills: [
      "SQL (Advanced — CTEs, Window Functions)",
      "Python (Pandas, NumPy)",
      "Scikit-learn / XGBoost",
      "Power BI (DAX)",
      "Advanced Excel",
      "Exploratory Data Analysis",
      "Predictive Modelling",
      "Data Storytelling",
      "Statistical Analysis",
    ],
  },
  {
    title: "Tools & Platforms",
    skills: [
      "Jira",
      "Confluence",
      "Draw.io",
      "Miro",
      "Git & GitHub",
      "Docker",
      "PostgreSQL / SQL Server",
      "Jupyter Notebook",
      "Apache Spark / PySpark",
      "Apache Iceberg / SeaTunnel",
    ],
  },
]

export const activities = [
  {
    organization: "MTA Exhibition",
    role: "Software Outsourcing Solutions Representative",
    duration: "2026",
    reflection: "Realized the importance of adapting my communication style for different audiences. Developed a personal preparation checklist for future client meetings, focusing on deep product research and audience analysis to present more confidently.",
    description: "Represented TMA Solutions in the role of Business Analyst, supporting the Business Development team at the MTA Vietnam Exhibition by introducing Software Outsourcing Solutions to manufacturing enterprises and industry professionals. Engaged directly with industry professionals and C-level executives, learning how to connect our technical services with their real-world business needs.\n\nDelivered presentations on Software Outsourcing Solutions in English to C-level executives from the Philippines and Japan, adapting technical discussions to different business audiences and establishing a follow-up business connection with a prospective client from the Philippines.",
    keyLessons: [
      "Adapt communication styles for diverse business audiences.",
      "Conduct deep product research and audience analysis.",
      "Connect technical services with real-world business needs.",
    ],
    highlights: [
      "Software Outsourcing",
      "Client Consultation",
      "Customer Insights",
    ],
    images: [
      { src: "/tran-thi-thanh-thao-portfolio/image/MTA_exhibit.jpg", caption: "MTA Exhibition 2026" },
    ],
  },
  {
    organization: "AI Club — IUH",
    role: "Python Mentor · 6th Python Training",
    duration: "2025",
    reflection: "For me, teaching is not just about imparting knowledge — it is a journey of growing together. Through this course, I realised that everyone has the potential to become a source of inspiration and each session is an opportunity to create new values together.",
    description: "Served as a Mentor in the 6th Python Training at the AI Club, guiding a cohort of passionate learners through the fundamentals and applications of Python programming. This role strengthened my ability to communicate technical concepts clearly, adapt to different learning styles and build an inclusive, encouraging classroom environment.",
    keyLessons: [
      "Continuously ask questions and explore new perspectives.",
      "Listen more and stay open to valuable feedback.",
      "Treat every class as an opportunity to create something meaningful.",
    ],
    highlights: [
      "Python Mentorship",
      "6th Python Training",
      "Curriculum Design",
      "Knowledge Sharing",
    ],
    images: [
      { src: "/tran-thi-thanh-thao-portfolio/image/celebration-party-finished-course.jpeg", caption: "Celebration party — end of the 6th Python Training" },
      { src: "/tran-thi-thanh-thao-portfolio/image/certi-teachPython.jpeg", caption: "Certificate of Teaching Participation — AI Club IUH" },
    ],
  },
]


export const awards = [
  {
    title: "Best Presentation Award",
    project: "Data Analytics Framework for Optimizing Web3 Campaign Strategies: Integrating Contract Risk, Gas Economics and User Behavior",
    image: "/tran-thi-thanh-thao-portfolio/image/Minhchung_GiaitrinhbayXuatsac.jpeg",
    link: "https://github.com/thanhthao2004/Data-Analytics-Framework-for-Optimizing-Web3-Campaign-Strategies",
    year: "2025",
  },
]

export const certifications = [
  {
    title: "Google Agile Essentials",
    issuer: "Google",
    year: "Dec 2025",
    credential: "Agile Methodology",
    link: "https://coursera.org/share/2b098dc03152404e910370bda814cdb9",
  },
  {
    title: "Foundations of Data Science",
    issuer: "Google",
    year: "Dec 2025",
    credential: "Data Science",
    link: "https://coursera.org/share/9347eba21aa4b3e52e2c4af457e0f7fc",
  },
  {
    title: "Assessment for Data Analysis and Visualization Foundation",
    issuer: "Google",
    year: "Jan 2025",
    credential: "Data Analysis",
    link: "https://coursera.org/share/b9b64e5e487af8ca61bd1253a79c41bd",
  },
  {
    title: "Machine Learning with Python",
    issuer: "IBM",
    year: "Jan 2025",
    credential: "Machine Learning",
    link: "https://coursera.org/share/04593a3828c7ac9477935f44ad68576c",
  },
  {
    title: "Data Visualization & Dashboards with Excel and Cognos",
    issuer: "IBM",
    year: "Jan 2025",
    credential: "Data Visualization",
    link: "https://coursera.org/share/0076287cb4a22c7d3a4eaf10aa235b99",
  },
  {
    title: "Python for Data Science, AI & Development",
    issuer: "IBM",
    year: "Dec 2024",
    credential: "Python & AI",
    link: "https://coursera.org/share/916722cd11c10b6d429cbc1b8e729c74",
  },
  {
    title: "Data Analytics & Databases on AWS",
    issuer: "Amazon Web Services",
    year: "Dec 2024",
    credential: "AWS Analytics",
    link: "https://coursera.org/share/092cd0aa58e1c9809f568b545f429190",
  },
  {
    title: "Advanced Relational Database and SQL",
    issuer: "Coursera Project Network",
    year: "Dec 2024",
    credential: "SQL & Databases",
    link: "https://coursera.org/share/5e4d011f5acfe26b8ac6c8479620edee",
  },
]

export const navLinks = [
  { href: "#about", label: "About" },
  { href: "#experience", label: "Experience" },
  { href: "#featured", label: "Featured" },
  { href: "#career", label: "Projects" },
  { href: "#skills", label: "Skills" },
  { href: "#education", label: "Education" },
  { href: "#awards", label: "Awards" },
  { href: "#activities", label: "Activities" },
  { href: "#contact", label: "Contact" },
]

export const careerRoles = [
  {
    id: "Business Analyst",
    label: "Business Analyst",
    iconName: "briefcase",
    color: "text-violet-400",
    bgColor: "bg-violet-500/10",
    borderColor: "border-violet-500/30",
    summary: "At TMA Solutions, I translate complex stakeholder needs into BRDs, SRS documents and BPMN models that engineering teams can act on — across enterprise AI automation and healthcare SaaS platforms serving the EU market. I ensure nothing gets lost between the business and the build.",
    keySkills: ["BRD / SRS / BPMN Authoring", "Requirements Elicitation", "User Story Mapping", "RBAC Specification", "Able to research New Domain Knowledge", "Agile / Scrum", "Stakeholder Communication", "Traceability Matrix"],
  },
  {
    id: "Data Engineer",
    label: "Data Engineer",
    iconName: "database",
    color: "text-blue-400",
    bgColor: "bg-blue-500/10",
    borderColor: "border-blue-500/30",
    summary: "I design and build scalable data infrastructure — from CDC ingestion pipelines to multi-tenant lakehouse platforms. My thesis project delivered a production-ready orchestration plane for heterogeneous enterprise databases.",
    keySkills: ["Apache Spark", "Apache Iceberg", "SeaTunnel CDC", "PySpark", "Trino", "Docker", "ETL Pipelines", "MinIO"],
  },
  {
    id: "Data Analyst",
    label: "Data Analyst",
    iconName: "chart",
    color: "text-emerald-400",
    bgColor: "bg-emerald-500/10",
    borderColor: "border-emerald-500/30",
    summary: "I turn messy, real-world data into clear, actionable insights. From exploratory analysis to predictive modelling, I use SQL, Python and Power BI to surface the patterns that drive business decisions — and communicate them to stakeholders who need to act.",
    keySkills: ["SQL (Advanced)", "Python (Pandas, Scikit-learn)", "Power BI (DAX)", "EDA", "XGBoost / Random Forest", "Statistical Analysis", "Data Storytelling"],
  },
]