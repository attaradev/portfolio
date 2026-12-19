import { Code, Cpu, Globe2, Lightbulb, Sparkles, Target, Users, Zap } from 'lucide-react'
import type { HighlightStat, ExpertiseArea, WorkingPrinciple, CommunityHighlight, Certification } from '@/types/content'

export const highlightStats: HighlightStat[] = [
  {
    icon: Cpu,
    label: 'Day to day',
    value: 'AWS · K8s',
    description: 'Kubernetes, Terraform and CI/CD, with Rails, NestJS and Go services running on top.',
  },
  {
    icon: Globe2,
    label: 'Community',
    value: 'AWS CB',
    description: 'AWS Community Builder (Security). Workshops with GDG Accra, DjangoGirls and RailsGirls.',
  },
]

export const expertiseAreas: ExpertiseArea[] = [
  {
    icon: Zap,
    title: 'Platform and DevOps',
    description:
      'Infrastructure as code, Kubernetes, CI/CD and GitOps: the shared parts every team relies on and nobody wants to look after by hand.',
    topics: ['AWS', 'Kubernetes', 'Terraform', 'Docker', 'GitHub Actions', 'Argo CD'],
  },
  {
    icon: Lightbulb,
    title: 'Cloud security',
    description:
      'Least-privilege IAM, OIDC instead of long-lived keys, careful handling of personal data, and supply-chain checks. I would rather build safety into the platform than add a checklist to every review.',
    topics: ['IAM', 'OIDC', 'PII handling', 'Supply chain'],
  },
  {
    icon: Code,
    title: 'Software engineering',
    description:
      'Backend services, APIs and web apps that keep working when traffic spikes or a dependency fails: idempotency, retries, outboxes and dead-letter queues.',
    topics: ['Go', 'Node.js', 'NestJS', 'React', 'Next.js', 'PostgreSQL'],
  },
  {
    icon: Users,
    title: 'Leading and mentoring',
    description: 'Design reviews, RFCs and code review, and helping newer engineers feel confident in production.',
    topics: ['Mentoring', 'RFCs', 'Code review', 'Architecture reviews'],
  },
]

export const workingPrinciples: WorkingPrinciple[] = [
  {
    icon: Target,
    title: 'Start from the constraint',
    description: 'What does the business need to be true? I choose tools once I understand that, not before.',
  },
  {
    icon: Sparkles,
    title: 'Plan for 3 AM',
    description: 'Before I ship something I ask what happens when it breaks at night, and who gets paged.',
  },
  {
    icon: Users,
    title: 'Make the safe path the easy one',
    description: 'If the secure or reliable option takes extra effort, people will skip it. So I make it the default.',
  },
  {
    icon: Target,
    title: 'Leave it easier to run',
    description: 'Docs, runbooks and simpler systems. The next engineer should have a better time than I did.',
  },
]

export const communityHighlights: CommunityHighlight[] = [
  {
    // TODO(mike): add your Community Builder cohort year
    title: 'AWS Community Builder, Security',
    description: 'Member of the AWS Community Builders program in the Security category.',
  },
  {
    title: 'Workshop facilitator',
    description:
      'DjangoGirls, RailsGirls, Yielding Accomplished African Women (a Python and Django track) and university programmes: hands-on sessions for people getting into software.',
  },
  {
    title: 'Speaker',
    description: 'GDG Accra and FOSUniverse, on architecture, operations and engineering culture.',
  },
  {
    title: 'Writer',
    description: 'Posts on cloud security, testing and architecture on Medium.',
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
    title: 'GitHub Copilot',
    issuer: 'GitHub, via Microsoft',
    year: '2025',
    kind: 'certification',
    status: 'completed',
    verifyUrl: 'https://learn.microsoft.com/en-us/users/attaradev/credentials/c7e56161ed1081ad',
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
    year: '2026',
    kind: 'certificate',
    status: 'completed',
    verifyUrl: 'https://savanna.alxafrica.com/certificates/3EXMZS2FTh',
  },
  {
    title: 'ALX ProDev Backend',
    issuer: 'ALX Africa',
    year: '2025',
    kind: 'certificate',
    status: 'completed',
    verifyUrl: 'https://savanna.alxafrica.com/certificates/C9nESpN8cm',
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
    "I started out teaching science, mathematics and ICT in Ghana. The job was taking something complicated and making it make sense. I still think that's most of engineering.",
  paragraph1:
    "I moved into software in 2019 and spent the next few years on backend work: Vodafone's AI assistant, then the payments core at Wewire, a cross-border B2B fintech. Wallets, KYC, reconciliation, transaction services carrying $2M+ a month. That's where I learned to care about idempotency, audit trails and what happens when a webhook arrives twice.",
  paragraph2:
    "These days I write software for the layer underneath. At Purple Wave Auction I build the shared platform: one sign-in for every service, deployment pipelines on AWS and Kubernetes, and least-privilege access. Security runs through all of it. I'm an AWS Community Builder in the Security category, and most of my open-source work touches security too. I'm also building my cybersecurity skills beyond the cloud, through the Google and ALX cybersecurity programmes this year.",
  paragraph3:
    'Outside work I run workshops with DjangoGirls, RailsGirls and GDG Accra. The industry gave me a lot; this is how I give some back.',
  blogLink: {
    text: 'attara.medium.com',
    url: 'https://attara.medium.com',
    context: 'I write at',
    continuation: ': cloud security, testing, and architecture decisions.',
  },
}
