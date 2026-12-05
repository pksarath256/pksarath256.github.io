export interface HeroZone {
  id: "left" | "center" | "right";
  label: string;
  range: string;
  badge: string;
  quote: string;
  status: string;
  accent: string;
}

export interface StackCategory {
  id: string;
  label: string;
  subtitle: string;
  technologies: string[];
  proofPoints: string[];
}

export interface ProjectItem {
  id: string;
  badge: string;
  title: string;
  summary: string;
  category: "Web & AI" | "Backend & Systems" | "Mobile" | "Open Source";
  domainLabel: string;
  stack: string[];
  architectureNotes: string[];
  highlights: string[];
  repoUrl?: string;
  liveUrl?: string;
}

export interface EngineeringNote {
  id: string;
  category: string;
  readTime: string;
  title: string;
  excerpt: string;
  tags: string[];
  date: string;
  content: string[];
}

export interface LifeStory {
  id: string;
  timeLabel: string;
  location: string;
  title: string;
  subtitle: string;
  narrative: string;
  tags: string[];
  palette: {
    sky: string;
    hill: string;
    accent: string;
    paper: string;
  };
  motif: "studio" | "code" | "coffee" | "coast" | "horizon" | "night";
}

export const profile = {
  monogram: "S",
  navName: "SARATH P K",
  firstName: "Sarath",
  lastName: "P K",
  fullName: "Sarath P K",
  handle: "pksarath256",
  location: "Kerala, India",
  roleShort: "SOFTWARE ENGINEER • PRODUCT BUILDER",
  headline: "Software Engineer & Indie Builder",
  tagline:
    "Architecting resilient full-stack systems and developer tools by day. Exploring AI workflows, clean UI craft, and fast web products by night.",
  metaDescription:
    "Personal portfolio of Sarath P K — Software Engineer & Indie Product Builder crafting scalable systems, clean interfaces, and practical developer tools.",
  websiteUrl: "https://pksarath256.github.io/",
  email: "pksarath25@gmail.com",
  githubUrl: "https://github.com/pksarath256",
  linkedinUrl: "https://www.linkedin.com/in/pksarath256/",
  availability: "Open for engineering collaborations, product builds & technical conversations",
  seoKeywords: [
    "Sarath P K",
    "pksarath256",
    "Software Engineer",
    "Full Stack Developer",
    "TypeScript",
    "Next.js",
    "Portfolio",
  ],
};

export const heroStats = [
  { label: "Focus", value: "Full-Stack & Systems", tone: "charcoal" as const },
  { label: "Craft", value: "Clean UI & DX", tone: "sage" as const },
  { label: "Shipping", value: "Open Source & Web", tone: "terracotta" as const },
];

export const heroZones: HeroZone[] = [
  {
    id: "left",
    label: "Left",
    range: "0–33%",
    badge: "Systems Mode",
    quote: "Designing clean APIs & reliable data flows.",
    status: "Profiling query latency & edge caching...",
    accent: "sage",
  },
  {
    id: "center",
    label: "Center",
    range: "33–67% Focus",
    badge: "Studio Focus",
    quote: "Where thoughtful engineering meets warm editorial craft.",
    status: "Shipping pksarath256.github.io...",
    accent: "charcoal",
  },
  {
    id: "right",
    label: "Right",
    range: "67–100%",
    badge: "Builder Mode",
    quote: "Prototyping AI workflows & weekend browser tools.",
    status: "Testing canvas physics & static builds...",
    accent: "terracotta",
  },
];

export const currentRole = {
  eyebrow: "CURRENT FOCUS",
  location: "Kerala, India • Remote Friendly",
  title: "Software Engineer",
  company: "Full-Stack & Cloud Systems",
  subtitle: "(Web Platforms, Backend APIs & Developer Tooling)",
  description:
    "Building dependable, high-clarity software from database schema to interactive frontend. Focused on fast APIs, modular TypeScript architectures, automated pipelines, and user-centric product engineering.",
  bullets: [
    "Designing modular TypeScript & Node.js / backend APIs optimized for clarity and low latency.",
    "Building responsive React & Next.js interfaces with accessible, editorial-grade UX.",
    "Structuring PostgreSQL & relational schemas with predictable indexing and clean migrations.",
    "Automating CI/CD workflows, static deployments, and lightweight developer utilities.",
  ],
  highlights: [
    {
      label: "Primary Domain",
      title: "Full-Stack Web Platforms",
      detail: "End-to-end product architecture, clean REST/RPC contracts, and resilient state flows.",
    },
    {
      label: "Core Tech Stack",
      title: "TypeScript // Next.js // Node // SQL",
      detail: "Strongly-typed codebases, Tailwind CSS systems, and pragmatic testing.",
    },
    {
      label: "Location & Mode",
      title: "Kerala, India",
      detail: "Collaborating across distributed teams and shipping open-source tools.",
    },
  ],
};

export const stackCategories: StackCategory[] = [
  {
    id: "backend",
    label: "Backend & Data",
    subtitle: "Reliable APIs, structured data layers, and predictable performance",
    technologies: [
      "Node.js & TypeScript",
      "REST & GraphQL APIs",
      "PostgreSQL & SQL Tuning",
      "Redis Caching",
      "Python Automation",
      "Auth & RBAC Workflows",
      "Background Job Queues",
      "Schema & Migration Design",
    ],
    proofPoints: [
      "Structured typed API contracts and validation boundaries to eliminate runtime payload surprises.",
      "Designed indexed relational queries and pagination patterns that keep dashboards snappy at scale.",
      "Built idempotent webhook handlers and background workers with clear retry semantics.",
    ],
  },
  {
    id: "frontend",
    label: "Frontend & UI",
    subtitle: "Interactive, accessible interfaces with crisp editorial typography",
    technologies: [
      "React & Next.js (App Router)",
      "Tailwind CSS Design Systems",
      "HTML5 Canvas & SVG",
      "Keyboard-First UX (Cmd+K)",
      "State Machines & Hooks",
      "Responsive Editorial Layouts",
      "Web Audio & Micro-Interactions",
      "Core Web Vitals Optimization",
    ],
    proofPoints: [
      "Built zero-backend static web apps with instant navigation and offline-capable browser tools.",
      "Crafted custom interactive components without heavy runtime bundles or layout shift.",
      "Standardized reusable design tokens for typography, spacing, and accessible contrast.",
    ],
  },
  {
    id: "cloud",
    label: "Cloud & DevOps",
    subtitle: "Zero-friction shipping, static edge hosting, and Git automation",
    technologies: [
      "GitHub Actions CI/CD",
      "GitHub Pages Static Export",
      "Docker & Containers",
      "Cloudflare Pages & Workers",
      "Linux & Shell Tooling",
      "Structured Logging",
      "Environment & Secret Hygiene",
      "Automated Build Checks",
    ],
    proofPoints: [
      "Configured reproducible static-export pipelines that build, typecheck, and publish automatically on push.",
      "Containerized local development setups for consistent behavior across machines.",
      "Streamlined lightweight edge deployments with minimal infrastructure overhead.",
    ],
  },
];

export const projects: ProjectItem[] = [
  {
    id: "studio-portfolio",
    badge: "PERSONAL PLATFORM",
    title: "Editorial Studio Portfolio",
    summary:
      "Warm parchment & terracotta personal site with interactive hero zones, Cmd+K palette, and built-in canvas arcade.",
    category: "Web & AI",
    domainLabel: "Next.js Static Export",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "HTML5 Canvas", "GitHub Pages"],
    architectureNotes: [
      "Configured with `output: 'export'` so every route compiles to pure static HTML, CSS, and JS for GitHub Pages.",
      "Centralized all profile, project, note, and story content inside `src/data/portfolio.ts` for single-file updates.",
      "Zero external runtime dependencies for animations, command palette, or mini-games.",
    ],
    highlights: [
      "Interactive 3-zone cursor-reactive hero stage",
      "Cmd+K command palette for instant section & tool jumping",
      "60fps HTML5 Canvas mini-games built right into the page",
    ],
    repoUrl: "https://github.com/pksarath256/pksarath256.github.io",
    liveUrl: "https://pksarath256.github.io/",
  },
  {
    id: "browser-dev-workbench",
    badge: "ZERO-BACKEND TOOLKIT",
    title: "Client-Side Dev Workbench",
    summary:
      "Privacy-first browser utilities for JSON formatting, UUID/hash generation, Base64, and regex testing with zero server uploads.",
    category: "Web & AI",
    domainLabel: "Browser Utilities",
    stack: ["TypeScript", "Web Crypto API", "React", "LocalStorage"],
    architectureNotes: [
      "Runs 100% locally in the browser using Web Crypto API and native TextEncoder/TextDecoder.",
      "Designed for instant keyboard pasting and one-click clipboard copy without network roundtrips.",
    ],
    highlights: [
      "Zero telemetry and zero backend data transmission",
      "Instant JSON validation, pretty-printing, and key sorting",
      "Built-in SHA-256 hashing via Web Crypto SubtleCrypto",
    ],
    repoUrl: "https://github.com/pksarath256",
  },
  {
    id: "taskflow-api",
    badge: "BACKEND ARCHITECTURE",
    title: "Resilient Task & Webhook Engine",
    summary:
      "Typed Node.js + PostgreSQL background job processor with exponential backoff, dead-letter tracking, and health metrics.",
    category: "Backend & Systems",
    domainLabel: "Distributed Backend",
    stack: ["Node.js", "TypeScript", "PostgreSQL", "Docker", "REST API"],
    architectureNotes: [
      "Uses transactional outbox pattern with `SKIP LOCKED` worker polling to prevent duplicate job execution.",
      "Structured JSON logs and deterministic retry schedules isolate transient downstream failures.",
    ],
    highlights: [
      "Idempotency keys on every webhook dispatch",
      "Graceful shutdown draining in-flight workers",
      "Clean Docker Compose local sandbox",
    ],
    repoUrl: "https://github.com/pksarath256",
  },
  {
    id: "pulse-habit-companion",
    badge: "MOBILE & PRODUCTIVITY",
    title: "Focus & Habit Companion",
    summary:
      "Minimalist daily focus tracker pairing Pomodoro intervals with local-first streak heatmaps and distraction logs.",
    category: "Mobile",
    domainLabel: "Productivity App",
    stack: ["React Native", "TypeScript", "SQLite", "Local Notifications"],
    architectureNotes: [
      "Local-first SQLite storage ensures instant startup and full offline reliability.",
      "Lightweight state machine manages timer transitions, pause recovery, and daily summaries.",
    ],
    highlights: [
      "Offline-first architecture with zero mandatory sign-in",
      "Calm, low-glare typography designed for deep work",
      "Exportable weekly focus summaries in Markdown",
    ],
    repoUrl: "https://github.com/pksarath256",
  },
  {
    id: "git-changelog-cli",
    badge: "OPEN SOURCE CLI",
    title: "CommitCraft Changelog CLI",
    summary:
      "Zero-dependency CLI tool that groups conventional Git commits into clean release notes and Markdown changelogs.",
    category: "Open Source",
    domainLabel: "Developer Tooling",
    stack: ["Node.js", "Git", "CLI", "Markdown"],
    architectureNotes: [
      "Streams `git log` output directly without loading full repository history into memory.",
      "Supports custom category rules and deterministic SemVer tag grouping.",
    ],
    highlights: [
      "Sub-50ms execution on medium repositories",
      "Outputs GitHub-ready release Markdown",
      "Configurable via `.commitcraftrc.json`",
    ],
    repoUrl: "https://github.com/pksarath256",
  },
];

export const engineeringNotes: EngineeringNote[] = [
  {
    id: "static-first-portfolios",
    category: "Web Architecture",
    readTime: "3 min read",
    title: "Why Static-Export Next.js Still Wins for Personal Developer Sites",
    excerpt:
      "Shipping rich interactivity, Cmd+K search, and client-side tools on GitHub Pages without managing servers or cold starts.",
    tags: ["Next.js", "GitHub Pages", "Performance"],
    date: "Dec 2026",
    content: [
      "Personal sites rarely need a database or a persistent Node server—yet many developers still pay the complexity tax of maintaining backend infrastructure for static content.",
      "With Next.js `output: 'export'`, you keep the ergonomics of TypeScript components, Tailwind design tokens, and modular data files while producing pure static HTML/CSS/JS artifacts.",
      "Interactive features like command palettes (`Cmd+K`), client-side developer utilities, HTML5 Canvas mini-games, and stateful drawers all execute instantaneously in the browser with zero cold starts.",
      "Pairing static export with a lightweight GitHub Actions workflow gives you repeatable builds on every push to `main`.",
    ],
  },
  {
    id: "predictable-api-boundaries",
    category: "Backend Craft",
    readTime: "4 min read",
    title: "Designing Predictable API Boundaries with Typed Contracts",
    excerpt:
      "Practical patterns for request validation, consistent error envelopes, and keeping frontend and backend models aligned.",
    tags: ["TypeScript", "API Design", "Backend"],
    date: "Nov 2026",
    content: [
      "Most full-stack bugs do not happen inside complex algorithms—they happen at the boundary where external input meets internal assumptions.",
      "Treating every API handler as a strict parse-don't-validate boundary forces invalid states to fail fast with actionable error messages.",
      "Standardizing a single error envelope (`code`, `message`, `details`) across endpoints allows UI components to render helpful feedback without brittle status-code guessing.",
    ],
  },
  {
    id: "editorial-ui-systems",
    category: "UI & Design",
    readTime: "3 min read",
    title: "Warm Editorial Typography in Developer Portfolios",
    excerpt:
      "Moving past generic dark neon templates by pairing serif headlines, warm parchment surfaces, and purposeful monospace accents.",
    tags: ["Tailwind CSS", "Typography", "Design"],
    date: "Oct 2026",
    content: [
      "Developer sites often default to dark backgrounds and glowing gradients, which can make every portfolio blend together.",
      "Combining a warm parchment canvas (`#FAF7F2`) with crisp charcoal ink (`#18181B`), muted terracotta accents (`#C85A32`), and serif/monospace contrast creates immediate visual calm and hierarchy.",
      "Typography carries 80% of the visual weight: generous line-height, clear section numbering, and disciplined card borders keep dense technical details readable.",
    ],
  },
];

export const lifeStories: LifeStory[] = [
  {
    id: "morning-architecture",
    timeLabel: "Deep Work // 09:30 AM",
    location: "Home Desk, Kerala",
    title: "Sketching Systems Before Code",
    subtitle: "Grid notebooks, flow diagrams & quiet focus",
    narrative:
      "Before opening an editor for a new feature, I like mapping state transitions, edge cases, and API shapes on paper. Catching a flaw in ink takes ten seconds; untangling it across five files takes an afternoon.",
    tags: ["System Design", "Wireframing", "Deep Work"],
    palette: { sky: "#F3EDE2", hill: "#B8C7B2", accent: "#C85A32", paper: "#FAF7F2" },
    motif: "studio",
  },
  {
    id: "clean-commits",
    timeLabel: "Build Window // 02:00 PM",
    location: "Code Studio",
    title: "Small Diffs & Crisp Abstractions",
    subtitle: "Refactoring complexity into readable modules",
    narrative:
      "My favorite engineering moments are deleting 200 lines of tangled conditionals and replacing them with one clear data table and a 20-line helper.",
    tags: ["Refactoring", "TypeScript", "Craft"],
    palette: { sky: "#E7EFE4", hill: "#4A6B50", accent: "#DC6C43", paper: "#F4F7F2" },
    motif: "code",
  },
  {
    id: "coffee-ritual",
    timeLabel: "Reset // 04:30 PM",
    location: "Kitchen Counter",
    title: "Filter Coffee & Stepping Away",
    subtitle: "Letting background threads solve the bug",
    narrative:
      "Half of the toughest debugging breakthroughs happen five minutes after stepping away from the keyboard for a fresh brew and a short walk.",
    tags: ["Rituals", "Focus", "Balance"],
    palette: { sky: "#F9E7DF", hill: "#C85A32", accent: "#3A5A40", paper: "#FDF5F2" },
    motif: "coffee",
  },
  {
    id: "coastal-evenings",
    timeLabel: "Unwind // 06:15 PM",
    location: "Kerala Coastline",
    title: "Coastal Evenings & Open Horizons",
    subtitle: "Salt air, monsoon skies & offline hours",
    narrative:
      "Living in Kerala means vibrant green canopies, sudden monsoon showers, and quiet coastal evenings that reset creative energy after long screen hours.",
    tags: ["Kerala", "Outdoors", "Perspective"],
    palette: { sky: "#DCE3D8", hill: "#3A5A40", accent: "#C85A32", paper: "#FAF7F2" },
    motif: "coast",
  },
  {
    id: "weekend-tinkering",
    timeLabel: "Lab Hours // Weekend",
    location: "Side Project Sandbox",
    title: "Weekend Prototypes & Canvas Toys",
    subtitle: "Shipping tiny experiments just to learn",
    narrative:
      "Weekends are for playful experiments—browser utilities, HTML5 Canvas mini-games, and testing new frameworks without production pressure.",
    tags: ["Indie Builds", "Canvas", "Learning"],
    palette: { sky: "#F3EDE2", hill: "#52525B", accent: "#DC6C43", paper: "#FDFBF7" },
    motif: "night",
  },
];
