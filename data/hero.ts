import type { ProofStat, WhatIDo, FeaturedProject } from '@/types/content'

export const heroContent = {
  headline: 'I build the platform product teams ship on.',
  subheadline:
    'I design, build, ship and run software, from React frontends and APIs to the AWS and Kubernetes platform underneath. Years on payment systems taught me to build for the people who run production.',
}

export const heroCtas = {
  primary: {
    label: 'View projects',
    href: '/projects',
  },
  secondary: {
    label: 'Get in touch',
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
    value: '15 → 3',
    label: 'Hours a week',
    context: 'Manual reconciliation work at Wewire, after I rebuilt it on an event log',
  },
  {
    value: '2019',
    label: 'Shipping software since',
    context: 'Web apps, APIs and payments, now software and platform engineering. Three years teaching before that',
  },
  {
    value: 'AWS',
    label: 'Certified and Community Builder',
    context: 'Solutions Architect, Developer and Cloud Practitioner certified. Community Builder (Security) since 2026',
  },
]

export const whatIDo: WhatIDo[] = [
  {
    title: 'Platform and delivery',
    description:
      'Infrastructure as code, CI/CD and GitOps on AWS and Kubernetes. The goal is a deploy path engineers trust and rarely have to think about.',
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
    title: 'Software, end to end',
    description:
      'From requirements to production: design, build front and back (React and Next.js; Node.js, NestJS, Go and Rails) and ship. At Wewire that included payments, where a lost or duplicated transaction is a finance problem, not a bug report.',
  },
]

export const featuredProject: FeaturedProject = {
  title: 'Ditto',
  tagline: 'A disposable copy of your database for every developer and CI job',
  description:
    'A Go CLI and shared host that gives each developer and CI job its own copy of production-shaped data. Personal data is scrubbed when the dump is taken, access uses OIDC or tokens, and there are SDKs for Go, Python and TypeScript.',
  features: [
    'Personal data scrubbed at dump time, so real customer data never reaches laptops or CI logs',
    'A pool of warm copies, refilled automatically',
    'OIDC or token auth for shared team hosts',
    'Installs with Homebrew, deb, rpm, apk or go install',
  ],
  whyItMatters:
    'Copying production dumps into staging is how customer data ends up on laptops. Ditto makes the safe option the easy one.',
  links: [
    { label: 'GitHub', href: 'https://github.com/attaradev/ditto' },
    { label: 'All projects', href: '/projects' },
  ],
}

export const closingCta = {
  heading: "Let's build something reliable.",
  description: "I'm always glad to talk platform engineering, cloud security and open source. I reply within 48 hours.",
  primaryCta: {
    label: 'Get in touch',
    href: '/contact',
  },
  secondaryCta: {
    label: 'View experience',
    href: '/experience',
  },
}
