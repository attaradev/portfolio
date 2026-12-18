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
      'Deployment pipelines, observability and least-privilege access, built as defaults rather than review steps.',
  },
  {
    icon: Users,
    title: 'Teaching and leading',
    description: 'Led a squad of four at Wewire, mentored a BloomTech cohort, and taught for three years before that.',
  },
]

export const focusAreas = [
  'Platform Engineering',
  'Cloud Security',
  'Event-Driven Systems',
  'Observability',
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
      'I own platform reliability and developer experience for the auction platform: the infrastructure, deployment pipelines and observability the product teams depend on.',
    highlights: [
      'Building infrastructure automation and deployment pipelines that take friction out of releases.',
      'Running the observability stack: metrics, logging and alerting for production systems.',
      'Moving environments to least-privilege access and PII-safe data workflows.',
    ],
    skills: ['Kubernetes', 'Terraform', 'AWS', 'CI/CD', 'Observability', 'Go', 'TypeScript'],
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
    title: 'Software Engineer',
    company: 'turntabl',
    period: 'Sep 2022 - May 2023',
    employmentType: 'Contract',
    description:
      'Engineering programme for financial-services clients: Java and Spring Boot, design patterns and secure coding.',
    highlights: ['Built an OpenAI-powered service that drafts editorial content for an internal team.'],
    skills: ['Java', 'Spring Boot', 'Python', 'OpenAI', 'Design Patterns'],
  },
  {
    title: 'Software Engineer',
    company: 'Vodafone',
    period: 'Aug 2021 - Feb 2023',
    employmentType: 'Contract',
    description: "Maintained the microservices behind TOBi, Vodafone's customer-facing AI assistant.",
    highlights: [
      'Set up SLO-based monitoring and alerting for the assistant services.',
      'Designed REST APIs connecting the assistant to CRM, analytics and NLP services.',
    ],
    skills: ['Node.js', 'TypeScript', 'Microservices', 'AWS', 'REST APIs'],
  },
  {
    title: 'Software Developer',
    company: 'Self-employed (Freelance)',
    period: 'Sep 2019 - Dec 2022',
    employmentType: 'Freelance',
    description: 'Built and shipped software for small companies in fintech, logistics and education.',
    impact: '10+ client projects taken to production.',
    highlights: ['Containerised and deployed client applications on AWS.'],
    skills: ['React', 'Node.js', 'TypeScript', 'GraphQL', 'AWS', 'Docker'],
  },
  {
    title: 'Technical Team Lead',
    company: 'BloomTech',
    period: 'Mar 2020 - Aug 2020',
    employmentType: 'Part-time',
    description: 'Mentored full-stack students, running the cohort the way an engineering team works.',
    impact: 'Mentored a cohort of 11 students.',
    highlights: ['Ran code reviews, stand-ups and after-hours learning sessions.'],
    skills: ['Mentoring', 'Code Review', 'Agile'],
  },
  {
    title: 'Frontend Developer',
    company: 'Complete Farmer',
    period: 'May 2019 - Aug 2019',
    description: 'Worked on the React dashboard agricultural investors use to follow their farms.',
    highlights: [
      'Moved the codebase onto a shared component library.',
      'Fixed accessibility issues across the dashboard.',
    ],
    skills: ['React', 'Redux', 'JavaScript'],
  },
  {
    title: 'Subject Teacher',
    company: 'Ghana Education Service',
    period: 'Sep 2016 - May 2019',
    description:
      'Taught science and ICT. This is where I learned to explain hard ideas simply, which I still lean on in design reviews and documentation.',
    highlights: ['Introduced hands-on ICT lessons so students used what they were learning.'],
    skills: ['Teaching', 'Facilitation', 'Public Speaking'],
  },
]

export const experienceIntro =
  'Seven years building software, most of it backend and payments, and now the platform underneath. Before that, three years teaching.'
