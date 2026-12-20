import { createElement } from 'react'

import Years from '@/components/years'
import type { ProofStat, FeaturedProject } from '@/types/content'

export const heroContent = {
  headline: 'I build the platform product teams ship on.',
  subheadline:
    'I design, build and run software across fintech, telecoms and online auctions: React frontends, APIs and payment services, and now the AWS and Kubernetes platform at Purple Wave Auction.',
}

export const heroCtas = {
  primary: {
    label: 'Read case studies',
    href: '/case-studies',
  },
  secondary: {
    label: 'Get in touch',
    href: '/contact',
  },
}

export const proofStats: ProofStat[] = [
  {
    value: createElement(Years, { unit: false }),
    label: 'Years shipping software',
    context: 'From web apps and payment systems to cloud platforms, after three years teaching',
  },
  {
    value: '$2M+',
    label: 'Monthly volume',
    context: 'Processed by the payment services I built at Wewire, with 99.9% uptime',
  },
  {
    value: 'AWS',
    label: 'Certified and Community Builder',
    context: 'Solutions Architect, Developer and Cloud Practitioner. Community Builder (Security) since 2026',
  },
]

export const featuredProject: FeaturedProject = {
  title: 'Ditto',
  tagline: 'A disposable copy of your database for every developer and CI job',
  description:
    'A Go CLI and shared host that restores isolated copies from production-shaped data, with SDKs for Go, Python and TypeScript.',
  features: [
    'Personal data scrubbed at dump time, before any copy is made',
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
