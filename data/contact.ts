import { BookOpen, CalendarDays, Clock, Handshake, Briefcase, MessageSquare, Mic, HelpCircle } from 'lucide-react'
import { GithubIcon, LinkedinIcon, XIcon } from '@/components/ui/brand-icons'
import type { ContactHighlight, SocialLink } from '@/types/content'

export const contactIntro = {
  headline: "Let's talk.",
  description:
    "I'm open to senior platform, cloud infrastructure and reliability roles. I'm also glad to hear about an architecture problem or an open-source idea. I reply within 48 hours.",
}

export const contactIntents = [
  {
    id: 'hiring',
    icon: Briefcase,
    label: 'Full-Time Role',
    description: 'Remote platform, infrastructure or reliability role.',
  },
  {
    id: 'consulting',
    icon: MessageSquare,
    label: 'Consulting',
    description: 'An architecture problem, a DevOps project, or a review that needs outside eyes.',
  },
  {
    id: 'speaking',
    icon: Mic,
    label: 'Speaking',
    description: 'Conference, meetup or internal workshop, on architecture, DevOps or cloud security.',
  },
  {
    id: 'other',
    icon: HelpCircle,
    label: 'Other',
    description: 'Question, open source collaboration, or just want to connect.',
  },
] as const

export type ContactIntent = (typeof contactIntents)[number]['id']

export const intentFields: Record<ContactIntent, { label: string; placeholder: string; type?: string }[]> = {
  hiring: [
    { label: 'Company Name', placeholder: 'Acme Inc.' },
    { label: 'Role Title', placeholder: 'Senior Platform Engineer' },
    { label: 'Team size and stage', placeholder: 'e.g., "Series A, 15 engineers, 3-person platform team"' },
    {
      label: 'What would I be working on in the first 90 days?',
      placeholder: 'Describe the initial focus areas and projects...',
      type: 'textarea',
    },
  ],
  consulting: [
    { label: 'Company Name (optional)', placeholder: 'Acme Inc.' },
    {
      label: "What's the challenge or project?",
      placeholder: "Brief description of what you're trying to accomplish...",
      type: 'textarea',
    },
  ],
  speaking: [
    { label: 'Organization / Event Name', placeholder: 'DevConf 2024' },
    { label: 'Event Date', placeholder: 'March 15, 2024' },
    {
      label: 'What topic are you interested in?',
      placeholder: 'e.g., "Event-driven architecture patterns", "Building observability from scratch"',
      type: 'textarea',
    },
  ],
  other: [
    { label: 'What would you like to discuss?', placeholder: "Tell me what's on your mind...", type: 'textarea' },
  ],
}

export const consultingOptions = {
  timeline: [
    { value: 'urgent', label: 'Urgent (within 2 weeks)' },
    { value: 'near-term', label: 'Near-term (1-2 months)' },
    { value: 'planning', label: 'Planning phase (no immediate deadline)' },
  ],
  engagement: [
    { value: 'review', label: 'Architecture review / audit' },
    { value: 'implementation', label: 'Hands-on implementation' },
    { value: 'advisory', label: 'Advisory / ongoing consultation' },
    { value: 'unsure', label: 'Not sure yet' },
  ],
}

export const speakingFormats = [
  { value: 'conference', label: 'Conference talk' },
  { value: 'meetup', label: 'Meetup presentation' },
  { value: 'workshop', label: 'Internal workshop' },
  { value: 'podcast', label: 'Podcast / interview' },
]

export const contactExpectations: ContactHighlight[] = [
  {
    icon: Clock,
    title: 'Response',
    description: 'Within 48 hours, Monday to Friday.',
  },
  {
    icon: CalendarDays,
    title: 'Timezone',
    description: 'GMT. Good overlap with Europe and Africa, and mornings in North America.',
  },
  {
    icon: Handshake,
    title: 'Next steps',
    description:
      "Full-time: I'll review and respond with availability. Consulting: clarifying questions first, then scope discussion.",
  },
]

export const socialLinks: SocialLink[] = [
  {
    icon: BookOpen,
    label: 'Blog',
    helper: 'Deep dives & field notes',
    cta: 'Read articles',
    href: 'https://blog.attara.dev',
  },
  {
    icon: GithubIcon,
    label: 'GitHub',
    helper: 'Open-source & code samples',
    cta: 'Explore repos',
    href: 'https://github.com/attaradev',
  },
  {
    icon: LinkedinIcon,
    label: 'LinkedIn',
    helper: 'Professional updates & network',
    cta: 'Connect',
    href: 'https://linkedin.com/in/attaradev',
  },
  {
    icon: XIcon,
    label: 'X (Twitter)',
    helper: 'Thoughts on engineering',
    cta: 'Follow',
    href: 'https://twitter.com/attaradev',
  },
]
