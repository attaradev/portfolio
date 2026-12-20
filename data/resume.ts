import { earnedCertifications } from '@/data/about'
import { profile, yearsShipping } from '@/data/profile'
import { employers } from '@/data/experience'
import type { Role } from '@/types/content'

export const resumeHeader = {
  name: 'Mike Attara',
  title: profile.role,
  contact: {
    email: 'mike@attara.dev',
    website: 'attara.dev',
    github: 'github.com/attaradev',
    linkedin: 'linkedin.com/in/attaradev',
  },
  location: 'Accra, Ghana (GMT) · Remote',
}

/**
 * Four bullets: title, years, activities and industries; top skills; top achievement (two
 * sentences of at most 15 words); what I'm looking for. A function, so the year count is taken
 * when the PDF is generated in the visitor's browser.
 */
export function professionalSummary(): string[] {
  return [
    `Software and platform engineer with ${yearsShipping()}+ years designing, building and running software across fintech, telecoms and online auctions. Now building the shared platform at Purple Wave Auction.`,
    'Core skills: AWS and Kubernetes platform engineering; backend services in Go, TypeScript and Ruby; cloud security (OAuth2/OIDC, least-privilege IAM).',
    'Built B2B payment services carrying $2M+ a month at 99.9% uptime. Cut manual reconciliation from 15 to 3 hours a week.',
    'Seeks to join a team as a software or platform engineer, building secure, reliable systems product teams ship on.',
  ]
}

// Ordered by the roles this CV targets: software and platform engineering.
export const coreCompetencies = {
  'Platform & CI/CD': 'Kubernetes, GitOps (Argo CD, Kargo), GitHub Actions, Docker, Terraform, Cosign',
  'Cloud (AWS)': 'IAM, IRSA, EKS, ECS, EC2, Lambda, RDS, S3, SQS, ALB',
  Security: 'OAuth2, OpenID Connect, API gateway auth, least-privilege IAM, key rotation, supply-chain security',
  'Distributed Systems': 'NATS JetStream, event-driven architecture, transactional outbox, PostgreSQL, Redis',
  Languages: 'Go, TypeScript, Ruby, Python · Node.js, NestJS, React, Next.js, GraphQL, Ruby on Rails',
}

type ResumeRole = Role & { resume: NonNullable<Role['resume']> }

/** Employers on the PDF: only the roles that carry resume copy, and only employers with one. */
export const resumeEmployers = employers
  .map((employer) => ({
    ...employer,
    roles: employer.roles.filter((role): role is ResumeRole => role.resume !== undefined),
  }))
  .filter((employer) => employer.roles.length > 0)

export const openSource = {
  title: 'JetStream Bridge · Ditto',
  role: 'Creator & Maintainer',
  description: 'Platform and messaging tools published to RubyGems, Homebrew, PyPI and npm.',
  highlights: [
    'JetStream Bridge (Ruby): reliable NATS messaging for Rails, running in production',
    'Ditto (Go): disposable test databases with personal data scrubbed out',
    'floci: upstream change that lets the emulated EKS cluster run a real CNI (merged)',
    'Earlier contributions: create-react-app, Docusaurus, Gatsby (paired), Expensify App, Node.js',
  ],
  url: 'github.com/attaradev',
}

export const technicalWriting = {
  description: 'I write at attara.medium.com, mostly about:',
  topics: ['Cloud security on AWS', 'Event-driven architecture and ADRs', 'Testing and data strategy'],
}

export const certifications = earnedCertifications.map((cert) => ({
  name: cert.title,
  detail: [cert.issuer, cert.year].filter(Boolean).join(', '),
}))

export const education = {
  degree: 'Bachelor of Education in Information Technology',
  institution: 'University of Cape Coast',
  location: 'Ghana',
}

export const community = [
  'AWS Community Builder (Security) since 2026',
  'Speaker at GDG Accra and FOSUniverse',
  'Mentor and workshop facilitator: BloomTech, DjangoGirls, RailsGirls',
]
