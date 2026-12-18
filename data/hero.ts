import type { ProofStat, WhatIDo, FeaturedProject, WritingHighlight } from '@/types/content'

export const heroContent = {
  headline: 'Secure, resilient cloud platforms that let teams ship with confidence.',
  subheadline:
    'I build the infrastructure, delivery pipelines, and event-driven systems behind high-stakes products — on AWS and Kubernetes, with security designed in from the start.',
}

export const heroCtas = {
  primary: {
    label: 'View Projects',
    href: '/projects',
  },
  secondary: {
    label: 'Get in Touch',
    href: '/contact',
  },
}

export const proofStats: ProofStat[] = [
  {
    value: '$2M+',
    label: 'Monthly Volume',
    context: 'Processed by transaction systems I architected',
  },
  {
    value: '4',
    label: 'AWS Certifications',
    context: 'Solutions Architect, Developer, Cloud Practitioner + 2 Pro in progress',
  },
  {
    value: 'AWS CB',
    label: 'Community Builder',
    context: 'Security category, current cohort',
  },
  {
    value: '3',
    label: 'Package Registries',
    context: 'Open source shipped to Homebrew, RubyGems, and npm',
  },
]

export const whatIDo: WhatIDo[] = [
  {
    title: 'Platform Engineering & DevOps',
    description:
      'Golden-path tooling, CI/CD pipelines, and infrastructure as code on AWS and Kubernetes. I build the internal platforms that make engineering teams faster and happier.',
  },
  {
    title: 'Cloud Security',
    description:
      'Least-privilege IAM, OIDC-based auth, PII-safe data handling, and supply-chain auditing. Security that ships as reusable guardrails, not gate reviews.',
  },
  {
    title: 'Event-Driven Architecture',
    description:
      'Decoupling monoliths using Outbox patterns and reliable messaging. Systems that survive network partitions, handle spikes gracefully, and process every message exactly once.',
  },
  {
    title: 'Resilient Payment Infrastructure',
    description:
      'Ledgers, reconciliation pipelines, and wallet systems. Built with deep observability and idempotent patterns so you never worry about double-spending or lost transactions.',
  },
]

export const featuredProject: FeaturedProject = {
  title: 'Ditto',
  tagline: 'Ephemeral database copies with real schema, real data shape, and no shared state',
  description:
    'A Go CLI and shared-host service that gives every developer and CI job a throwaway copy of production-shaped data — with PII scrubbing baked into the dump, OIDC-secured access, and SDKs for Go, Ruby, and TypeScript.',
  features: [
    'PII scrubbing at dump time — real production data never reaches laptops or CI logs',
    'Warm copy pool: fresh database copies in seconds, not minutes',
    'OIDC or token auth for shared team hosts',
    'Ships via Homebrew, deb/rpm/apk, and Go install',
  ],
  whyItMatters:
    'Seeding staging environments with production dumps is how customer data ends up on laptops. Ditto makes the safe path the fast path — scrubbed, disposable, and provisioned in seconds.',
  links: [
    { label: 'GitHub', href: 'https://github.com/attaradev/ditto' },
    { label: 'All Projects', href: '/projects' },
  ],
}

/** Published posts (source: https://medium.com/feed/@attara, canonical profile https://attara.medium.com). Keep titles and links exact. */
export const writingProfileUrl = 'https://attara.medium.com'

export const writingHighlights: WritingHighlight[] = [
  {
    title: 'Stop Using AWS Access Keys in GitHub Actions',
    description:
      'Replacing long-lived AWS keys in CI with OIDC and tightly scoped IAM roles, then trimming permissions over time.',
    url: 'https://attara.medium.com/stop-using-aws-access-keys-in-github-actions-abb82c87f4e6',
    date: '2026-01-07',
  },
  {
    title: 'A Lightweight Detection & Response Loop on AWS',
    description:
      'Turning GuardDuty findings into an operational response workflow instead of a console nobody watches.',
    url: 'https://attara.medium.com/a-lightweight-detection-response-loop-on-aws-0abbe1bb1400',
    date: '2026-01-07',
  },
  {
    title: 'Your Tests Don’t Fail Randomly — Your Database Strategy Is Broken',
    description: 'Flaky tests as a symptom of shared database state, and the test-data strategy that removes it.',
    url: 'https://attara.medium.com/your-tests-dont-fail-randomly-your-database-strategy-is-broken-a6e849a003dd',
    date: '2026-04-04',
  },
  {
    title: 'Event-Driven Everything: How to Think (and Build) in Events Instead of Requests',
    description:
      'Where the request/response model stops scaling and how to design around events. From the “Strategic Architecture in Practice” series.',
    url: 'https://attara.medium.com/event-driven-everything-how-to-think-and-build-in-events-instead-of-requests-617f63ca6164',
    date: '2025-08-04',
  },
]

export const closingCta = {
  heading: "Let's build something reliable.",
  description:
    "I'm not job-hunting — but I'm always glad to talk platform engineering, cloud security, and open source. I read every message and respond within 48 hours.",
  primaryCta: {
    label: 'Get in Touch',
    href: '/contact',
  },
  secondaryCta: {
    label: 'View Experience',
    href: '/experience',
  },
}
