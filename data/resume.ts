import { earnedCertifications } from '@/data/about'
import { profile } from '@/data/profile'

export const resumeIntro = {
  headline: 'Resume',
  description: 'The one-page version, also available as a PDF. Case studies and the experience page have more detail.',
  downloads: [{ label: 'Download PDF', href: '/resume.pdf' }],
}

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

export const professionalSummary =
  'Platform engineer with seven years in software, most of it backend and payments. At Purple Wave Auction I build the shared platform product teams ship on: OAuth2/OIDC sign-in at the API gateway, GitOps delivery and signed CI/CD on AWS and Kubernetes. Previously built payment services carrying $2M+ a month at 99.9% uptime. AWS Community Builder (Security).'

// Ordered by the roles this CV targets: platform and cloud first, backend last.
export const coreCompetencies = {
  'Platform & CI/CD': 'Kubernetes, GitOps (Argo CD, Kargo), GitHub Actions, Docker, Terraform, Cosign',
  'Cloud (AWS)': 'IAM, IRSA, EKS, ECS, EC2, Lambda, RDS, S3, SQS, ALB',
  Security: 'OAuth2, OpenID Connect, API gateway auth, least-privilege IAM, key rotation, supply-chain security',
  'Distributed Systems': 'NATS JetStream, event-driven architecture, transactional outbox, PostgreSQL, Redis',
  Languages: 'Go, TypeScript, Ruby, Python · Node.js, NestJS, Ruby on Rails',
}

export const resumeExperiences = [
  {
    title: 'Platform Engineer',
    company: 'Purple Wave Auction (contract via DevOps Africa)',
    location: 'Remote',
    period: 'Nov 2025 – Present',
    bullets: [
      'Moved services onto one OAuth2/OIDC provider enforced at the API gateway, giving one place to check issuer and audience; rolled out route by route with no cutover',
      'Built signing-key rotation that runs on a schedule in every environment without restarts, with alerting if it fails',
      'Replaced network calls inside database transactions with a transactional outbox and retried relays, so a crash after commit no longer loses events',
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
    // TODO(mike): confirm how this contract ran alongside Wewire from Dec 2022
    title: 'Software Engineer',
    company: 'Vodafone',
    location: 'Accra, Ghana',
    period: 'Aug 2021 – Feb 2023 · Contract',
    bullets: ['Maintained the microservices behind the TOBi assistant and set up SLO-based alerting'],
    technologies: 'Node.js, TypeScript, AWS',
  },
  {
    title: 'Software Developer',
    company: 'Freelance',
    location: 'Remote',
    period: 'Sep 2019 – Dec 2022',
    bullets: ['Shipped 10+ client projects to production on AWS'],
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
  ],
  url: 'github.com/attaradev',
}

export const technicalWriting = {
  description: 'I write at blog.attara.dev, mostly about:',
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
  // TODO(mike): add your Community Builder cohort year
  'AWS Community Builder (Security)',
  'Speaker at GDG Accra and FOSUniverse',
  'Mentor and workshop facilitator: BloomTech, DjangoGirls, RailsGirls',
]
