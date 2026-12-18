export const resumeIntro = {
  headline: 'Resume',
  description: 'Review credentials below or download the PDF. For deeper context, see Case Studies and Experience.',
  downloads: [{ label: 'Download PDF', href: '/resume.pdf' }],
}

export const resumeHeader = {
  name: 'Mike Attara',
  title: 'Cloud & Platform Engineer',
  contact: {
    email: 'mike@attara.dev',
    website: 'attara.dev',
    github: 'github.com/attaradev',
    linkedin: 'linkedin.com/in/attaradev',
  },
  location: 'Accra, Ghana (GMT) · Remote',
}

export const professionalSummary =
  'Cloud & Platform Engineer building secure, resilient infrastructure — deployment pipelines, observability systems, and the developer platforms teams ship on. AWS Community Builder (Security). 6+ years across fintech transaction systems, event-driven architectures, and DevOps automation; systems trusted with $2M+ monthly volume. Deep expertise: AWS, Kubernetes, Terraform, Ruby on Rails, Go. Open source: Ditto (PII-safe ephemeral databases), JetStream Bridge, NatsPubsub.'

export const coreCompetencies = {
  'Cloud & Infrastructure': 'AWS (EC2, ECS, EKS, Lambda, RDS, S3, SQS), Kubernetes, Terraform, Docker',
  Security: 'IAM least-privilege, OIDC, PII-safe data handling, supply-chain auditing, secure CI/CD',
  'Backend Development': 'Ruby on Rails, NestJS, Node.js, TypeScript, Go, Python',
  'Data & Messaging': 'PostgreSQL, Redis, NATS JetStream, Event Sourcing, Transactional Outbox',
  'DevOps & Reliability': 'CI/CD (GitHub Actions), Observability (Grafana, Prometheus), SLO-based alerting',
}

export const resumeExperiences = [
  {
    title: 'Platform Engineer',
    company: 'Purple Wave Auction',
    location: 'Remote',
    period: 'November 2025 – Present',
    bullets: [
      'Owning platform reliability and developer experience for auction infrastructure',
      'Building infrastructure automation and deployment pipelines that reduce release friction',
      'Implementing observability stack with metrics, logging, and alerting for production systems',
      'Driving least-privilege access patterns and PII-safe data workflows across environments',
    ],
    technologies: 'Kubernetes, Terraform, AWS, CI/CD, Observability, Go, TypeScript, Node.js',
  },
  {
    title: 'Backend Engineer',
    company: 'Purple Wave Auction (via DevOps Africa)',
    location: 'Remote',
    period: 'September 2024 – November 2025',
    bullets: [
      'Designed event-driven media ingestion pipeline for equipment appraisal workflows',
      'Implemented service health monitoring with custom probes and alerting',
      'Built data synchronization layer for offline-capable mobile applications',
    ],
    technologies: 'Ruby on Rails, NestJS, PostgreSQL, AWS, Docker, TypeScript, NATS JetStream',
  },
  {
    title: 'Full Stack Software Engineer',
    company: 'Wewire Africa',
    location: 'Remote',
    period: 'December 2022 – August 2024',
    bullets: [
      'Architected transaction processing microservices handling $2M+ monthly volume with 99.9% uptime',
      'Led squad of 4 engineers delivering KYC verification, virtual card issuance, and digital wallet features',
      'Designed reconciliation pipeline that reduced manual intervention from 15 hours/week to 3 hours/week',
    ],
    technologies: 'NestJS, Next.js, React, PostgreSQL, AWS, Event-Driven Architecture, TypeScript',
  },
  {
    // TODO(mike): confirm employment type — dates overlap Wewire (from Dec 2022)
    title: 'Software Engineer',
    company: 'Vodafone',
    location: 'Accra, Ghana',
    period: 'August 2021 – February 2023 · Contract',
    bullets: [
      "Maintained microservices powering TOBi, Vodafone's AI-powered digital assistant",
      'Implemented SLO-driven monitoring and alerting, improving service reliability',
      'Designed REST APIs integrating CRM, analytics, and NLP services',
    ],
    technologies: 'Node.js, TypeScript, AWS, Microservices, REST APIs',
  },
  {
    title: 'Software Developer',
    company: 'Self-Employed (Freelance)',
    location: 'Remote',
    period: 'September 2019 – December 2022',
    bullets: [
      'Delivered 10+ projects across fintech, logistics, and education sectors',
      'Architected and deployed containerized applications on AWS for multiple clients',
    ],
    technologies: 'React, Node.js, AWS, GraphQL, TypeScript, Docker',
  },
  {
    title: 'Technical Team Lead',
    company: 'BloomTech',
    location: 'Remote',
    period: 'March 2020 – August 2020',
    bullets: [
      'Mentored cohort of 11 students through full-stack curriculum',
      'Facilitated code reviews, agile rituals, and after-hour learning sessions',
    ],
    technologies: 'Team Leadership, Mentoring, Code Review, Agile',
  },
]

export const openSource = {
  title: 'Ditto · JetStream Bridge · NatsPubsub',
  role: 'Creator & Maintainer',
  description:
    'Platform and security tooling shipped to Homebrew, RubyGems, and npm — plus upstream contributions to cloud-infrastructure OSS (floci)',
  highlights: [
    'Ditto (Go): ephemeral database copies with PII scrubbing and OIDC auth — keeps production data out of laptops and CI',
    'JetStream Bridge (Ruby): exactly-once outbox/inbox pipelines with a least-privilege NATS permissions guide',
    'NatsPubsub (Ruby + TypeScript): cross-language pub/sub with DLQs, retries, and automatic stream topology',
  ],
  url: 'github.com/attaradev',
}

export const technicalWriting = {
  description: 'Regular author at attara.medium.com covering:',
  topics: [
    'Event-driven architecture patterns and implementation',
    'DevOps practices and observability strategies',
    'Technical leadership and engineering team effectiveness',
  ],
}

export const certifications = [
  { name: 'AWS Certified Solutions Architect – Associate', status: 'completed' as const },
  { name: 'AWS Certified Developer – Associate', status: 'completed' as const },
  { name: 'AWS Certified Cloud Practitioner', status: 'completed' as const },
  { name: 'Kubernetes and Cloud Native Associate (KCNA)', status: 'completed' as const },
  { name: 'GitHub Copilot Certified', status: 'completed' as const },
  { name: 'Google Cybersecurity Professional Certificate', status: 'completed' as const },
  { name: 'Cybersecurity – ALX', status: 'completed' as const },
  { name: 'Google IT Support Professional Certificate', status: 'completed' as const },
]

export const education = {
  degree: 'Bachelor of Education in Information Technology',
  institution: 'University of Cape Coast',
  location: 'Ghana',
}

export const community = [
  // TODO(mike): add your Community Builder cohort year
  'AWS Community Builder: Security category (current)',
  'Facilitator: DjangoGirls, RailsGirls, university outreach programs',
  'Speaker: GDG Accra, FOSUniverse on architecture, DevOps, and engineering enablement',
  'Mentor: Supporting underrepresented groups entering technology careers',
]
