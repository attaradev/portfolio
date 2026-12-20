import { Code, Lightbulb, Users, Zap } from 'lucide-react'
import type { ExpertiseArea, WorkingPrinciple, CommunityHighlight, Certification } from '@/types/content'

export const expertiseAreas: ExpertiseArea[] = [
  {
    icon: Zap,
    title: 'Platform and delivery',
    description:
      'Infrastructure as code, CI/CD and GitOps on AWS and Kubernetes. The goal is a deploy path engineers trust and rarely have to think about.',
    topics: ['AWS', 'Kubernetes', 'Terraform', 'Docker', 'GitHub Actions', 'Argo CD'],
  },
  {
    icon: Lightbulb,
    title: 'Cloud security',
    description:
      'Least-privilege IAM, OIDC instead of long-lived keys, and production data kept off laptops. I build these into the defaults so nobody has to remember them.',
    topics: ['IAM', 'OIDC', 'PII handling', 'Supply chain'],
  },
  {
    icon: Code,
    title: 'Software, end to end',
    description:
      'From requirements to production: design, build front and back, and ship. At Wewire that included payments, where a lost or duplicated transaction is a finance problem, not a bug report. Event-driven work runs on NATS JetStream, with two open-source libraries I maintain.',
    topics: ['Go', 'TypeScript', 'React', 'Next.js', 'NestJS', 'Rails', 'NATS JetStream'],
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
    title: 'Start from the constraint',
    description: 'What does the business need to be true? I pick tools only once I know.',
  },
  {
    title: 'Plan for 3 AM',
    description: 'Before I ship, I ask what happens when it breaks at night, and who will find out.',
  },
  {
    title: 'Make the safe path the easy one',
    description: 'If the secure or reliable option takes extra effort, people skip it. So I make it the default.',
  },
  {
    title: 'Leave it easier to run',
    description: 'Clear docs and simpler systems, so the next engineer has a better time than I did.',
  },
]

export const communityHighlights: CommunityHighlight[] = [
  {
    title: 'AWS Community Builder, Security',
    description: 'Joined in 2026.',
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
    "I moved into software in 2019 and spent the next few years building products end to end: client web apps, Vodafone's AI assistant, then the payments core at Wewire, a cross-border B2B fintech. Wallets, KYC, reconciliation, transaction services carrying $2M+ a month. That's where I learned to care about idempotency, audit trails and what happens when a webhook arrives twice.",
  paragraph2:
    "These days I write software for the layer underneath. At Purple Wave Auction I build the shared platform: one sign-in for every service, deployment pipelines on AWS and Kubernetes, and least-privilege access. Security runs through all of it. I'm an AWS Community Builder in the Security category, and most of my open-source work touches security too. I'm also building my cybersecurity skills beyond the cloud, through the Google and ALX cybersecurity programmes this year.",
  paragraph3:
    'Outside work I run workshops and speak at meetups. The industry gave me a lot; this is how I give some back.',
  blogLink: {
    text: 'attara.medium.com',
    url: 'https://attara.medium.com',
    context: 'I also write at',
    continuation: '.',
  },
}
