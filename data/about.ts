import { Code, Cpu, Globe2, Lightbulb, Sparkles, Target, Users, Zap } from 'lucide-react'
import type { HighlightStat, ExpertiseArea, WorkingPrinciple, CommunityHighlight, Certification } from '@/types/content'

export const highlightStats: HighlightStat[] = [
  {
    icon: Cpu,
    label: 'Core tools',
    value: 'AWS • K8s',
    description: 'Kubernetes, Terraform, and CI/CD in production — with Rails, NestJS, and Go services on top.',
  },
  {
    icon: Globe2,
    label: 'Community',
    value: 'AWS CB',
    description: 'AWS Community Builder (Security). Facilitator with GDG Accra, DjangoGirls, and RailsGirls.',
  },
]

export const expertiseAreas: ExpertiseArea[] = [
  {
    icon: Code,
    title: 'Backend Systems',
    description:
      'Distributed systems that stay up. Microservices, event-driven patterns, APIs designed for the long haul.',
    topics: ['Microservices', 'Event-Driven', 'API Design', 'Data Modeling'],
  },
  {
    icon: Zap,
    title: 'Platform & DevOps',
    description: 'CI/CD, containers, infrastructure as code. The automation layer that makes teams faster.',
    topics: ['Kubernetes', 'Docker', 'CI/CD', 'AWS', 'Terraform'],
  },
  {
    icon: Lightbulb,
    title: 'Cloud Security',
    description:
      'Least-privilege IAM, OIDC auth, PII-safe data workflows, and supply-chain auditing. Security as guardrails, not gates.',
    topics: ['IAM', 'OIDC', 'PII Handling', 'Supply-Chain Security'],
  },
  {
    icon: Users,
    title: 'Engineering Leadership',
    description: 'Growing engineers, aligning teams, shipping while maintaining quality and sanity.',
    topics: ['Mentorship', 'Architecture Reviews', 'Code Review', 'RFCs'],
  },
]

export const workingPrinciples: WorkingPrinciple[] = [
  {
    icon: Target,
    title: 'Business first',
    description: 'Engineering serves outcomes. I start with the constraint, not the technology.',
  },
  {
    icon: Sparkles,
    title: 'Built for 3 AM',
    description: 'Every system I ship, I ask: "What happens when this breaks at 3 AM?" Then I build accordingly.',
  },
  {
    icon: Users,
    title: 'Leave it better',
    description: "Code, docs, people. The goal is a team that's stronger after I leave than when I arrived.",
  },
]

export const communityHighlights: CommunityHighlight[] = [
  {
    // TODO(mike): add your Community Builder cohort year
    title: 'AWS Community Builder — Security',
    description:
      'Selected member of the AWS Community Builders program in the Security category, sharing cloud security practices with the builder community.',
  },
  {
    title: 'Workshop facilitator',
    description: 'DjangoGirls, RailsGirls, university programs. Hands-on teaching for engineers breaking in.',
  },
  {
    title: 'Speaker',
    description: 'GDG Accra, FOSUniverse. Talks on architecture, operations, and building engineering culture.',
  },
  {
    title: 'Writer',
    description: "Field notes at attara.medium.com. What I've learned building systems that matter.",
  },
]

/** Credly profile (read 2026-12-18). Certifications with a Credly badge link to it; keep the two in step. */
export const credlyProfileUrl = 'https://www.credly.com/users/attaradev'

/**
 * Single source for About, the resume (web and PDF) and structured data.
 * Order: exam-based certifications, then professional certificates, then in progress;
 * newest first within each group, undated entries last in their group.
 */
export const certifications: Certification[] = [
  {
    title: 'Kubernetes and Cloud Native Associate (KCNA)',
    issuer: 'The Linux Foundation',
    year: '2026',
    kind: 'certification',
    status: 'completed',
    verifyUrl: 'https://www.credly.com/badges/f15e88a2-6a86-4739-a1cb-55f4af30aa52',
  },
  {
    title: 'AWS Certified Solutions Architect – Associate',
    issuer: 'Amazon Web Services',
    year: '2025',
    kind: 'certification',
    status: 'completed',
    verifyUrl: 'https://www.credly.com/badges/f37e8047-8d45-4b5e-91ad-925580ee279c',
  },
  {
    title: 'AWS Certified Developer – Associate',
    issuer: 'Amazon Web Services',
    year: '2025',
    kind: 'certification',
    status: 'completed',
    verifyUrl: 'https://www.credly.com/badges/fc05ab6e-a7e2-4c57-b3c4-dd7874486768',
  },
  {
    title: 'AWS Certified Cloud Practitioner',
    issuer: 'Amazon Web Services',
    year: '2025',
    kind: 'certification',
    status: 'completed',
    verifyUrl: 'https://www.credly.com/badges/a09a7f86-daaa-468e-b7f6-c6a1d4df4087',
  },
  {
    title: 'GitHub Copilot Certification',
    issuer: 'GitHub',
    kind: 'certification',
    status: 'completed',
  },
  {
    title: 'Google Cybersecurity Professional Certificate',
    issuer: 'Google, via Coursera',
    year: '2026',
    kind: 'certificate',
    status: 'completed',
    verifyUrl: 'https://www.credly.com/badges/0242ab91-9300-4af0-9f1a-676651ceecd3',
  },
  {
    title: 'ALX Cybersecurity',
    issuer: 'ALX Africa',
    kind: 'certificate',
    status: 'completed',
  },
  {
    title: 'Google IT Support Professional Certificate',
    issuer: 'Google, via Coursera',
    year: '2021',
    kind: 'certificate',
    status: 'completed',
    verifyUrl: 'https://www.credly.com/badges/e7b62ce4-f570-4475-9456-24ec80933671',
  },
  {
    title: 'AWS Certified DevOps Engineer – Professional',
    issuer: 'Amazon Web Services',
    kind: 'certification',
    status: 'in-progress',
  },
  {
    title: 'AWS Certified Solutions Architect – Professional',
    issuer: 'Amazon Web Services',
    kind: 'certification',
    status: 'in-progress',
  },
]

export const earnedCertifications = certifications.filter((cert) => cert.status === 'completed')

export const aboutBio = {
  intro:
    "I started in a classroom, teaching science and mathematics. Explaining complex ideas to people who hadn't seen them before. That's still how I approach engineering: clear thinking, clear communication, systems that make sense to the next person.",
  paragraph1:
    "I've spent years building backend systems where failure isn't abstract. Fintech transaction processing, AI assistants serving millions, KYC workflows where getting it wrong means compliance violations. The common thread: systems that need to work, stay up, and remain understandable as they scale.",
  paragraph2:
    'My tools: AWS, Kubernetes, Terraform, and Go on the platform side; Ruby on Rails, NestJS, and PostgreSQL for services; NATS.io for event-driven architectures. Security threads through all of it — least-privilege access, PII-safe data handling, supply-chain hygiene. Tools change; what stays constant is caring about the humans who operate these systems and the users who depend on them.',
  paragraph3:
    'Outside work, I teach. DjangoGirls, RailsGirls, GDG Accra, university workshops. The industry gave me a lot; I try to give some back.',
  blogLink: {
    text: 'attara.medium.com',
    url: 'https://attara.medium.com',
    context: 'I write about what I learn at',
    continuation: ': architecture decisions, operational lessons, leadership notes.',
  },
}
