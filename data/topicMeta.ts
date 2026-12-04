export interface TopicMetaEntry {
  title: string
  pillar: string
  description: string
  detail: string
}

export interface EditorialPillar {
  id: string
  title: string
  badge: string
  summary: string
  href: string
  categories: string[]
}

export const editorialPillars: EditorialPillar[] = [
  {
    id: 'ai-engineering',
    title: 'AI Engineering & Workflows',
    badge: 'Priority Pillar',
    summary: 'Agents, MCP servers, local LLMs, evals, and real AI coding benchmarks.',
    href: '/topics/ai-for-developers',
    categories: ['ai-for-developers'],
  },
  {
    id: 'fullstack-architecture',
    title: 'Full-Stack & Backend Systems',
    badge: 'Backend · .NET · Web',
    summary: '.NET & ASP.NET Core APIs, SQL Server & PostgreSQL, Next.js, and modern web systems.',
    href: '/topics/frontend-engineering',
    categories: ['backend-engineering', 'frontend-engineering', 'javascript-deep-dives'],
  },
  {
    id: 'performance-debugging',
    title: 'Performance & Debugging',
    badge: 'Core Moat',
    summary: 'API & SQL tuning, INP/LCP teardowns, memory leaks, and production postmortems.',
    href: '/topics/performance-optimization',
    categories: ['performance-optimization', 'debugging-and-fixes'],
  },
  {
    id: 'tested-tooling',
    title: 'Tested Tools & Blueprints',
    badge: 'Hands-On Reviews',
    summary: '14-day stack reviews, CI benchmarks, and full-stack starter blueprints.',
    href: '/topics/tooling-and-dx',
    categories: ['tooling-and-dx'],
  },
  {
    id: 'builders-careers',
    title: 'Builders, SaaS & Careers',
    badge: 'Build in Public',
    summary: 'Shipping logs, micro-SaaS economics, and AI-era engineering growth.',
    href: '/topics/build-in-public',
    categories: ['build-in-public', 'career-and-growth'],
  },
]

const topicMeta: Record<string, TopicMetaEntry> = {
  'ai-for-developers': {
    title: 'AI for Developers',
    pillar: 'AI Engineering & Workflows',
    description:
      'Production AI engineering: agentic workflows, MCP servers, local LLMs, evals, and hands-on coding tool benchmarks.',
    detail:
      'Skip generic AI hype. Learn how to build reliable agents, integrate AI into full-stack .NET and TypeScript backends, evaluate LLM outputs, and control latency and token costs.',
  },
  'backend-engineering': {
    title: 'Backend & .NET Engineering',
    pillar: 'Full-Stack & Backend Systems',
    description:
      '.NET, ASP.NET Core, SQL Server & PostgreSQL, REST/RPC APIs, caching, queues, and scalable backend architecture.',
    detail:
      'Deep dives into backend engineering with .NET, C#, EF Core, SQL Server, PostgreSQL, Redis, auth boundaries, and resilient API design built for production traffic.',
  },
  'frontend-engineering': {
    title: 'Frontend Engineering',
    pillar: 'Full-Stack & Backend Systems',
    description:
      'Modern web UI architecture with React, Next.js, TypeScript, Edge runtimes, and end-to-end API integration.',
    detail:
      'Learn the architectural patterns, rendering strategies, and state boundaries that connect modern React and Next.js frontends cleanly to production backends.',
  },
  'javascript-deep-dives': {
    title: 'JavaScript Deep Dives',
    pillar: 'Full-Stack & Backend Systems',
    description:
      'Runtime mechanics, event loop internals, memory ownership, and modern JavaScript fundamentals explained clearly.',
    detail:
      'Go beneath framework abstractions to master how JavaScript executes across browsers, Node.js, and edge runtimes so your full-stack code stays predictable.',
  },
  'performance-optimization': {
    title: 'Performance Optimization',
    pillar: 'Performance & Debugging',
    description:
      'End-to-end speed: SQL Server & PostgreSQL query tuning, EF Core optimization, API caching, and Core Web Vitals.',
    detail:
      'Treat every millisecond as a finite resource across the full stack—from SQL Server execution plans, PostgreSQL indexing, and .NET API throughput to browser rendering.',
  },
  'debugging-and-fixes': {
    title: 'Debugging & Fixes',
    pillar: 'Performance & Debugging',
    description:
      'Root-cause analysis, SQL deadlocks, API & auth failures, hydration mismatches, and production bug hunts.',
    detail:
      'Turn cryptic stack traces, SQL Server/Postgres locking bugs, memory leaks, and full-stack integration failures into repeatable debugging workflows.',
  },
  'tooling-and-dx': {
    title: 'Tooling & DX',
    pillar: 'Tested Tools & Blueprints',
    description:
      'Hands-on developer tool reviews, CI/test speed benchmarks, and full-stack starter blueprints.',
    detail:
      'Independent comparisons, real-world benchmarks, and reusable full-stack setups designed to help builders ship faster with less friction.',
  },
  'build-in-public': {
    title: 'Build in Public',
    pillar: 'Builders, SaaS & Careers',
    description:
      'Real shipping logs, micro-SaaS architecture notes, and transparent experiments from building DailyDevPost and products.',
    detail:
      'Honest engineering retrospectives, product launch lessons, and the real tradeoffs behind building full-stack software in public.',
  },
  'career-and-growth': {
    title: 'Career & Growth',
    pillar: 'Builders, SaaS & Careers',
    description:
      'Engineering career strategy, system design & AI-era interview prep, and habits that compound full-stack leverage.',
    detail:
      'Practical frameworks for technical judgment, writing RFCs, building high-signal full-stack portfolios, and growing into a senior systems engineer.',
  },
}

export default topicMeta
