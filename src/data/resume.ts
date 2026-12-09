import type { PortfolioData } from "./types.ts";

export const PORTFOLIO_DATA: PortfolioData = {
  name: "Huyen Tran",
  discipline: "Industrial Engineering & Management",
  tracks: ["Operations", "Supply Chain", "Project Management"],
  locationLine: "Finland · Available to relocate and undertake international rotations",
  avatarPath: "./huyen-tran.jpg",
  cvPdfPath: "./Huyen_Tran_CV.pdf",
  contact: {
    phoneDisplay: "+358 44 9512639",
    phoneHref: "tel:+358449512639",
    email: "khanhhuyen.august@gmail.com",
    linkedinDisplay: "linkedin.com/in/tran-vo-khanh-huyen",
    linkedinUrl: "https://www.linkedin.com/in/tran-vo-khanh-huyen",
    githubDisplay: "github.com/HuyenChan231",
    githubUrl: "https://github.com/HuyenChan231",
  },
  profile:
    "Currently, I am pursuing a master’s degree in Industrial Engineering in Finland. I am a tech-savvy and customer-centric professional with experience in B2B client relationships and e-commerce SaaS customer success. I am able to manage high-volume client communications, B2B accounts, and translate customer insights into actionable product and process improvements.",
  metrics: [
    {
      value: "35%",
      label: "Non-Conformity Reduction",
      context: "Contributed through factory audits and root-cause analysis at QIMA",
    },
    {
      value: "500+",
      label: "Suppliers Coordinated",
      context: "Across 25+ multinational accounts in luxury, toys, and electronics",
    },
    {
      value: "95.6%",
      label: "OCR Reference Retrieval",
      context: "Tested across 2,484 synthetic images from 621 import–export pages",
    },
    {
      value: "4.2 / 5.0",
      label: "Master’s GPA",
      context: "MSc Industrial Engineering & Management, University of Vaasa",
    },
  ],
  experience: [
    {
      organization: "SCOAI – Supply Chain Optimization and AI Lab",
      logoPath: "./logo-scoai.svg",
      logoAlt: "SCOAI Lab logo",
      role: "Research Intern",
      period: "May – Dec 2026",
      location: "Vietnam",
      domains: ["Agentic AI Workflows", "Demand Forecasting", "Document Traceability"],
      paragraphs: [
        {
          text: "Contributed to the research and development of agentic AI systems and AI-assisted workflows for supply chain optimization and business process automation, alongside reviewing AI-based time-series forecasting methods and preparing structured datasets for supply and demand prediction.",
        },
        {
          text: "For the Nestlé Vietnam AI Reinvention SC-2 project, contributed to an OCR and agentic AI workflow for import–export document processing and material traceability. Supported OCR evaluation across 2,484 synthetic images derived from 621 source pages, where the system retrieved 95.6% of reference values.",
          brands: [
            { name: "Nestlé Vietnam", logoPath: "./logo-nestle.svg" },
            { name: "BeyondPilot", logoPath: "./logo-beyondpilot.svg" },
            { name: "GenAI Fund", logoPath: "./logo-genaifund.png" },
          ],
        },
      ],
    },
    {
      organization: "QIMA",
      logoPath: "./logo-qima.svg",
      logoAlt: "QIMA logo",
      role: "Key Account Specialist",
      period: "Dec 2022 – Dec 2024",
      location: "Vietnam",
      domains: ["International Quality Control", "Factory Audits", "Root-Cause Analysis", "ESG Compliance"],
      paragraphs: [
        {
          text: "Coordinated international quality control programs for 25+ multinational clients and 500+ suppliers across luxury goods, toys, and electrical products, including work involving Cartier, Louis Vuitton, Van Cleef & Arpels, Schleich, and Gentle Monster.",
          brands: [
            { name: "Cartier", logoPath: "./logo-cartier.svg" },
            { name: "Louis Vuitton", logoPath: "./logo-louisvuitton.svg" },
            { name: "Van Cleef & Arpels", logoPath: "./logo-vancleef.svg" },
            { name: "Schleich", logoPath: "./logo-schleich.svg" },
            { name: "Gentle Monster", logoPath: "./logo-gentlemonster.svg" },
          ],
        },
        {
          text: "Contributed to a 35% reduction in client non-conformities through factory audits and root-cause analysis. Streamlined back-office and inspection workflows across internal technical teams and external stakeholders while supporting B2B delivery of ESG services, laboratory testing, and quality compliance programs.",
        },
      ],
    },
    {
      organization: "GalaxyOne",
      logoPath: "./logo-galaxyone.svg",
      logoAlt: "GalaxyOne logo",
      role: "Operations Intern",
      period: "Jul – Oct 2021",
      location: "Vietnam",
      domains: ["Last-Mile Logistics", "Warehouse Planning", "3PL Coordination"],
      paragraphs: [
        {
          text: "Supported a last-mile e-commerce logistics initiative during COVID-19 restrictions by restructuring operational databases for more than 50 retail merchants and assisting with warehouse planning, order-data cleaning, and third-party logistics (3PL) coordination.",
        },
        {
          text: "Improved order tracking across up to 1,000 daily orders while analyzing delivery routes, maintaining inventory accuracy, and verifying mobile application feasibility.",
        },
      ],
    },
  ],
  projects: [
    {
      type: "AI System Case Study · Competition",
      organization: "SCOAI Lab",
      title: "Nestlé Vietnam AI Reinvention SC-2",
      subtitle: "Export COO Material Traceability & Import Declaration Balance Control",
      storyBeats: [
        {
          eyebrow: "01 · The Operational Challenge",
          heading: "Why export compliance breaks both manual review and naive AI",
          text: "Every export shipment ties together VNACCS import–export declarations, invoices, contracts, bills of lading, warehouse slips, factory BOMs, spec sheets, and Form D Certificates of Origin. A single misclassified 8-digit HS code or over-drawn E31 import balance risks customs rejection — yet standard LLMs hallucinate figures, miscalculate Regional Value Content (RVC), and fabricate tariff rules.",
        },
        {
          eyebrow: "02 · Architectural Philosophy",
          heading: "Contract-first, deterministic math, and tool-grounded multi-agent AI",
          text: "Instead of letting one prompt guess end-to-end, the system enforces 13 versioned JSON contracts (sc2.schema.json) across a strict separation of duties: deterministic tested code computes every E31 inventory balance, tax, and RVC/CTC rule via an internal gateway, while six specialized AI agents read free text, retrieve legal evidence from 12,000 Vietnam 2026 HS tariff lines and 11,414 ATIGA PSR rules, drop any ungrounded claim, and surface cited drafts inside a React review workbench where IMEX specialists hold final approval.",
        },
        {
          eyebrow: "03 · My Contribution & Domain Ground Truth",
          heading: "Bridging IMEX domain compliance with honest AI evaluation",
          text: "Co-owned domain evaluation design (evaluation/domain/) — authoring and reviewing labeled food-product HS classification cases (including easily confused codes and exclusions), product attribute sheets, C/O origin scenarios, bilingual IMEX glossaries, specialist assistant queries, and supplier follow-up letter templates with a held-out cross-check split. Supported full OCR benchmark evaluation (lightonocr3-1b+orient) across 2,484 synthetic images from 621 source pages (95.6% reference value retrieval; 1.7% CER on real customs notices). The linked public repository is a sanitized architecture mirror with all client and enterprise data removed.",
        },
      ],
      pipeline: [
        {
          step: "01",
          title: "Ingest & OCR",
          detail: "Orientation-aware OCR (95.6% retrieval across 2,484 clean/scan/photo pages)",
        },
        {
          step: "02",
          title: "Contract Store",
          detail: "13 JSON schemas with page + bounding-box & cell provenance",
        },
        {
          step: "03",
          title: "Deterministic Core",
          detail: "Code-verified E31 ledgers, tax & RVC/CTC origin math",
        },
        {
          step: "04",
          title: "Multi-Agent Gateway",
          detail: "6 agents (attrs · hs · coo · letters · translate · router) grounded in gateway tools",
        },
        {
          step: "05",
          title: "Human Workbench",
          detail: "React UI with source highlights, citations & specialist sign-off",
        },
      ],
      highlights: [
        {
          value: "95.6%",
          label: "OCR Value Retrieval",
          detail: "2,484 synthetic images (621 pages) · 1.7% CER on customs notices",
        },
        {
          value: "12,000",
          label: "2026 HS Tariff Lines",
          detail: "Paired with 11,414 ATIGA PSR rules & 100 customs rulings",
        },
        {
          value: "6 Agents",
          label: "Tool-Grounded Roles",
          detail: "13 JSON contracts · ungrounded model claims auto-dropped",
        },
        {
          value: "100%",
          label: "Human-in-the-Loop",
          detail: "AI never computes math; every field cites page bbox or cell",
        },
      ],
      brands: [
        { name: "Nestlé Vietnam", logoPath: "./logo-nestle.svg" },
        { name: "BeyondPilot", logoPath: "./logo-beyondpilot.svg" },
        { name: "GenAI Fund", logoPath: "./logo-genaifund.png" },
      ],
      focus: "Contract-First Architecture · Multi-Agent RAG · OCR Benchmarking · E31 & Form D C/O Traceability · Domain Evaluation",
      repoUrl: "https://github.com/HuyenChan231/imex-coo-ai-traceability",
      repoLabel: "View Sanitized GitHub Repo",
    },
  ],
  research: [
    {
      type: "Master’s Thesis",
      institution: "University of Vaasa",
      title: "Linking Corporate Social Responsibility to Sustainability Performance in Vietnamese Manufacturing Firms",
      focus: "Corporate Social Responsibility · Soft & Hard TQM · Green Innovation",
      summary:
        "Investigates the relationship between Corporate Social Responsibility (CSR) and Corporate Sustainability Performance (CSP) in Vietnamese manufacturing firms. Develops a sequential mediation framework incorporating human-oriented Soft Total Quality Management (TQM), process-oriented Hard TQM, and Green Innovation, synthesizing empirical research across environmental, social, and operational-economic outcomes.",
    },
    {
      type: "Bachelor’s Thesis",
      institution: "International University – VNU-HCMC",
      title: "Application of COI-Based Policy to Solve the Storage Location Problem",
      focus: "Integer Programming · Cube-per-Order Index (COI) · IBM ILOG CPLEX",
      summary:
        "Formulated the Storage Location Assignment Problem (SLAP) for a distribution center as an integer programming model to improve internal logistics efficiency. Integrated a Cube-per-Order Index (COI) slotting policy with an S-shape routing heuristic based on picking frequencies and item affinities, and validated the optimization model in CPLEX using demand correlation analysis.",
    },
  ],
  education: [
    {
      institution: "University of Vaasa",
      logoPath: "./logo-vaasa.svg",
      logoAlt: "University of Vaasa logo",
      degree: "Master’s in Industrial Engineering and Management",
      gpa: "GPA: 4.2 / 5.0",
      period: "Sep 2025 – Present",
      location: "Finland",
      note: "Expected completion in April 2027",
    },
    {
      institution: "International University, Vietnam National University HCMC",
      logoPath: "./logo-hcmiu.svg",
      logoAlt: "International University VNU-HCMC logo",
      degree: "Bachelor of Engineering in Logistics & Supply Chain Management",
      gpa: "GPA: 3.3 / 4.0",
      period: "Sep 2018 – Nov 2022",
      location: "Vietnam",
    },
  ],
  skills: {
    technical: [
      "Agentic AI",
      "Antigravity",
      "Python",
      "SQL",
      "Power BI",
      "CPLEX",
      "Arena",
      "Visual Components",
      "Microsoft Office",
    ],
    methods: [
      "Supply Chain Optimization",
      "Root Cause Analysis",
      "Project Management",
      "Key Account Management",
      "Customer Onboarding & Support",
      "Cross-Functional Collaboration",
    ],
  },
  certifications: [
    {
      name: "Foundations of Business Intelligence",
      issuer: "Google",
      year: "2026",
    },
    {
      name: "Foundation Certificate in Project Management",
      issuer: "Project Management Professionals Finland",
      year: "2026",
    },
    {
      name: "Inspector Certificate and Business and Sustainability",
      issuer: "QIMA Academy",
      year: "2025",
    },
    {
      name: "Python and SQL Coursework",
      issuer: "DataCamp",
      year: "2022–2023",
    },
    {
      name: "Strategic Planning Foundations",
      issuer: "LinkedIn Learning",
      year: "2021",
    },
  ],
  communities: [
    {
      role: "Leader, External Affairs Department",
      organization: "International University Student Council",
      summary:
        "Developed sponsorship proposals, negotiated corporate partnerships, and led external-relations activities coordinating organizational and corporate stakeholders for student events, volunteer trips, and academic workshops.",
      photos: [
        {
          label: "Photo 1",
          src: "./community-iusc-1.jpg",
          alt: "International University Student Council (HSV) Flying Home auditorium group photo",
          fileHint: "public/community-iusc-1.jpg",
        },
        {
          label: "Photo 2",
          src: "./community-iusc-2.jpg",
          alt: "International University Student Council (HSV) student organizers group photo at IU campus",
          fileHint: "public/community-iusc-2.jpg",
        },
      ],
    },
    {
      role: "Vice President",
      organization: "Charity Office of Student Services, International University",
      summary:
        "Led a team of more than 50 members in coordinating charitable initiatives for orphanages, care homes, older adults without family support, and people with disabilities across southern Vietnam, while developing sponsorship proposals and corporate partnerships.",
      photos: [
        {
          label: "Photo 3",
          src: "./community-charity-1.jpg",
          alt: "COSS Charity Office volunteers at Ngoc Quy Orphanage and Nursing Home",
          fileHint: "public/community-charity-1.jpg",
        },
        {
          label: "Photo 4",
          src: "./community-charity-2.jpg",
          alt: "COSS Charity Office volunteers delivering community gift packages",
          fileHint: "public/community-charity-2.jpg",
        },
      ],
    },
  ],
  references: [
    {
      name: "Ms. Chi Huynh",
      titles: [
        "Founder, SCOAI Lab, Vietnam",
        "PhD Candidate in Computer Science, Queen’s University Belfast, Northern Ireland, United Kingdom",
      ],
      links: [
        {
          label: "Google Scholar Profile",
          href: "https://scholar.google.com/citations?user=9adKCigAAAAJ&hl=en&oi=ao",
        },
        {
          label: "thuynh01@qub.ac.uk",
          href: "mailto:thuynh01@qub.ac.uk",
        },
      ],
    },
    {
      name: "Mr. Rafael Aleixo",
      titles: ["APAC Operations Project Manager, Richemont, Hong Kong"],
      links: [
        {
          label: "linkedin.com/in/raleixo",
          href: "https://www.linkedin.com/in/raleixo/",
        },
      ],
    },
    {
      name: "Ms. Margot Ferreux",
      titles: ["Key Account Manager – Hardlines Operation, QIMA, Vietnam"],
      links: [
        {
          label: "linkedin.com/in/margot-ferreux",
          href: "https://www.linkedin.com/in/margot-ferreux/",
        },
      ],
    },
  ],
};
