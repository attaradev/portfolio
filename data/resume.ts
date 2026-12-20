import { earnedCertifications } from '@/data/about'
import { profile, yearsShipping } from '@/data/profile'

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

export const resumeExperiences = [
  {
    title: 'Platform Engineer',
    company: 'Purple Wave Auction (contract via DevOps Africa)',
    location: 'Remote',
    period: 'Nov 2025 – Present',
    bullets: [
      'Moved services onto one OAuth2/OIDC provider enforced at the API gateway, giving one place to check issuer and audience; rolled out route by route with no cutover',
      'Built signing-key rotation that runs on a schedule in every environment without manual restarts, with alerting if it fails',
      'Built shared CI/CD with keyless image signing (Cosign) and GitOps promotion from QA through staging to production',
      'Wrote the decision records and onboarding guides product teams use to adopt the platform',
    ],
    technologies: 'Go, Kubernetes, AWS, Argo CD, Kargo, GitHub Actions',
  },
  {
    title: 'Backend Engineer',
    company: 'Purple Wave Auction (contract via DevOps Africa)',
    location: 'Remote',
    period: 'Sep 2024 – Nov 2025',
    bullets: [
      'Built NATS JetStream sync between two Rails apps, now running on JetStream Bridge, my open-source gem',
      'Designed an event-driven media ingestion pipeline and the sync layer for offline mobile apps',
      'Added service health monitoring with custom probes and alerting',
    ],
    technologies: 'Ruby on Rails, NestJS, PostgreSQL, AWS, NATS',
  },
  {
    title: 'Full Stack Software Engineer',
    company: 'Wewire Africa',
    location: 'Remote',
    period: 'Dec 2022 – Aug 2024',
    bullets: [
      'Built B2B payment services carrying $2M+ a month at 99.9% uptime',
      'Led a squad of four delivering KYC, virtual cards and wallets',
      'Rebuilt reconciliation on an event log, cutting manual work from 15 to 3 hours a week',
    ],
    technologies: 'NestJS, TypeScript, PostgreSQL, AWS',
  },
  {
    title: 'Software Engineer',
    company: 'turntabl',
    location: 'Accra, Ghana',
    period: 'Sep 2022 – May 2023 · Contract',
    bullets: ['Built an OpenAI-powered content service for a financial-services client programme'],
    technologies: 'Java, Spring Boot, Python',
  },
  {
    title: 'Software Engineer',
    company: 'Vodafone',
    location: 'Accra, Ghana',
    period: 'Aug 2021 – Feb 2023 · Contract',
    bullets: [
      'Re-architected the TOBi assistant engine across SMS, WhatsApp and web; optimised Node.js services and PostgreSQL queries for peak traffic',
    ],
    technologies: 'Node.js, TypeScript, PostgreSQL, AWS',
  },
  {
    title: 'Software Developer',
    company: 'Freelance',
    location: 'Remote',
    period: 'Sep 2019 – Dec 2022',
    bullets: ['Built and deployed client applications on AWS, including Expensify, 3Blocks and KnackApp'],
    technologies: 'React, Node.js, TypeScript, AWS',
  },
]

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
