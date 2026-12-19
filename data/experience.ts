import { BriefcaseBusiness, Rocket, Users } from 'lucide-react'
import type { CareerHighlight, Experience } from '@/types/content'

export const careerHighlights: CareerHighlight[] = [
  {
    icon: Rocket,
    title: 'Production systems',
    description:
      'Payment services carrying $2M+ a month at 99.9% uptime, and the reconciliation and monitoring that kept them honest.',
  },
  {
    icon: BriefcaseBusiness,
    title: 'Platform and security',
    description:
      'Shared sign-in, signed builds and GitOps delivery, built in as defaults rather than added as review steps.',
  },
  {
    icon: Users,
    title: 'Teaching and leading',
    description: 'Led a squad of four at Wewire, mentored a BloomTech cohort, and taught for three years before that.',
  },
]

export const focusAreas = [
  'Software Engineering',
  'Platform Engineering',
  'Cloud Security',
  'Event-Driven Systems',
  'Identity and Access',
  'DevOps Automation',
  'Technical Leadership',
]

export const experiences: Experience[] = [
  {
    title: 'Platform Engineer',
    company: 'Purple Wave Auction (via DevOps Africa)',
    period: 'Nov 2025 - Present',
    employmentType: 'Contract',
    description:
      'I build the shared platform the product teams ship on: sign-in for every service, delivery pipelines and access on AWS and Kubernetes.',
    highlights: [
      'Moved services onto one OAuth2/OIDC sign-in, checked at the API gateway and rolled out route by route.',
      'Built signing-key rotation that runs in every environment without restarts.',
      'Replaced network calls inside database transactions with an outbox and retried relays.',
      'Built shared CI with keyless image signing, and GitOps promotion from QA to production.',
    ],
    skills: ['Kubernetes', 'AWS', 'Argo CD', 'GitHub Actions', 'OAuth2/OIDC', 'Go', 'TypeScript'],
    current: true,
  },
  {
    title: 'Backend Engineer',
    company: 'Purple Wave Auction (via DevOps Africa)',
    period: 'Sep 2024 - Nov 2025',
    employmentType: 'Contract',
    description:
      'Backend services for equipment appraisal, the step where inspectors photograph and describe items before they go to auction.',
    highlights: [
      'Designed an event-driven pipeline for ingesting appraisal media.',
      'Built the data synchronisation layer behind offline-capable mobile apps.',
      'Added service health monitoring with custom probes and alerting.',
    ],
    skills: ['Ruby on Rails', 'NestJS', 'PostgreSQL', 'AWS', 'Docker', 'NATS JetStream'],
  },
  {
    title: 'Full Stack Software Engineer',
    company: 'Wewire Africa',
    period: 'Dec 2022 - Aug 2024',
    employmentType: 'Full-time',
    description:
      'Cross-border B2B payments. I worked on the transaction core: payment services, wallets, KYC and reconciliation.',
    impact: 'Transaction services carrying $2M+ a month at 99.9% uptime.',
    highlights: [
      'Architected the transaction processing microservices.',
      'Led a squad of four engineers delivering KYC verification, virtual card issuance and digital wallets.',
      'Designed a reconciliation pipeline that cut manual work from 15 to 3 hours a week.',
    ],
    skills: ['NestJS', 'TypeScript', 'PostgreSQL', 'AWS', 'Event-Driven Architecture', 'Next.js', 'React'],
  },
  {
    title: 'Software Engineer I',
    company: 'turntabl',
    period: 'Feb 2023 - May 2023',
    employmentType: 'Full-time',
    description: 'Client engineering after the graduate programme.',
    highlights: ['Co-developed an AI-powered article generation tool with Java, Google Workspace APIs and OpenAI.'],
    skills: ['Java', 'Python', 'OpenAI', 'Testing'],
  },
  {
    title: 'Software Engineer',
    company: 'turntabl',
    period: 'Sep 2022 - Feb 2023',
    employmentType: 'Full-time',
    description:
      'A 14-week graduate software engineering programme for financial-services work: Java, Spring Boot, Kotlin and Unix.',
    highlights: [
      'Worked on the design and deployment of a Spring Boot trading platform, tested under simulated peak load.',
    ],
    skills: ['Java', 'Spring Boot', 'Kotlin', 'Unix', 'Design Patterns'],
  },
  {
    title: 'Software Engineer',
    company: 'Vodafone',
    period: 'Aug 2021 - Feb 2023',
    employmentType: 'Contract',
    description: "Built and maintained the microservices behind TOBi, Vodafone's customer-facing AI assistant.",
    highlights: [
      'Re-architected the TOBi chatbot engine to serve customers across SMS, WhatsApp and the web.',
      'Optimised core Node.js services and restructured heavy PostgreSQL queries so the system held up at peak traffic.',
    ],
    skills: ['Node.js', 'TypeScript', 'PostgreSQL', 'Microservices', 'AWS'],
  },
  {
    title: 'Software Developer',
    company: 'Self-employed (Freelance)',
    period: 'Sep 2019 - Dec 2022',
    employmentType: 'Freelance',
    description: 'Built and shipped software for small companies in fintech, logistics and education.',
    highlights: [
      'Past projects: Expensify, 3Blocks and KnackApp.',
      'Containerised and deployed client applications on AWS.',
    ],
    skills: ['React', 'Node.js', 'TypeScript', 'GraphQL', 'AWS', 'Docker'],
  },
  {
    title: 'Technical Team Lead',
    company: 'BloomTech',
    period: 'Mar 2020 - Aug 2020',
    employmentType: 'Contract',
    description: 'Mentored full-stack students, running the cohort the way an engineering team works.',
    impact: 'Mentored a cohort of 11 students.',
    highlights: ['Ran code reviews, stand-ups and after-hours learning sessions.'],
    skills: ['Mentoring', 'Code Review', 'Agile'],
  },
  {
    title: 'Frontend Developer',
    company: 'Complete Farmer',
    period: 'May 2019 - Aug 2019',
    employmentType: 'Full-time',
    description: 'Worked on the React dashboard agricultural investors use to follow their farms.',
    highlights: [
      'Moved the codebase onto a shared component library.',
      'Fixed accessibility issues across the dashboard.',
    ],
    skills: ['React', 'Redux', 'JavaScript'],
  },
  {
    title: 'Software Developer (Intern)',
    company: 'Microsoft AppFactory, Mobile Web Ghana',
    period: 'Apr 2018 - Oct 2018',
    employmentType: 'Internship',
    description:
      'Apprenticeship alongside a senior engineer and three other interns, building software the way a product team does.',
    highlights: ['Designed and built an e-commerce application with an Angular frontend and a Java Spring backend.'],
    skills: ['Angular', 'Java', 'Spring'],
  },
  {
    title: 'Subject Teacher',
    company: 'Ghana Education Service',
    period: 'Sep 2016 - May 2019',
    description:
      'Taught science, mathematics and ICT (Information and Communication Technology). This is where I learned to explain hard ideas simply, which I still lean on in design reviews and documentation.',
    highlights: ['Introduced hands-on ICT lessons so students used what they were learning.'],
    skills: ['Teaching', 'Facilitation', 'Public Speaking'],
  },
]

export const experienceIntro =
  'Seven years in software, mostly backend and payments, now software and platform engineering. Three years teaching before that.'
