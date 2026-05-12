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
  },
  {
    title: "SwooleKV",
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
  },
  {
    title: "HakBounty / Bug Bounty Platform",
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
  },
  {
    title: "Automated Cryptocurrency Trading Platform",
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
  },
  {
    title: "Nuclear ORM",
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
  },
  {
    title: "Swoole Mini Framework",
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
