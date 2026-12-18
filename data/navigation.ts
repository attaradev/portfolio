import { Mail } from 'lucide-react'
import { GithubIcon, LinkedinIcon, XIcon } from '@/components/ui/brand-icons'
import type { NavItem, SocialLink } from '@/types/content'
import { caseStudies } from '@/data/case-studies'
import { projects } from '@/data/projects'
import { postsByYear } from '@/data/writing'
import { slugify } from '@/lib/utils'

const HOME_SECTIONS = [
  { id: 'focus', label: 'What I do' },
  { id: 'selected-work', label: 'Selected work' },
  { id: 'open-source', label: 'Open source' },
  { id: 'writing', label: 'Writing' },
]

const ABOUT_SECTIONS = [
  { id: 'story', label: 'Story' },
  { id: 'principles', label: 'Principles' },
  { id: 'expertise', label: 'Expertise' },
  { id: 'community', label: 'Community' },
  { id: 'certifications', label: 'Certifications' },
]

const RESUME_SECTIONS = [
  { id: 'summary', label: 'Summary' },
  { id: 'competencies', label: 'Competencies' },
  { id: 'resume-experience', label: 'Experience' },
  { id: 'resume-open-source', label: 'Open source' },
  { id: 'credentials', label: 'Credentials' },
]

export const NAV_ITEMS: NavItem[] = [
  { label: 'Home', href: '/', description: 'Overview and current focus', sections: HOME_SECTIONS },
  { label: 'About', href: '/about', description: 'Story, principles, strengths', sections: ABOUT_SECTIONS },
  {
    label: 'Projects',
    href: '/projects',
    description: 'Open source and platform tooling',
    sections: [
      ...projects.map((project) => ({ id: slugify(project.name), label: project.name })),
      { id: 'upstream', label: 'Upstream' },
    ],
  },
  { label: 'Experience', href: '/experience', description: 'Roles and what I did in them' },
  {
    label: 'Case Studies',
    href: '/case-studies',
    description: 'Problems solved in depth',
    sections: caseStudies.map((study) => ({ id: study.id, label: study.navLabel })),
  },
  {
    label: 'Blog',
    href: '/blog',
    description: 'Writing on security, delivery, architecture',
    sections: postsByYear.map(({ year }) => ({ id: `posts-${year}`, label: year })),
  },
  { label: 'Resume', href: '/resume', description: 'One-page summary and PDF', sections: RESUME_SECTIONS },
  { label: 'Contact', href: '/contact', description: 'Email or the contact form' },
]

export const socialLinks: SocialLink[] = [
  { icon: GithubIcon, href: 'https://github.com/attaradev', label: 'GitHub' },
  { icon: LinkedinIcon, href: 'https://linkedin.com/in/attaradev', label: 'LinkedIn' },
  { icon: XIcon, href: 'https://twitter.com/attaradev', label: 'X (Twitter)' },
  { icon: Mail, href: 'mailto:mike@attara.dev', label: 'Email' },
]

export const focusAreas = ['Platform Engineering', 'Cloud Security', 'Distributed Systems']

export const quickFacts = [
  {
    label: 'Now',
    value: 'Platform Engineer · Purple Wave Auction',
  },
  {
    label: 'Based',
    value: 'Accra · GMT · Remote',
  },
  {
    label: 'Focus',
    value: 'Platform reliability, cloud security, developer experience',
  },
]
