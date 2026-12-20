import { BriefcaseBusiness, Rocket, Users } from 'lucide-react'
import type { CareerHighlight, Employer, Month, Role } from '@/types/content'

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

export const employers: Employer[] = [
  {
    company: 'Purple Wave Auction',
    via: 'DevOps Africa',
    location: 'Remote',
    employmentType: 'Contract',
    roles: [
      {
        title: 'Platform Engineer',
        start: '2025-11',
        description:
          'I build the shared platform the product teams ship on: sign-in for every service, delivery pipelines and access on AWS and Kubernetes.',
        highlights: [
          'Moved services onto one OAuth2/OIDC sign-in, checked at the API gateway and rolled out route by route.',
          'Built signing-key rotation that runs in every environment without manual restarts.',
          'Built shared CI with keyless image signing, and GitOps promotion from QA to production.',
        ],
        skills: ['Kubernetes', 'AWS', 'Argo CD', 'GitHub Actions', 'OAuth2/OIDC', 'Go', 'TypeScript'],
        resume: {
          bullets: [
            'Moved services onto one OAuth2/OIDC provider enforced at the API gateway, giving one place to check issuer and audience; rolled out route by route with no cutover',
            'Built signing-key rotation that runs on a schedule in every environment without manual restarts, with alerting if it fails',
            'Built shared CI/CD with keyless image signing (Cosign) and GitOps promotion from QA through staging to production',
            'Wrote the decision records and onboarding guides product teams use to adopt the platform',
          ],
          technologies: 'Go, Kubernetes, AWS, Argo CD, Kargo, GitHub Actions',
        },
      },
      {
        title: 'Backend Engineer',
        start: '2024-09',
        end: '2025-11',
        description:
          'Services for equipment appraisal, the step where inspectors photograph and describe items before they go to auction.',
        highlights: [
          'Designed an event-driven pipeline for ingesting appraisal media.',
          'Built the data synchronisation layer behind offline-capable mobile apps.',
          'Added service health monitoring with custom probes and alerting.',
        ],
        skills: ['Ruby on Rails', 'NestJS', 'PostgreSQL', 'AWS', 'Docker', 'NATS JetStream'],
        resume: {
          bullets: [
            'Built NATS JetStream sync between two Rails apps, now running on JetStream Bridge, my open-source gem',
            'Designed an event-driven media ingestion pipeline and the sync layer for offline mobile apps',
            'Added service health monitoring with custom probes and alerting',
          ],
          technologies: 'Ruby on Rails, NestJS, PostgreSQL, AWS, NATS',
        },
      },
    ],
  },
  {
    company: 'Wewire Africa',
    location: 'Remote',
    employmentType: 'Full-time',
    roles: [
      {
        title: 'Full Stack Software Engineer',
        start: '2022-12',
        end: '2024-08',
        description:
          'Cross-border B2B payments. I worked on the transaction core: payment services, wallets, KYC and reconciliation.',
        impact: 'Transaction services carrying $2M+ a month at 99.9% uptime.',
        highlights: [
          'Architected the transaction processing microservices.',
          'Led a squad of four engineers delivering KYC verification, virtual card issuance and digital wallets.',
          'Designed a reconciliation pipeline that cut manual work from 15 to 3 hours a week.',
        ],
        skills: ['NestJS', 'TypeScript', 'PostgreSQL', 'AWS', 'Event-Driven Architecture', 'Next.js', 'React'],
        resume: {
          bullets: [
            'Built B2B payment services carrying $2M+ a month at 99.9% uptime',
            'Led a squad of four delivering KYC, virtual cards and wallets',
            'Rebuilt reconciliation on an event log, cutting manual work from 15 to 3 hours a week',
          ],
          technologies: 'NestJS, TypeScript, PostgreSQL, AWS',
        },
      },
    ],
  },
  {
    company: 'turntabl',
    location: 'Accra, Ghana',
    employmentType: 'Full-time',
    roles: [
      {
        title: 'Software Engineer I',
        start: '2023-02',
        end: '2023-05',
        description: 'Client engineering after the graduate programme.',
        highlights: ['Co-developed an AI-powered article generation tool with Java, Google Workspace APIs and OpenAI.'],
        skills: ['Java', 'Python', 'OpenAI', 'Google Workspace APIs'],
        resume: {
          bullets: ['Built an OpenAI-powered content service for a financial-services client programme'],
          technologies: 'Java, Python, OpenAI',
        },
      },
      {
        title: 'Software Engineer',
        start: '2022-09',
        end: '2023-02',
        description:
          'A 14-week graduate software engineering programme for financial-services work: Java, Spring Boot, Kotlin and Unix.',
        highlights: [
          'Worked on the design and deployment of a Spring Boot trading platform, tested under simulated peak load.',
        ],
        skills: ['Java', 'Spring Boot', 'Kotlin', 'Unix', 'Design Patterns'],
        resume: {
          bullets: ['Graduate programme: designed and deployed a Spring Boot trading platform, tested under peak load'],
          technologies: 'Java, Spring Boot, Kotlin',
        },
      },
    ],
  },
  {
    company: 'Vodafone',
    location: 'Accra, Ghana',
    employmentType: 'Contract',
    roles: [
      {
        title: 'Software Engineer',
        start: '2021-08',
        end: '2023-02',
        description: 'Built and maintained the microservices behind TOBi, the customer-facing AI assistant.',
        highlights: [
          'Re-architected the TOBi chatbot engine to serve customers across SMS, WhatsApp and the web.',
          'Optimised core Node.js services and restructured heavy PostgreSQL queries so the system held up at peak traffic.',
        ],
        skills: ['Node.js', 'TypeScript', 'PostgreSQL', 'Microservices', 'AWS'],
        resume: {
          bullets: [
            'Re-architected the TOBi assistant engine across SMS, WhatsApp and web; optimised Node.js services and PostgreSQL queries for peak traffic',
          ],
          technologies: 'Node.js, TypeScript, PostgreSQL, AWS',
        },
      },
    ],
  },
  {
    // Freelance goes in the title (what recruiters and ATS read) and "Self-employed" in the
    // company field, matching the LinkedIn convention; no employment-type label repeating it.
    company: 'Self-employed',
    location: 'Remote',
    roles: [
      {
        title: 'Freelance Software Developer',
        start: '2019-09',
        end: '2022-12',
        description: 'Built and shipped software for small companies in fintech, logistics and education.',
        highlights: [
          'Past projects: Expensify, 3Blocks and KnackApp.',
          'Containerised and deployed client applications on AWS.',
        ],
        skills: ['React', 'Node.js', 'TypeScript', 'GraphQL', 'AWS', 'Docker'],
        resume: {
          bullets: ['Built and deployed client applications on AWS, including Expensify, 3Blocks and KnackApp'],
          technologies: 'React, Node.js, TypeScript, AWS',
        },
      },
    ],
  },
  {
    company: 'BloomTech',
    employmentType: 'Contract',
    roles: [
      {
        title: 'Technical Team Lead',
        start: '2020-03',
        end: '2020-08',
        description: 'Mentored a cohort of 11 full-stack students, run the way an engineering team works.',
        highlights: ['Ran code reviews, stand-ups and after-hours learning sessions.'],
        skills: ['Mentoring', 'Code Review', 'Agile'],
      },
    ],
  },
  {
    company: 'Complete Farmer',
    employmentType: 'Full-time',
    roles: [
      {
        title: 'Frontend Developer',
        start: '2019-05',
        end: '2019-08',
        description: 'Worked on the React dashboard agricultural investors use to follow their farms.',
        highlights: [
          'Moved the codebase onto a shared component library.',
          'Fixed accessibility issues across the dashboard.',
        ],
        skills: ['React', 'Redux', 'JavaScript'],
      },
    ],
  },
  {
    company: 'Microsoft AppFactory, Mobile Web Ghana',
    employmentType: 'Internship',
    roles: [
      {
        title: 'Software Developer',
        start: '2018-04',
        end: '2018-10',
        description:
          'Apprenticeship alongside a senior engineer and three other interns, building software the way a product team does.',
        highlights: [
          'Designed and built an e-commerce application with an Angular frontend and a Java Spring backend.',
        ],
        skills: ['Angular', 'Java', 'Spring'],
      },
    ],
  },
  {
    company: 'Ghana Education Service',
    roles: [
      {
        title: 'Subject Teacher',
        start: '2016-09',
        end: '2019-05',
        description:
          'Taught science, mathematics and ICT (Information and Communication Technology). This is where I learned to explain hard ideas simply, which I still lean on in design reviews and documentation.',
        highlights: ['Introduced hands-on ICT lessons so students used what they were learning.'],
        skills: ['Teaching', 'Facilitation', 'Public Speaking'],
      },
    ],
  },
]

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']

/** '2024-09' → 'Sep 2024'. Fixed names, so server and browser always agree. */
function formatMonth(month: Month): string {
  const [year, index] = month.split('-').map(Number)
  return `${MONTHS[index - 1]} ${year}`
}

function formatRange(start: Month, end?: Month): string {
  return `${formatMonth(start)} – ${end ? formatMonth(end) : 'Present'}`
}

export function isCurrent(role: Role): boolean {
  return role.end === undefined
}

/** 'Sep 2024 – Nov 2025', or 'Nov 2025 – Present' for a current role. */
export function formatPeriod(role: Role): string {
  return formatRange(role.start, role.end)
}

/** First start to last end across every role at the employer ('YYYY-MM' sorts as text). */
export function employerSpan(employer: Employer): string {
  const starts = employer.roles.map((role) => role.start).sort()
  const ends = employer.roles.map((role) => role.end)
  const end = ends.includes(undefined) ? undefined : (ends as Month[]).sort().at(-1)
  return formatRange(starts[0], end)
}

/** Every role at every employer, newest employer first. */
export const allRoles: Role[] = employers.flatMap((employer) => employer.roles)

/** Follows the year count ("7+ years …"), which components/experience.tsx renders in front. */
export const experienceIntro =
  'shipping software, from web apps to payment systems to platforms. Three years teaching before that.'
