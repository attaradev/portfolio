import type { ComponentType, ReactNode } from 'react'
import type { LucideIcon } from 'lucide-react'

/** Lucide icon or a brand mark with the same props (see components/ui/icons). */
type IconComponent =
  | LucideIcon
  | ComponentType<{
      size?: number | string
      strokeWidth?: number | string
      className?: string
      'aria-hidden'?: boolean | 'true' | 'false'
    }>

export interface ExpertiseArea {
  icon: LucideIcon
  title: string
  description: string
  topics: string[]
}

export interface WorkingPrinciple {
  title: string
  description: string
}

export interface CommunityHighlight {
  title: string
  description: string
}

export interface Certification {
  title: string
  issuer: string
  /** Year issued; omitted when not on record. */
  year?: string
  /** Exam-based certification, or a professional certificate programme. */
  kind: 'certification' | 'certificate'
  status: 'completed' | 'in-progress'
  /** Public page where the credential can be verified. */
  verifyUrl?: string
}

/** A calendar month, 'YYYY-MM'. */
export type Month = `${number}-${number}`

/** One position held at an employer. */
export interface Role {
  title: string
  start: Month
  /** Omitted while the role is current. */
  end?: Month
  description: string
  /** Verified outcome, shown as a callout; omit rather than estimate. */
  impact?: string
  highlights: string[]
  skills: string[]
  /** Present only for roles that go on the PDF resume. */
  resume?: { bullets: string[]; technologies: string }
}

/** An employer (or engagement) with the roles held there, newest first. */
export interface Employer {
  company: string
  /** Agency the engagement ran through, e.g. a contracting firm. */
  via?: string
  location?: string
  employmentType?: 'Full-time' | 'Contract' | 'Part-time' | 'Freelance' | 'Internship'
  roles: Role[]
}

export interface Project {
  name: string
  tagline: string
  description: string
  language: string
  tags: string[]
  repoUrl: string
  docsUrl?: string
  packages?: string[]
  highlights: string[]
  featured?: boolean
}

export interface ExternalContribution {
  project: string
  description: string
  url: string
}

export interface CareerHighlight {
  icon: LucideIcon
  title: string
  description: string
}

export interface SocialLink {
  icon: IconComponent
  href: string
  label: string
  description?: string
  helper?: string
  cta?: string
}

export interface ContactHighlight {
  icon: LucideIcon
  title: string
  description: string
}

interface PageSection {
  id: string
  label: string
  /** A page of its own, instead of an in-page anchor. */
  href?: string
}

export interface NavItem {
  label: string
  href: string
  description: string
  /** In-page sections shown beneath the active item and tracked while scrolling. */
  sections?: PageSection[]
}

export interface ProofStat {
  value: ReactNode
  label: string
  context: string
}

export interface FeaturedProject {
  title: string
  tagline: string
  description: string
  features: string[]
  whyItMatters: string
  links: { label: string; href: string }[]
}

export interface Post {
  title: string
  /** Canonical URL of the published post. */
  url: string
  /** Publication date, ISO yyyy-mm-dd. */
  date: string
  /** Topics from the post's own tags. */
  topics: string[]
}

export interface CaseStudy {
  id: string
  /** Short label for in-page navigation. */
  navLabel: string
  title: string
  outcome: string
  context: string
  problem: string[]
  constraints: string[]
  approach: {
    phase: string
    title: string
    description: string
  }[]
  results: string[]
  /** Only when there is evidence for it (a roadmap, an open issue); omit otherwise. */
  nextSteps?: string
  media?: {
    type: 'image' | 'video'
    src: string
    alt: string
    caption?: string
  }[]
}
