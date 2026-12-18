import type { ProofStat, WhatIDo, FeaturedProject } from '@/types/content'

export const heroContent = {
  headline: 'I build the platform product teams ship on.',
  subheadline:
    'Infrastructure, delivery pipelines and security guardrails on AWS and Kubernetes. I spent years building payment and backend systems before moving to platform work, so I build with the people who run production in mind.',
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
    label: 'Monthly volume',
    context: 'Through the payment services I built at Wewire, at 99.9% uptime',
  },
  {
    value: '22k+',
    label: 'RubyGems downloads',
    context: 'JetStream Bridge, my outbox/inbox library for NATS',
  },
  {
    value: '4',
    label: 'Cloud certifications',
    context: 'AWS Solutions Architect, Developer, Cloud Practitioner · Kubernetes KCNA',
  },
  {
    value: 'AWS CB',
    label: 'Community Builder',
    context: 'Security category',
  },
]

export const whatIDo: WhatIDo[] = [
  {
    title: 'Platform and delivery',
    description:
      'Infrastructure as code, CI/CD and observability on AWS and Kubernetes. The goal is a deploy path engineers trust and rarely have to think about.',
  },
  {
    title: 'Cloud security',
    description:
      'Least-privilege IAM, OIDC instead of long-lived keys, and production data kept off laptops. I build these into the defaults so nobody has to remember them.',
  },
  {
    title: 'Event-driven systems',
    description:
      'Transactional outbox, idempotent consumers and dead-letter queues on NATS JetStream. I maintain two open-source libraries for this.',
  },
  {
    title: 'Payment backends',
    description:
      'Wallets, KYC flows and reconciliation. I built these at Wewire, where a lost or duplicated transaction is a finance problem, not a bug report.',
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
    'Copying production dumps into staging is how customer data ends up on laptops. Ditto makes the safe option the quick one: scrubbed, disposable and ready in seconds.',
  links: [
    { label: 'GitHub', href: 'https://github.com/attaradev/ditto' },
    { label: 'All Projects', href: '/projects' },
  ],
}

export const closingCta = {
  heading: 'Hiring for platform or infrastructure work?',
  description:
    "I'm open to senior platform, cloud infrastructure and reliability roles, and happy to talk shop about platform engineering, cloud security or open source. I reply within 48 hours.",
  primaryCta: {
    label: 'Get in Touch',
    href: '/contact',
  },
  secondaryCta: {
    label: 'View Experience',
    href: '/experience',
  },
}
