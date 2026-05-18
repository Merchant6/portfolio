export const profile = {
  name: "Abdus Saboor",
  location: "Karachi, Pakistan",
  role: "Full-stack / backend-focused software engineer",
  email: "saboormerchant6@gmail.com",
  github: "https://github.com/merchant6",
  linkedin: "https://www.linkedin.com/in/abdus-saboor8/",
};

export const navItems = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export const skillGroups = [
  {
    title: "Backend",
    items: ["PHP 8", "Laravel", "Symfony", "Node.js", "REST APIs", "API Design", "Service Classes", "Middleware", "Policies", "Form Requests"],
  },
  {
    title: "Frontend",
    items: ["React.js", "JavaScript", "Vue.js", "HTML", "CSS", "Tailwind CSS"],
  },
  {
    title: "Databases",
    items: ["MySQL", "PostgreSQL", "Redis", "SQL Query Optimization", "Database Design", "Data Migrations"],
  },
  {
    title: "Security and Reliability",
    items: ["RBAC", "Request Validation", "Rate Limiting", "Audit Logging", "Error Handling", "Logging", "Secure API Design"],
  },
  {
    title: "Infrastructure",
    items: ["Docker", "Linux", "NGINX", "Supervisor", "CI/CD", "AWS", "Git", "Jira"],
  },
  {
    title: "Async and Systems",
    items: ["Queues", "Background Jobs", "ReactPHP", "Swoole", "Webhooks", "Message-driven Workflows"],
  },
];

export const experiences = [
  {
    company: "HakSec Pty Ltd",
    role: "Backend Engineer",
    period: "Aug 2025 - Mar 2026",
    location: "Remote Contract",
    description:
      "Built and maintained backend services for a bug bounty platform supporting vulnerability submissions, report triage, responsible disclosure workflows, and customer program operations.",
    bullets: [
      "Developed secure REST APIs for vulnerability intake, status transitions, evidence handling, activity timelines, and workflow-driven actions.",
      "Implemented role-based access control, permission-scoped endpoints, request validation, rate limiting, and audit logging.",
      "Built queue-based background processing for submissions, enrichment tasks, analytics sync, notifications, and file-related jobs.",
      "Worked with Laravel, Symfony components, MySQL, Redis, Docker, Linux, NGINX, Supervisor, Git, Jira, and React-integrated product workflows.",
    ],
  },
  {
    company: "CODESIGN LLC",
    role: "Software Engineer",
    period: "Jan 2022 - Jun 2025",
    location: "Remote Full-time",
    description:
      "Built and maintained production web application features across backend services and product-facing layers.",
    bullets: [
      "Developed APIs and backend logic with emphasis on reliability, maintainability, clean service boundaries, and readable code.",
      "Designed and optimized relational database queries, Eloquent/ORM-backed workflows, and integration flows.",
      "Implemented message-driven ingestion and processing workflows using queues and asynchronous patterns.",
      "Integrated custom application code with third-party services, handling API contracts, authentication, errors, retries, and logging.",
    ],
  },
];

export const projects = [
  {
    title: "Company Lens",
    slug: "company-lens",
    type: "Product research and company intelligence tool",
    repository: "https://github.com/Merchant6/compnay_lens",
    tech: ["React", "TypeScript", "APIs", "Tailwind CSS"],
    description:
      "A company research tool focused on presenting structured business and employer information through a clean, searchable product interface.",
    highlights: [
      "Company-focused search and discovery workflows",
      "Structured data presentation",
      "Reusable React interface components",
      "Responsive product-style layout",
      "Clear separation between data and UI concerns",
    ],
    caseStudy: {
      problem:
        "Company Lens needed to turn scattered company and employer information into a structured research workflow that could be scanned quickly.",
      architecture: [
        "Search-first React interface backed by API-driven data retrieval",
        "Reusable presentation components for company metadata, signals, and detail views",
        "Typed data boundaries so API responses and UI rendering stayed predictable",
      ],
      decisions: [
        "Kept company data separate from interface components to make the product easier to extend.",
        "Used TypeScript to make API-shaped data safer to consume across multiple UI states.",
        "Prioritized clear information hierarchy over visual complexity because the main workflow is research and comparison.",
      ],
      learnings:
        "This project demonstrates how I structure product-facing interfaces around data contracts, reusable components, and readable search workflows.",
    },
  },
  {
    title: "SwooleKV",
    slug: "swoole-kv",
    type: "Swoole-based key-value storage project",
    repository: "https://github.com/Merchant6/openKV",
    tech: ["PHP", "Swoole", "TCP Server", "In-memory Storage"],
    description:
      "A lightweight key-value storage project built with Swoole to explore long-running PHP processes, networked storage commands, and simple high-throughput server behavior.",
    highlights: [
      "Long-running Swoole server process",
      "Key-value command handling",
      "In-memory storage model",
      "Network-oriented backend design",
      "Runtime and concurrency exploration in PHP",
    ],
    caseStudy: {
      problem:
        "SwooleKV explores how PHP behaves as a long-running network service instead of a traditional request-per-process web runtime.",
      architecture: [
        "Swoole TCP server accepts client connections and parses storage commands",
        "In-memory storage layer handles read/write operations during the server lifetime",
        "Command handlers separate protocol parsing from storage behavior",
      ],
      decisions: [
        "Used Swoole to work directly with a persistent PHP process and network server lifecycle.",
        "Kept storage in memory to focus the project on protocol design, command handling, and runtime behavior.",
        "Modeled the server around simple commands so the behavior stayed easy to test and reason about.",
      ],
      learnings:
        "This project shows comfort with backend runtime behavior, socket-style services, and long-running PHP process design.",
    },
  },
  {
    title: "HakBounty / Bug Bounty Platform",
    slug: "hakbounty-bug-bounty-platform",
    type: "Production platform / security workflow system",
    tech: ["Laravel", "PHP", "MySQL", "Redis", "React", "Docker"],
    description:
      "A vulnerability management and responsible disclosure platform supporting customer programs, hacker submissions, report triage, permission-scoped access, audit logs, notifications, and workflow automation.",
    highlights: [
      "Secure vulnerability submission and triage workflows",
      "RBAC and permission-scoped endpoints",
      "Queue-based background processing",
      "Audit logging and rate limiting",
      "React-integrated product workflows",
    ],
    caseStudy: {
      problem:
        "The platform needed to support vulnerability submissions, triage, responsible disclosure workflows, customer programs, and secure access controls.",
      architecture: [
        "Laravel APIs coordinate vulnerability intake, evidence handling, status transitions, and activity timelines",
        "MySQL stores core workflow data while Redis-backed queues process notifications, enrichment, analytics sync, and file jobs",
        "RBAC, policies, request validation, rate limiting, and audit logs protect permission-scoped actions",
      ],
      decisions: [
        "Used explicit service boundaries for workflow actions so report state changes stayed maintainable.",
        "Moved slow or side-effect-heavy work into queues to keep user-facing API requests responsive.",
        "Applied permission checks and audit logging close to sensitive workflow operations because the domain is security-focused.",
      ],
      learnings:
        "This case study is the clearest example of my production backend experience: secure APIs, workflow design, background processing, and operational reliability.",
    },
  },
  {
    title: "Automated Cryptocurrency Trading Platform",
    slug: "automated-cryptocurrency-trading-platform",
    type: "Event-driven trading system",
    repository: "https://github.com/Merchant6/trading-bot",
    tech: ["PHP", "ReactPHP", "React.js", "REST APIs", "Exchange APIs"],
    description:
      "An event-driven cryptocurrency trading platform supporting real-time market data processing, signal processing, order execution, and trade lifecycle workflows.",
    highlights: [
      "Non-blocking backend architecture using ReactPHP",
      "Market polling and signal processing",
      "Modular strategy and execution components",
      "Exchange API integration",
      "Wallet, balance, and transaction-adjacent workflows",
    ],
    caseStudy: {
      problem:
        "The trading system needed to ingest market data, evaluate signals, interact with exchange APIs, and manage trade lifecycle behavior without blocking on network calls.",
      architecture: [
        "ReactPHP event loop coordinates market polling, signal processing, and exchange API calls",
        "Strategy and execution components separate trading decisions from order placement behavior",
        "Wallet, balance, and transaction-adjacent workflows keep external exchange state visible to the application",
      ],
      decisions: [
        "Used ReactPHP to model the backend around non-blocking I/O and event-driven workflows.",
        "Kept strategy logic modular so execution behavior could evolve without rewriting ingestion code.",
        "Treated exchange APIs as unreliable external systems, requiring explicit handling for authentication, errors, and response contracts.",
      ],
      learnings:
        "This project demonstrates event-driven backend design, third-party API integration, and practical thinking around stateful external workflows.",
    },
  },
  {
    title: "Nuclear ORM",
    slug: "nuclear-orm",
    type: "Backend architecture project",
    repository: "https://github.com/Merchant6/nuclear-orm",
    tech: ["PHP", "SQL"],
    description:
      "A lightweight ORM inspired by Eloquent, built to explore fluent query building, model lifecycle hooks, dynamic SQL generation, and predictable persistence behavior.",
    highlights: [
      "Chainable query builder",
      "Create, update, delete, and query composition",
      "Model lifecycle hooks",
      "Database abstraction design",
      "Testable internal structure",
    ],
    caseStudy: {
      problem:
        "Nuclear ORM was built to understand the internal design tradeoffs behind active-record style persistence and fluent query builders.",
      architecture: [
        "Model layer maps application objects to database-backed persistence behavior",
        "Chainable query builder composes SQL operations through a fluent interface",
        "Lifecycle hooks provide extension points around create, update, delete, and retrieval flows",
      ],
      decisions: [
        "Focused on predictable SQL generation instead of broad framework-level features.",
        "Used a fluent API because it mirrors how developers naturally compose database queries.",
        "Kept internals testable so behavior could be verified without depending on a large application.",
      ],
      learnings:
        "This project shows that I understand database abstractions below the framework surface, including query composition and persistence lifecycle design.",
    },
  },
  {
    title: "Swoole Mini Framework",
    slug: "swoole-mini-framework",
    type: "Runtime and framework exploration",
    repository: "https://github.com/Merchant6/swoole-mini-framework",
    tech: ["PHP", "Swoole", "MySQL"],
    description:
      "A lightweight PHP framework built on Swoole to explore long-running PHP processes, coroutine-based request handling, HTTP server bootstrapping, environment-driven configuration, and PDO connection handling.",
    highlights: [
      "Long-running PHP runtime",
      "Coroutine-based request handling",
      "HTTP server bootstrapping",
      "Environment-based configuration",
      "PDO MySQL connectivity",
    ],
    caseStudy: {
      problem:
        "The mini framework explores what changes when PHP applications run inside a persistent Swoole HTTP server instead of a traditional stateless request lifecycle.",
      architecture: [
        "Swoole HTTP server bootstraps the application and handles incoming requests",
        "Coroutine-based request handling supports concurrent work inside the long-running process",
        "Environment configuration and PDO connectivity provide basic framework infrastructure",
      ],
      decisions: [
        "Built the framework lightly to focus on bootstrapping, runtime lifecycle, configuration, and database access.",
        "Used Swoole coroutines to explore concurrent request behavior in PHP.",
        "Kept the scope smaller than Laravel or Symfony so the core mechanics stayed visible.",
      ],
      learnings:
        "This project demonstrates framework-level thinking, long-running runtime awareness, and backend infrastructure fundamentals.",
    },
  },
];

export const principles = [
  {
    title: "Secure APIs",
    description: "Authentication, authorization, validation, rate limiting, and audit logging.",
  },
  {
    title: "Backend Architecture",
    description: "Service boundaries, queues, background jobs, clean data flow, and maintainable application structure.",
  },
  {
    title: "Database-Driven Systems",
    description: "Schema design, SQL optimization, Eloquent/ORM workflows, Redis-backed processing, and data-heavy features.",
  },
  {
    title: "Production Reliability",
    description: "Logging, error handling, retries, CI/CD, Linux-based deployment, Docker, NGINX, and operational debugging.",
  },
];
