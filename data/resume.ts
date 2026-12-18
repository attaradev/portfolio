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
  'Platform engineer with seven years in software, most of it backend and payments. I build shared auth, GitOps delivery and signed releases on AWS and Kubernetes at Purple Wave Auction. Previously built payment services carrying $2M+ a month at 99.9% uptime. AWS Community Builder (Security).'

// Ordered by the roles this CV targets: platform and cloud first, backend last.
export const coreCompetencies = {
  Platform: 'Kubernetes, Argo CD, Kargo, GitHub Actions, Docker, Terraform',
  AWS: 'IAM/IRSA, EKS, ECS, Lambda, RDS, S3, SQS',
  Security: 'OAuth2/OIDC, least privilege, key rotation, supply-chain security',
  'Distributed Systems': 'NATS JetStream, transactional outbox, PostgreSQL, Redis',
  Languages: 'Go, TypeScript, Ruby, Python',
}

export const resumeExperiences = [
  {
    title: 'Platform Engineer',
    company: 'Purple Wave Auction (contract via DevOps Africa)',
    location: 'Remote',
    period: 'Nov 2025 – Present',
    bullets: [
      'Moved services onto one OAuth2/OIDC provider enforced at the API gateway, route by route with no cutover',
      'Built signing-key rotation that runs in every environment without restarts',
      'Replaced network calls inside database transactions with a transactional outbox and retried relays',
      'Built shared CI with keyless image signing, and GitOps promotion from QA to production',
    ],
    technologies: 'Go, Kubernetes, AWS, Argo CD, Kargo, GitHub Actions',
  },
  {
    title: 'Backend Engineer',
    company: 'Purple Wave Auction (contract via DevOps Africa)',
    location: 'Remote',
    period: 'Sep 2024 – Nov 2025',
    bullets: [
      'Built NATS JetStream sync between two Rails apps, now running on my open-source gem jetstream_bridge',
      'Designed an event-driven media ingestion pipeline and the sync layer for offline mobile apps',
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
    // TODO(mike): confirm how this contract ran alongside Wewire from Dec 2022
    title: 'Software Engineer',
    company: 'Vodafone',
    location: 'Accra, Ghana',
    period: 'Aug 2021 – Feb 2023 · Contract',
    bullets: ['Maintained the microservices behind the TOBi assistant and set up SLO-based alerting'],
    technologies: 'Node.js, TypeScript, AWS',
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
    title: 'Software Developer',
    company: 'Freelance',
    location: 'Remote',
    period: 'Sep 2019 – Dec 2022',
    bullets: ['Shipped 10+ client projects to production on AWS'],
    technologies: 'React, Node.js, TypeScript, AWS',
  },
]

export const openSource = {
  title: 'jetstream_bridge · ditto',
  role: 'Creator & Maintainer',
  description: 'Platform and messaging tools on RubyGems, Homebrew, PyPI and npm.',
  highlights: [
    'jetstream_bridge (Ruby): reliable NATS messaging for Rails; 22,000+ downloads',
    'ditto (Go): disposable, scrubbed test databases; seven releases',
    'floci: upstream change for real CNIs in emulated EKS (merged)',
  ],
  url: 'github.com/attaradev',
}

export const technicalWriting = {
  description: 'I write at blog.attara.dev, mostly about:',
  topics: ['Cloud security on AWS', 'Event-driven architecture and ADRs', 'Testing and data strategy'],
}

export const certifications = earnedCertifications.map((cert) => ({ name: cert.title }))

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
